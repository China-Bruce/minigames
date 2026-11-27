// Pages Functions 共享工具（不在 functions/ 目录下，所以不会被当成路由）
export const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra },
  });

export const bad = (error, status = 400) => json({ ok: false, error }, status);

// 中国时区的日期 yyyy-mm-dd（「今日榜」按北京时间切日）
export const dayCN = (t = Date.now()) => new Date(t + 8 * 3600e3).toISOString().slice(0, 10);

export async function sha256(s) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

// 只存 IP 的加盐哈希，不存原始 IP
export async function ipHash(request, env) {
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || '0.0.0.0';
  return (await sha256((env.IP_SALT || 'turnoffbrain-default-salt') + '|' + ip)).slice(0, 32);
}

/**
 * 固定窗口限频：同一个 key 在 windowSec 秒内最多 limit 次。超限返回 false。
 * 用 D1 一条 UPSERT ... RETURNING 完成，原子计数。
 */
export async function rateLimit(env, key, limit, windowSec) {
  const win = Math.floor(Date.now() / 1000 / windowSec);
  const row = await env.DB.prepare(
    `INSERT INTO rate_limits (key, win, count, expires_at) VALUES (?1, ?2, 1, ?3)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN rate_limits.win = excluded.win THEN rate_limits.count + 1 ELSE 1 END,
       win = excluded.win,
       expires_at = excluded.expires_at
     RETURNING count`
  ).bind(key, win, (win + 1) * windowSec).first();
  return !row || row.count <= limit;
}

// 偶尔清理过期数据（约 1% 的请求触发），不阻塞响应
export function maybeCleanup(ctx, env) {
  if (Math.random() > 0.01) return;
  const now = Math.floor(Date.now() / 1000);
  const old = dayCN(Date.now() - 3 * 864e5);
  ctx.waitUntil(env.DB.batch([
    env.DB.prepare('DELETE FROM rate_limits WHERE expires_at < ?1').bind(now),
    env.DB.prepare('DELETE FROM view_seen WHERE day < ?1').bind(old),
    env.DB.prepare('DELETE FROM rank_tokens WHERE created_at < ?1').bind(now - 86400),
  ]).catch(() => {}));
}

export async function readBody(request) {
  const text = await request.text();
  if (text.length > 4096) throw new Error('too-large');
  return text ? JSON.parse(text) : {};
}

// 游戏路径规范化：只接受 /games/<slug>/
export function normPath(p) {
  const m = /^\/?games\/([a-z0-9-]{1,40})\/?(?:index\.html)?$/.exec(String(p || '').trim());
  return m ? { path: '/games/' + m[1] + '/', slug: m[1] } : null;
}
