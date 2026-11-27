/*
 * site.js —— 每个页面在 <head> 里紧跟 config.js 引入。
 *   <script src="config.js"></script>
 *   <script src="site.js"></script>                      （首页、about 加 data-adsense-verify）
 * 负责：GA4、AdSense 验证代码（仅首页/about）、站点根路径、localStorage 封装、分享、浏览量（/api/views）。
 * 所有功能在配置留空时安全降级。
 */
(() => {
  const C = window.SITE_CONFIG || {};
  const me = document.currentScript;
  // 站点根目录：site.js 所在目录（turnoffbrain.com 上就是 /）
  const ROOT = me ? new URL('./', me.src).href : new URL('./', location.href).href;
  const ROOT_PATH = new URL(ROOT).pathname; // 例如 /minigames/ 或 /

  // ---------- GA4 ----------
  if (/^G-[A-Z0-9]+$/i.test(C.ga4Id || '')) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(C.ga4Id);
    document.head.append(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', C.ga4Id);
  } else {
    window.gtag = window.gtag || function () {};
  }

  // ---------- AdSense 站点验证（首页 / about 页头预加载） ----------
  const validClient = /^ca-pub-\d{10,20}$/.test(C.adsenseClient || '');
  if (me && me.hasAttribute('data-adsense-verify') && validClient) {
    const m = document.createElement('meta');
    m.name = 'google-adsense-account';
    m.content = C.adsenseClient;
    document.head.append(m);
    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + C.adsenseClient;
    document.head.append(s);
  }

  // ---------- localStorage 封装（每个游戏一个前缀） ----------
  function store(prefix) {
    const KEY = prefix ? prefix.replace(/:?$/, ':') : '';
    return {
      get(k, d) {
        try { const v = localStorage.getItem(KEY + k); return v === null ? d : JSON.parse(v); }
        catch (e) { return d; }
      },
      set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) {} },
      del(k) { try { localStorage.removeItem(KEY + k); } catch (e) {} },
    };
  }

  // ---------- 分享 ----------
  // 触屏设备优先 navigator.share，否则打开 X intent。
  function shareUrlFor(path) {
    const base = (C.siteUrl || ROOT).replace(/\/?$/, '/');
    if (!path) return location.href.split('#')[0].split('?')[0];
    return new URL(path.replace(/^\//, ''), base).href;
  }
  function intentUrl(text, url) {
    return 'https://x.com/intent/post?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url);
  }
  async function share(opt) {
    opt = opt || {};
    const url = opt.url || shareUrlFor();
    const text = opt.text || document.title;
    const touch = matchMedia('(pointer: coarse)').matches;
    if (touch && navigator.share) {
      try { await navigator.share({ title: opt.title || document.title, text, url }); return 'native'; }
      catch (e) { if (e && e.name === 'AbortError') return 'cancel'; }
    }
    window.open(intentUrl(text, url), '_blank', 'noopener');
    return 'x';
  }

  // ---------- 浏览量 ----------
  let viewsPromise = null;
  function loadViews() {
    if (!C.viewsUrl) return Promise.resolve(null);
    if (!viewsPromise) {
      viewsPromise = fetch(C.viewsUrl).then(r => r.ok ? r.json() : null).catch(() => null);
    }
    return viewsPromise;
  }
  // path 形如 '/games/pupu-nose/'，用路径末尾匹配，兼容子路径发布
  function countViews(views, path, oldPaths) {
    if (!views) return 0;
    const one = p => Object.keys(views).filter(k => k.endsWith(p)).reduce((s, k) => s + (+views[k] || 0), 0);
    return [path].concat(oldPaths || []).reduce((s, p) => s + one(p), 0);
  }
  const viewFormat = (() => {
    try { return new Intl.NumberFormat('zh-CN', { notation: 'compact', maximumFractionDigits: 1 }); }
    catch (e) { return { format: n => String(n) }; }
  })();

  // 游戏页：counter 模式下打开即 POST /api/views 计一次（每个浏览器会话只发一次，服务端再按 IP/天去重）
  function pingView() {
    if (!C.viewsUrl || C.viewsMode !== 'counter') return;
    const path = location.pathname.startsWith(ROOT_PATH)
      ? '/' + location.pathname.slice(ROOT_PATH.length) : location.pathname;
    const k = 'site:pinged:' + path;
    try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch (e) {}
    fetch(C.viewsUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ path }),
      keepalive: true,
    }).catch(() => {});
  }

  window.Site = {
    config: C,
    root: ROOT,
    rootPath: ROOT_PATH,
    store,
    share,
    shareUrlFor,
    intentUrl,
    loadViews,
    countViews,
    formatViews: n => viewFormat.format(n),
    pingView,
    adsEnabled: validClient && /^\d{10}$/.test(C.adsenseSlot || ''),
  };
})();
