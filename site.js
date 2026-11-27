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

  // ---------- 多语言（en / zh / ja） ----------
  // 首次访问按 navigator.languages[0] 自动选：zh* → 中文，ja* → 日文，其他 → 英文；
  // 用户在右上角切换后存 localStorage 的 lang（纯字符串），全站生效（游戏页也读同一个键）。
  const LANGS = ['en', 'zh', 'ja'];
  const LANG_NAMES = { en: 'English', zh: '中文', ja: '日本語' };
  const HTML_LANG = { en: 'en', zh: 'zh-CN', ja: 'ja' };
  function detectLang() {
    let s = null;
    try { s = localStorage.getItem('lang'); } catch (e) {}
    if (LANGS.includes(s)) return s;
    const l = String((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase();
    return l.startsWith('zh') ? 'zh' : l.startsWith('ja') ? 'ja' : 'en';
  }
  let LANG = detectLang();
  const htmlEl = document.documentElement;
  const setHtmlLang = () => { htmlEl.lang = HTML_LANG[LANG]; htmlEl.dataset.uiLang = LANG; };
  setHtmlLang(); // 在 <head> 里同步执行，避免整页先闪一下英文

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
  }
  function addDict(d) { LANGS.forEach(l => Object.assign(pageDict[l], (d && d[l]) || {})); }
  function setLang(l) {
    if (!LANGS.includes(l)) return;
    LANG = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    setHtmlLang();
    applyI18n();
    langListeners.forEach(fn => { try { fn(l); } catch (e) {} });
  }
  function langSwitcher() {
    const sel = document.createElement('select');
    sel.className = 'lang-switch';
    sel.setAttribute('aria-label', 'Language / 语言 / 言語');
    LANGS.forEach(l => { const o = document.createElement('option'); o.value = l; o.textContent = LANG_NAMES[l]; sel.append(o); });
    sel.value = LANG;
    sel.addEventListener('change', () => setLang(sel.value));
    return sel;
  }
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-lang-switcher]').forEach(el => el.append(langSwitcher()));
    applyI18n();
  });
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
    try { return new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 }); }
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
    langs: LANGS,
    langNames: LANG_NAMES,
    lang: () => LANG,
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
    countViews,
    formatViews: n => viewFormat.format(n),
    pingView,
    adsEnabled: validClient && /^\d{10}$/.test(C.adsenseSlot || ''),
  };
})();
