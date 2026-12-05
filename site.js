/*
 * site.js —— 每个页面在 <head> 里紧跟 config.js 引入。
 *   <script src="config.js"></script>
 *   <script src="site.js"></script>                      （首页、about 加 data-adsense-verify）
 * 负责：多语言（按 URL 分语言）、GA4、AdSense 验证代码（仅首页/about）、站点根路径、localStorage 封装、分享、浏览量（/api/views）。
 * 所有功能在配置留空时安全降级。
 */
(() => {
  const C = window.SITE_CONFIG || {};
  const me = document.currentScript;

  // ---------- 多语言（en / zh / ja） ----------
  // 每种语言有独立 URL：英文 /…，中文 /zh/…，日文 /ja/…（build 生成静态 HTML，<html data-lang-page="zh">）。
  // 只有用户主动在右上角切换才保存选择：localStorage「tob_lang」+ cookie「tob_lang」（给根路径的 Pages Function 用）。
  // 旧版本的「lang」键不再读取，避免测试遗留值让访客卡在某种语言。
  // 根路径 / ：没保存过选择 → 按 navigator.languages 跳到 /zh/ 或 /ja/（服务端也会按 Accept-Language 302，这里是兜底）。
  const LANGS = ['en', 'zh', 'ja'];
  const LANG_NAMES = { en: 'English', zh: '中文', ja: '日本語' };
  const HTML_LANG = { en: 'en', zh: 'zh-Hans', ja: 'ja' };
  const HREFLANG = HTML_LANG;
  const KEY = 'tob_lang';
  const saved = () => { try { const v = localStorage.getItem(KEY); return LANGS.includes(v) ? v : null; } catch (e) { return null; } };
  function browserLang() {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    for (const raw of list) {
      const l = String(raw || '').toLowerCase();
      if (l.startsWith('zh')) return 'zh';
      if (l.startsWith('ja')) return 'ja';
      if (l.startsWith('en')) return 'en';
    }
    return 'en';
  }
  const htmlEl = document.documentElement;
  const PAGE_LANG = LANGS.includes(htmlEl.dataset.langPage) ? htmlEl.dataset.langPage : null;
  let LANG = PAGE_LANG || saved() || browserLang();
  // 站点根目录：site.js 所在目录（turnoffbrain.com 上就是 /）
  const ROOT = me ? new URL('./', me.src).href : new URL('./', location.href).href;
  const ROOT_PATH = new URL(ROOT).pathname;
  const prefixOf = l => (l === 'en' ? '' : l + '/');
  const HOME = ROOT + prefixOf(LANG);
  // 当前页面在其他语言下的地址（build 写在 <link rel="alternate" hreflang>）
  function altUrl(l) {
    const link = document.querySelector('link[rel="alternate"][hreflang="' + HREFLANG[l] + '"]');
    if (!link) return null;
    const u = new URL(link.getAttribute('href'), location.href);
    return u.pathname + location.search;
  }
  if (PAGE_LANG === 'en' && location.pathname === ROOT_PATH) {
    const want = saved() || browserLang();
    if (want !== 'en') { const u = altUrl(want); if (u) location.replace(u); }
  }
  const setHtmlLang = () => { htmlEl.lang = HTML_LANG[LANG]; htmlEl.dataset.uiLang = LANG; };
  setHtmlLang();

  const SITE_NAME = { en: C.siteNameEn || 'Turn Off Brain', zh: C.siteName || '关脑小游戏', ja: C.siteNameJa || '脳オフゲーム' };
  const COMMON = {
    en: {
      siteName: SITE_NAME.en, 'nav.games': 'All games', 'nav.about': 'About / Contact', 'nav.privacy': 'Privacy',
      'foot.games': 'All games', 'foot.about': 'About', 'foot.contact': 'Contact', 'foot.privacy': 'Privacy Policy', 'foot.terms': 'Terms of Use',
      copy: '© 2026 Turn Off Brain', back: '← Back', moreNext: 'Next: {title} →', lang: 'Language',
      'contact.mail': 'Email: ', 'contact.or': '; or ', 'contact.issues': 'send feedback on GitHub (Issues)',
    },
    zh: {
      siteName: SITE_NAME.zh, 'nav.games': '全部游戏', 'nav.about': '关于 / 联系', 'nav.privacy': '隐私政策',
      'foot.games': '全部游戏', 'foot.about': '关于我们', 'foot.contact': '联系方式', 'foot.privacy': '隐私政策', 'foot.terms': '使用条款',
      copy: '© 2026 关脑小游戏 Turn Off Brain', back: '← 返回', moreNext: '下一个：{title} →', lang: '语言',
      'contact.mail': '邮箱：', 'contact.or': '；或 ', 'contact.issues': '在 GitHub 上提交反馈（Issues）',
    },
    ja: {
      siteName: SITE_NAME.ja, 'nav.games': 'ゲーム一覧', 'nav.about': '運営者情報・お問い合わせ', 'nav.privacy': 'プライバシー',
      'foot.games': 'ゲーム一覧', 'foot.about': '運営者情報', 'foot.contact': 'お問い合わせ', 'foot.privacy': 'プライバシーポリシー', 'foot.terms': '利用規約',
      copy: '© 2026 脳オフゲーム Turn Off Brain', back: '← 戻る', moreNext: '次はこれ：{title} →', lang: '言語',
      'contact.mail': 'メール：', 'contact.or': '、または ', 'contact.issues': 'GitHub でフィードバックを送る（Issues）',
    },
  };
  const pageDict = { en: {}, zh: {}, ja: {} };
  const langListeners = [];

  function t(key, vars) {
    let v = pageDict[LANG][key];
    if (v === undefined) v = COMMON[LANG][key];
    if (v === undefined) v = pageDict.en[key];
    if (v === undefined) v = COMMON.en[key];
    if (v === undefined) v = key;
    return vars ? String(v).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m)) : v;
  }
  // data-i18n="key" → textContent；data-i18n-html="key" → innerHTML；data-i18n-attr="placeholder:key;title:key"
  function applyI18n(root) {
    root = root || document;
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-attr]').forEach(el => {
      el.dataset.i18nAttr.split(';').forEach(pair => {
        const [attr, key] = pair.split(':').map(x => x.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
    if (pageDict[LANG].title || pageDict.en.title) document.title = t('title');
    document.querySelectorAll('select.lang-switch').forEach(sel => { sel.value = LANG; });
    document.querySelectorAll('.lang-cur').forEach(el => { el.textContent = LANG_NAMES[LANG]; });
  }
  function addDict(d) { LANGS.forEach(l => Object.assign(pageDict[l], (d && d[l]) || {})); }
  function remember(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
    try { document.cookie = KEY + '=' + l + ';path=/;max-age=31536000;samesite=lax'; } catch (e) {}
  }
  // 返回 true 表示要跳到另一种语言的 URL（调用方不用再原地切换）
  function setLang(l) {
    if (!LANGS.includes(l)) return false;
    remember(l);
    if (PAGE_LANG) {
      if (l === LANG) return false;
      const u = altUrl(l);
      if (u) { location.href = u; return true; }
    }
    LANG = l;
    setHtmlLang();
    applyI18n();
    langListeners.forEach(fn => { try { fn(l); } catch (e) {} });
    return false;
  }
  // 右上角语言切换：「🌐 中文 ▾」胶囊，原生 <select> 盖在上面（手机上弹系统选择器）
  function langSwitcher() {
    const wrap = document.createElement('label');
    wrap.className = 'lang-pill';
    wrap.title = 'Language / 语言 / 言語';
    const cur = document.createElement('span');
    cur.className = 'lang-cur';
    cur.textContent = LANG_NAMES[LANG];
    const sel = document.createElement('select');
    sel.className = 'lang-switch';
    sel.setAttribute('aria-label', 'Language / 语言 / 言語');
    LANGS.forEach(l => { const o = document.createElement('option'); o.value = l; o.textContent = LANG_NAMES[l]; sel.append(o); });
    sel.value = LANG;
    sel.addEventListener('change', () => { if (!setLang(sel.value)) cur.textContent = LANG_NAMES[LANG]; });
    wrap.append('🌐 ', cur, ' ▾', sel);
    return wrap;
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-lang-switcher]').forEach(el => el.append(langSwitcher()));
    applyI18n();
    visitors();
  });

  // ---------- 独立访客（首页右上角「● 1,234 位访客」） ----------
  // 每个浏览器会话第一次打开本站任何页面时 POST 记一次（服务端按 IP 加盐哈希去重，同一 IP 只算 1 个访客）；
  // 之后只 GET 读数。数字先用 localStorage 里上次的值立刻显示（不淡入、不闪），后台拿到新值再悄悄替换；
  // 没有缓存（第一次来）就先显示「●  — 位访客」占位，固定数字宽度，数字到了不会挪位置。
  const VIS_L = { zh: '位访客', en: 'visitors', ja: '人の訪問者' };
  const VIS_KEY = 'site:visitors';
  let visN = null, visFresh = false;
  function visRender() {
    const lab = (LANG === 'en' && visN === 1) ? 'visitor' : (VIS_L[LANG] || VIS_L.en);
    let num = '—';
    if (visN != null) { try { num = new Intl.NumberFormat('en-US').format(visN); } catch (e) { num = String(visN); } }
    document.querySelectorAll('[data-visitors]').forEach(el => {
      const n = el.querySelector('.vis-n');
      if (n.textContent !== num) n.textContent = num;
      if (visN == null) n.style.minWidth = '4.5ch'; // 占位时固定宽度
      el.querySelector('.vis-l').textContent = lab;
      el.title = visN == null ? '' : num + ' ' + lab;
      if (!el.classList.contains('on')) {
        // 有缓存值（或已显示过）就不播淡入动画，避免每次打开都像「重新加载」
        el.classList.add('on');
        el.style.animation = 'none';
      }
    });
  }
  function visitors() {
    const url = C.visitorsUrl === undefined ? '/api/visitors' : C.visitorsUrl;
    if (!url || !/^https?:$/.test(location.protocol)) return;
    const k = 'site:visited';
    let done = false; try { done = !!sessionStorage.getItem(k); } catch (e) {}
    const show = document.querySelector('[data-visitors]');
    if (show) {
      // 先用缓存的数字立刻显示
      try { const c = JSON.parse(localStorage.getItem(VIS_KEY) || 'null'); if (c && typeof c.n === 'number') visN = c.n; } catch (e) {}
      visRender();
    }
    if (done && !show) return;
    // 本会话已记过、且缓存不到 1 分钟：不用再请求
    try { const c = JSON.parse(localStorage.getItem(VIS_KEY) || 'null'); if (done && c && Date.now() - c.t < 60000) return; } catch (e) {}
    const go = () => (done ? fetch(url) : fetch(url, { method: 'POST', keepalive: true }))
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (!d || typeof d.count !== 'number') return;
        try { sessionStorage.setItem(k, '1'); } catch (e) {}
        try { localStorage.setItem(VIS_KEY, JSON.stringify({ n: d.count, t: Date.now() })); } catch (e) {}
        visN = d.count; visRender();
      }).catch(() => {});
    // 不和首屏资源抢带宽：页面 load 之后再请求（POST 记访客不用等得太久）
    let ran = false; const once = () => { if (!ran) { ran = true; go(); } };
    if (document.readyState === 'complete') once(); else { addEventListener('load', () => setTimeout(once, 0), { once: true }); setTimeout(once, 2500); }
  }
  langListeners.push(visRender);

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
  // 浏览量先读 localStorage 里上次的值（cachedViews，同步），后台 loadViews 拿到新值再更新，首页卡片上的 👀 不会每次都「冒出来」
  const VIEWS_KEY = 'site:views';
  let viewsPromise = null;
  function cachedViews() {
    try { const c = JSON.parse(localStorage.getItem(VIEWS_KEY) || 'null'); return c && c.v && typeof c.v === 'object' ? c.v : null; } catch (e) { return null; }
  }
  function loadViews() {
    if (!C.viewsUrl) return Promise.resolve(null);
    if (!viewsPromise) {
      viewsPromise = fetch(C.viewsUrl).then(r => r.ok ? r.json() : null).then(v => {
        if (v) try { localStorage.setItem(VIEWS_KEY, JSON.stringify({ v, t: Date.now() })); } catch (e) {}
        return v;
      }).catch(() => null);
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
    try { return new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }); }
    catch (e) { return { format: n => String(n) }; }
  })();

  // 游戏页：counter 模式下打开即 POST /api/views 计一次（每个浏览器会话只发一次，服务端再按 IP/天去重）
  function pingView() {
    if (!C.viewsUrl || C.viewsMode !== 'counter') return;
    const path = (location.pathname.startsWith(ROOT_PATH)
      ? '/' + location.pathname.slice(ROOT_PATH.length) : location.pathname).replace(/^\/(zh|ja)\//, '/');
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
    langs: LANGS,
    langNames: LANG_NAMES,
    lang: () => LANG,
    pageLang: PAGE_LANG,
    home: HOME,
    prefix: prefixOf(LANG),
    htmlLang: HTML_LANG,
    setLang,
    onLang: fn => langListeners.push(fn),
    t,
    addDict,
    applyI18n,
    langSwitcher,
    siteName: () => SITE_NAME[LANG],
    root: ROOT,
    rootPath: ROOT_PATH,
    store,
    share,
    shareUrlFor,
    intentUrl,
    loadViews,
    cachedViews,
    countViews,
    formatViews: n => viewFormat.format(n),
    pingView,
    adsEnabled: validClient && /^\d{10}$/.test(C.adsenseSlot || ''),
  };
})();
