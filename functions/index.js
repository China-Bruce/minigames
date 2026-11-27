// 根路径 / ：按访客语言 302 到 /zh/ 或 /ja/（只处理 /，其他路径都是静态文件，不经过 Functions）。
//  - 用户主动在右上角选过语言 → cookie tob_lang 优先（选 en 就留在 /）；
//  - 否则按 Accept-Language（按 q 值排序，第一个 zh* / ja* / en*）；
//  - 已知爬虫 / 预览抓取不跳，保证英文 / 可被收录；响应带 Vary，避免缓存串语言。
// 页面里的 site.js 还有一层按 navigator.languages 的兜底跳转。
const BOT = /bot|crawl|spider|slurp|bingpreview|mediapartners|adsbot|facebookexternalhit|facebot|embedly|quora|pinterest|vkshare|w3c_validator|lighthouse|pagespeed|google-inspectiontool|whatsapp|telegram|discord|slack|skype|line\//i;
const VARY = 'Accept-Language, Cookie';

function fromAcceptLanguage(h) {
  if (!h) return null;
  const list = h.split(',').map((part, i) => {
    const [tag, ...params] = part.trim().split(';');
    const q = params.map(p => p.trim()).find(p => p.startsWith('q='));
    return { tag: tag.toLowerCase(), q: q ? parseFloat(q.slice(2)) || 0 : 1, i };
  }).filter(x => x.tag && x.q > 0).sort((a, b) => b.q - a.q || a.i - b.i);
  for (const { tag } of list) {
    if (tag.startsWith('zh')) return 'zh';
    if (tag.startsWith('ja')) return 'ja';
    if (tag.startsWith('en')) return 'en';
  }
  return null;
}

export async function onRequest(ctx) {
  const req = ctx.request;
  const url = new URL(req.url);
  if (url.pathname !== '/' || !['GET', 'HEAD'].includes(req.method)) return ctx.next();
  const ua = req.headers.get('user-agent') || '';
  let lang = null;
  if (!BOT.test(ua)) {
    const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)tob_lang=(en|zh|ja)\b/);
    lang = m ? m[1] : fromAcceptLanguage(req.headers.get('accept-language'));
  }
  if (lang === 'zh' || lang === 'ja') {
    return new Response(null, {
      status: 302,
      headers: { Location: '/' + lang + '/' + url.search, Vary: VARY, 'Cache-Control': 'private, no-store' },
    });
  }
  const res = await ctx.next();
  const out = new Response(res.body, res);
  out.headers.set('Vary', VARY);
  return out;
}
