/**
 * /api/visitors —— 独立访客数（首页右上角「● 1,234 位访客」）
 *   GET  /api/visitors  → { count }                 只读，边缘缓存 60 秒
 *   POST /api/visitors  → { ok, count, counted }    记一次来访：同一 IP 永远只算 1 个访客
 * 只存 IP 的加盐哈希（server/lib.js ipHash，盐是 Pages 机密 IP_SALT），不存原始 IP；明显的爬虫 UA 不计。
 */
import { json, ipHash } from '../../server/lib.js';

const BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link|preview|headless|phantom|puppeteer|playwright|selenium|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|curl|wget|python|httpclient|okhttp|java\/|go-http|axios|node-fetch|libwww|scrapy|feed|rss/i;
const CACHE_KEY = 'https://turnoffbrain.internal/api/visitors-count';
const TTL = 60;

async function cachedCount(env, waitUntil, fresh) {
  const cache = caches.default;
  if (!fresh) {
    const hit = await cache.match(CACHE_KEY);
    if (hit) return +(await hit.text()) || 0;
  }
  const row = await env.DB.prepare('SELECT COUNT(*) AS n FROM visitors').first();
  const n = row ? row.n : 0;
  waitUntil(cache.put(CACHE_KEY, new Response(String(n), { headers: { 'cache-control': 'public, max-age=' + TTL } })));
  return n;
}

export async function onRequestGet({ env, waitUntil }) {
  const count = await cachedCount(env, waitUntil, false);
  return json({ count }, 200, { 'cache-control': 'public, max-age=30' });
}

export async function onRequestPost({ request, env, waitUntil }) {
  const ua = request.headers.get('user-agent') || '';
  let counted = false;
  if (ua && !BOT.test(ua)) {
    const h = await ipHash(request, env);
    const r = await env.DB.prepare('INSERT OR IGNORE INTO visitors (ip_hash, first_seen) VALUES (?1, ?2)').bind(h, Date.now()).run();
    counted = (r.meta && r.meta.changes) > 0;
  }
  // 新访客：重新数一次并刷新缓存，让他马上看到自己被算进去；老访客：用缓存
  const count = await cachedCount(env, waitUntil, counted);
  return json({ ok: true, count, counted });
}
