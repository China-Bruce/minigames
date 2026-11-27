/**
 * /api/rank —— 排行榜（替代 .apps-script/rank.gs），数据在 D1。
 *   GET  /api/rank?game=<slug>                          → { ok, game, today:[{name,score}], all:[…] }
 *   POST /api/rank {act:'start',  game, dev}             → { ok, tok }
 *   POST /api/rank {act:'submit', game, tok, dev, name, score} → { ok, best, rank }
 * 防刷：
 *   - 只接受 server/games.js 里登记且开启 rank 的游戏；
 *   - 必须先领开局令牌，令牌一次性、绑定 dev，过期作废；
 *   - 分数校验：整数、0..maxScore，且「分数 / 实际耗时」不超过 maxPerSec，耗时不少于 minSec；
 *   - 限频：每 IP 每分钟 start ≤ 20 次、submit ≤ 10 次；每设备每分钟 submit ≤ 5 次；
 *   - 昵称 1–12 字，去掉控制字符和尖括号；每设备只保留最高分。
 * 注意：客户端报分仍可被伪造（只是更难）；需要强防作弊时，改为提交操作日志并在服务端回放。
 */
import { json, bad, dayCN, ipHash, rateLimit, maybeCleanup, readBody } from '../../server/lib.js';
import { GAMES } from '../../server/games.js';

const DEV_RE = /^[A-Za-z0-9_-]{8,64}$/;
const gameOf = slug => (Object.prototype.hasOwnProperty.call(GAMES, slug) && GAMES[slug].rank ? GAMES[slug] : null);

function cleanName(s) {
  const name = String(s || '').replace(/[\u0000-\u001f\u007f<>"'`\\]/g, '').replace(/\s+/g, ' ').trim();
  return [...name].slice(0, 12).join('');
}

export async function onRequestGet({ request, env }) {
  const game = new URL(request.url).searchParams.get('game') || '';
  if (!gameOf(game)) return bad('unknown-game', 404);
  const [all, today] = await env.DB.batch([
    env.DB.prepare('SELECT name, score FROM scores WHERE game = ?1 ORDER BY score DESC, updated_at ASC LIMIT 50').bind(game),
    env.DB.prepare('SELECT name, score FROM scores_daily WHERE game = ?1 AND day = ?2 ORDER BY score DESC, updated_at ASC LIMIT 50').bind(game, dayCN()),
  ]);
  return json({ ok: true, game, today: today.results || [], all: all.results || [] }, 200, { 'cache-control': 'public, max-age=15' });
}

export async function onRequestPost(ctx) {
  const { request, env } = ctx;
  let body;
  try { body = await readBody(request); } catch (e) { return bad('bad-json'); }
  const cfg = gameOf(body.game);
  if (!cfg) return bad('unknown-game', 404);
  const dev = String(body.dev || '');
  if (!DEV_RE.test(dev)) return bad('bad-dev');
  const ip = await ipHash(request, env);
  const now = Date.now();

  if (body.act === 'start') {
    if (!(await rateLimit(env, 'rs:' + ip, 20, 60))) return bad('rate-limited', 429);
    const tok = crypto.randomUUID();
    await env.DB.prepare('INSERT INTO rank_tokens (tok, game, dev, ip_hash, created_at) VALUES (?1, ?2, ?3, ?4, ?5)')
      .bind(tok, body.game, dev, ip, now).run();
    maybeCleanup(ctx, env);
    return json({ ok: true, tok });
  }

  if (body.act === 'submit') {
    if (!(await rateLimit(env, 'ru:' + ip, 10, 60))) return bad('rate-limited', 429);
    if (!(await rateLimit(env, 'rd:' + dev, 5, 60))) return bad('rate-limited', 429);
    const name = cleanName(body.name);
    if (!name) return bad('bad-name');
    const score = Number(body.score);
    if (!Number.isInteger(score) || score < 0 || score > cfg.maxScore) return bad('bad-score');

    // 令牌一次性：原子地标记为已用
    const t = await env.DB.prepare(
      'UPDATE rank_tokens SET used = 1 WHERE tok = ?1 AND game = ?2 AND dev = ?3 AND used = 0 RETURNING created_at'
    ).bind(String(body.tok || ''), body.game, dev).first();
    if (!t) return bad('bad-token', 403);
    const secs = (now - t.created_at) / 1000;
    if (secs > cfg.maxSec) return bad('token-expired', 403);
    if (secs < cfg.minSec) return bad('too-fast', 403);
    if (score > cfg.maxPerSec * secs) return bad('implausible-score', 403);

    const nowS = Math.floor(now / 1000);
    const day = dayCN(now);
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO scores (game, dev, name, score, ip_hash, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
         ON CONFLICT(game, dev) DO UPDATE SET
           name = excluded.name,
           score = MAX(scores.score, excluded.score),
           ip_hash = excluded.ip_hash,
           updated_at = CASE WHEN excluded.score > scores.score THEN excluded.updated_at ELSE scores.updated_at END`
      ).bind(body.game, dev, name, score, ip, nowS),
      env.DB.prepare(
        `INSERT INTO scores_daily (game, day, dev, name, score, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
         ON CONFLICT(game, day, dev) DO UPDATE SET
           name = excluded.name,
           score = MAX(scores_daily.score, excluded.score),
           updated_at = CASE WHEN excluded.score > scores_daily.score THEN excluded.updated_at ELSE scores_daily.updated_at END`
      ).bind(body.game, day, dev, name, score, nowS),
    ]);
    const best = await env.DB.prepare('SELECT score FROM scores WHERE game = ?1 AND dev = ?2').bind(body.game, dev).first();
    const rank = await env.DB.prepare('SELECT COUNT(*) + 1 AS r FROM scores WHERE game = ?1 AND score > ?2').bind(body.game, best.score).first();
    return json({ ok: true, best: best.score, rank: rank.r });
  }

  return bad('bad-act');
}
