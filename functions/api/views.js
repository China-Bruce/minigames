/**
 * /api/views —— 浏览量（替代 .apps-script/counter-views.gs）
 *   GET  /api/views                  → { "/games/pupu-nose/": 123, ... }   首页「人气」用，边缘缓存 60 秒
 *   POST /api/views  {"path":"/games/pupu-nose/"} → { ok, path, count, counted }
 * 防刷：只接受已登记的游戏路径；同一 IP 同一路径每天只计 1 次；每 IP 每分钟最多 30 次请求。
 */
import { json, bad, dayCN, sha256, ipHash, rateLimit, maybeCleanup, readBody, normPath } from '../../server/lib.js';
import { isGame } from '../../server/games.js';

export async function onRequestGet({ request, env, waitUntil }) {
  const cache = caches.default;
  const hit = await cache.match(request);
  if (hit) return hit;
  const { results } = await env.DB.prepare('SELECT path, count FROM views').all();
  const out = {};
  for (const r of results || []) out[r.path] = r.count;
  const res = json(out, 200, { 'cache-control': 'public, max-age=60, stale-while-revalidate=300' });
  waitUntil(cache.put(request, res.clone()));
  return res;
}

export async function onRequestPost(ctx) {
  const { request, env } = ctx;
  let body;
  try { body = await readBody(request); } catch (e) { return bad('bad-json'); }
  const p = normPath(body.path);
  if (!p || !isGame(p.slug)) return bad('unknown-path', 404);

  const ip = await ipHash(request, env);
  if (!(await rateLimit(env, 'v:' + ip, 30, 60))) return bad('rate-limited', 429);

  const day = dayCN();
  const seenKey = await sha256(ip + '|' + p.path + '|' + day);
  const now = Math.floor(Date.now() / 1000);
  const first = await env.DB.prepare('INSERT OR IGNORE INTO view_seen (key, day) VALUES (?1, ?2)').bind(seenKey, day).run();
  const counted = (first.meta && first.meta.changes) > 0;
  let row;
  if (counted) {
    row = await env.DB.prepare(
      `INSERT INTO views (path, count, updated_at) VALUES (?1, 1, ?2)
       ON CONFLICT(path) DO UPDATE SET count = views.count + 1, updated_at = excluded.updated_at
       RETURNING count`
    ).bind(p.path, now).first();
  } else {
    row = await env.DB.prepare('SELECT count FROM views WHERE path = ?1').bind(p.path).first();
  }
  maybeCleanup(ctx, env);
  return json({ ok: true, path: p.path, count: row ? row.count : 0, counted });
}
