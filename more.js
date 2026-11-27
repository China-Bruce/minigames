/*
 * more.js —— 由 ad.js 自动引入，不需要单独写 <script>。
 *  1. 打开游戏时，把本游戏路径写进首页同款的「最近游玩」（localStorage: recent，最多 6 条）；
 *  2. 第一次出结果时，从首页列表里随机挑一个别的游戏（优先没玩过的），
 *     链接插到结果面板里 a[data-home]（「返回首页」）的旁边。
 * 没有 data-result 的游戏可手动调用 window.moreGames()。
 */
(() => {
  const me = document.currentScript;
  const ROOT = me ? new URL('./', me.src).href : new URL('../../', location.href).href;
  const rootPath = new URL(ROOT).pathname;
  // 去掉语言前缀 zh/ ja/：最近游玩、浏览量都按不带语言的路径 games/<slug>/ 记
  const here = (location.pathname.startsWith(rootPath) ? location.pathname.slice(rootPath.length) : '').replace(/^(zh|ja)\//, '');
  const HOME = window.Site && Site.home ? Site.home : ROOT;
  const isGame = /^games\/[^/]+\/(index\.html)?$/.test(here);
  const myPath = here.replace(/index\.html$/, '');

  const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  if (isGame) {
    const recent = get('recent', []).filter(p => p !== myPath);
    recent.unshift(myPath);
    set('recent', recent.slice(0, 6));
    if (window.Site && Site.pingView) Site.pingView();
  }

  function parseHomeList(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const tpl = doc.getElementById('games-all');
    const nodes = [
      ...(tpl && tpl.content ? tpl.content.querySelectorAll('li') : []),
      ...doc.querySelectorAll('#games > li'),
    ];
    const seen = new Set();
    return nodes.map(li => {
      const a = li.querySelector('a[href]');
      const h = li.querySelector('h3');
      const en = (h ? h.textContent : a ? a.textContent : '').trim();
      const path = a && (li.dataset.path || a.getAttribute('href')).replace(/index\.html$/, '').replace(/^\/((zh|ja)\/)?/, '');
      if (!path || seen.has(path)) return null;
      seen.add(path);
      return { path, title: { en, zh: li.dataset.titleZh || en, ja: li.dataset.titleJa || en } };
    }).filter(Boolean);
  }
  let listPromise = null;
  function loadList() {
    if (!listPromise) {
      listPromise = fetch(ROOT + 'games.json', { cache: 'no-cache' })
        .then(r => r.ok ? r.json() : Promise.reject())
        .then(arr => (arr || []).map(g => ({ path: g.path, title: g.title || {} })))
        .catch(() => fetch(ROOT, { cache: 'no-cache' })
          .then(r => r.ok ? r.text() : '')
          .then(html => parseHomeList(html))
          .catch(() => []));
    }
    return listPromise;
  }

  let done = false;
  async function moreGames() {
    if (done) return;
    done = true;
    const list = (await loadList()).filter(g => g.path !== myPath);
    if (!list.length) return;
    const recent = get('recent', []);
    const fresh = list.filter(g => !recent.includes(g.path));
    const pool = fresh.length ? fresh : list;
    const g = pool[Math.floor(Math.random() * pool.length)];
    const home = document.querySelector('a[data-home]');
    const a = document.createElement('a');
    a.className = 'more-next';
    a.href = HOME + g.path;
    const lang = window.Site ? Site.lang() : 'en';
    const label = () => {
      const l = window.Site ? Site.lang() : lang;
      const title = g.title[l] || g.title.en;
      a.textContent = window.Site ? Site.t('moreNext', { title }) : 'Next: ' + title + ' →';
    };
    label();
    if (window.Site) Site.onLang(label);
    if (home) home.after(a);
    else {
      const res = me && me.dataset.result && document.querySelector(me.dataset.result);
      if (res) res.append(a);
    }
  }
  window.moreGames = moreGames;

  const sel = me && me.dataset.result;
  if (sel) {
    const visible = el => el && (el.checkVisibility ? el.checkVisibility() : el.getClientRects().length > 0);
    const t = setInterval(() => {
      if (visible(document.querySelector(sel))) { clearInterval(t); moreGames(); }
    }, 400);
  }
})();
