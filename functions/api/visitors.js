/**
 * /api/visitors —— 独立访客数（首页右上角「● 1,234 位访客」）
 *   GET  /api/visitors  → { count }                 只读，边缘缓存 60 秒
 *   POST /api/visitors  → { ok, count, counted }    记一次来访：同一 IP 永远只算 1 个访客
 * 只存 IP 的加盐 SHA-256（盐是 Pages 机密 IP_SALT），不存原始 IP；IPv6 按 /64 算一个访客；明显的爬虫 UA 不计。
 */
import { json, sha256 } from '../../server/lib.js';

// IPv6 只取前 64 位（同一户宽带的隐私地址会不停换后半段，按完整地址会把一个人算成很多人）
function visitorKey(request) {
  const ip = (request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || '0.0.0.0').split(',')[0].trim();
  if (!ip.includes(':')) return ip;
  let parts = ip.toLowerCase().split('::');
  const head = parts[0] ? parts[0].split(':') : [], tail = parts[1] ? parts[1].split(':') : [];
  const full = parts.length > 1 ? head.concat(Array(Math.max(0, 8 - head.length - tail.length)).fill('0'), tail) : head;
  return full.slice(0, 4).map(x => (parseInt(x, 16) || 0).toString(16)).join(':') + '::/64';
}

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
  // 浏览器 + 边缘都缓存 60 秒，过期后先给旧值、后台刷新；真实计数在 D1 里，这里只是读数
  return json({ count }, 200, { 'cache-control': 'public, max-age=60, stale-while-revalidate=300' });
}

export async function onRequestPost({ request, env, waitUntil }) {
  const ua = request.headers.get('user-agent') || '';
  let counted = false;
  if (ua && !BOT.test(ua)) {
    const h = (await sha256((env.IP_SALT || 'turnoffbrain-default-salt') + '|visitor|' + visitorKey(request))).slice(0, 32);
    const r = await env.DB.prepare('INSERT OR IGNORE INTO visitors (ip_hash, first_seen) VALUES (?1, ?2)').bind(h, Date.now()).run();
    counted = (r.meta && r.meta.changes) > 0;
  }
  // 新访客：重新数一次并刷新缓存，让他马上看到自己被算进去；老访客：用缓存
  const count = await cachedCount(env, waitUntil, counted);
  return json({ ok: true, count, counted });
}
