#!/usr/bin/env node
/*
 * gen-pages.js —— build.sh 调用：把源页面（英文模板 + 字典）生成三种语言的静态 HTML 到 dist/。
 *   英文 /…   中文 /zh/…   日文 /ja/…
 * 每页输出：对应语言的正文、title、description、canonical、hreflang(en / zh-Hans / ja / x-default)、
 *           og / twitter、JSON-LD（WebSite、BreadcrumbList，游戏页再加 VideoGame）、html lang。
 * 另外生成 sitemap.xml（含 xhtml:link alternate）、给共享 JS/CSS 加 ?v=内容哈希（避免浏览器拿旧缓存）。
 * 字典来源：site.js 的 COMMON、各页面的 Site.addDict({...})、游戏页的 const TX={...}。
 * 无依赖，只用 Node 内置模块。
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SRC = path.resolve(__dirname, '..');
const DIST = path.join(SRC, 'dist');
const ORIGIN = 'https://turnoffbrain.com';
const LANGS = ['en', 'zh', 'ja'];
const HREFLANG = { en: 'en', zh: 'zh-Hans', ja: 'ja' };
const OG_LOCALE = { en: 'en_US', zh: 'zh_CN', ja: 'ja_JP' };
const PREFIX = { en: '/', zh: '/zh/', ja: '/ja/' };
const SITE_NAME = { en: 'Turn Off Brain', zh: '关脑小游戏', ja: '脳オフゲーム' };
const HOME_CRUMB = { en: 'Home', zh: '首页', ja: 'ホーム' };
const GAMES_CRUMB = { en: 'Games', zh: '游戏', ja: 'ゲーム' };

// 页面清单：src 源文件，route 不带语言前缀的路径
const PAGES = [
  { src: 'index.html', route: '', kind: 'home', priority: '1.0' },
  { src: 'games/pupu-nose/index.html', route: 'games/pupu-nose/', kind: 'game', slug: 'pupu-nose', priority: '0.9', lvlName: 'nose.round',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/pluck-pluck/index.html', route: 'games/pluck-pluck/', kind: 'game', slug: 'pluck-pluck', priority: '0.9', lvlName: 'n.button',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/lemon-foosball/index.html', route: 'games/lemon-foosball/', kind: 'game', slug: 'lemon-foosball', priority: '0.9',
    genre: { en: ['Sports', 'Casual', 'Simulation'], zh: ['体育', '休闲', '模拟'], ja: ['スポーツ', 'カジュアル', 'シミュレーション'] } },
  { src: 'games/bubble-wrap/index.html', route: 'games/bubble-wrap/', kind: 'game', slug: 'bubble-wrap', priority: '0.9', lvlName: 'bw.s1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/soap-cutting/index.html', route: 'games/soap-cutting/', kind: 'game', slug: 'soap-cutting', priority: '0.9', lvlName: 'sc.s1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/mud-pig-wash/index.html', route: 'games/mud-pig-wash/', kind: 'game', slug: 'mud-pig-wash', priority: '0.9', lvlName: 'mp.n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/sablune/index.html', route: 'games/sablune/', kind: 'game', slug: 'sablune', priority: '0.9',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/fluid/index.html', route: 'games/fluid/', kind: 'game', slug: 'fluid', priority: '0.9',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/sand-and-ink/index.html', route: 'games/sand-and-ink/', kind: 'game', slug: 'sand-and-ink', priority: '0.9',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/grain/index.html', route: 'games/grain/', kind: 'game', slug: 'grain', priority: '0.9',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/fireworks/index.html', route: 'games/fireworks/', kind: 'game', slug: 'fireworks', priority: '0.9',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/physics-sandbox/index.html', route: 'games/physics-sandbox/', kind: 'game', slug: 'physics-sandbox', priority: '0.9',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/suika/index.html', route: 'games/suika/', kind: 'game', slug: 'suika', priority: '0.9',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/keyboard-clack/index.html', route: 'games/keyboard-clack/', kind: 'game', slug: 'keyboard-clack', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/lawn-mowing/index.html', route: 'games/lawn-mowing/', kind: 'game', slug: 'lawn-mowing', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/wood-plane/index.html', route: 'games/wood-plane/', kind: 'game', slug: 'wood-plane', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/pottery-wheel/index.html', route: 'games/pottery-wheel/', kind: 'game', slug: 'pottery-wheel', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/pin-art/index.html', route: 'games/pin-art/', kind: 'game', slug: 'pin-art', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/block-snap/index.html', route: 'games/block-snap/', kind: 'game', slug: 'block-snap', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/crank-music-box/index.html', route: 'games/crank-music-box/', kind: 'game', slug: 'crank-music-box', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/abacus-beads/index.html', route: 'games/abacus-beads/', kind: 'game', slug: 'abacus-beads', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/zipper/index.html', route: 'games/zipper/', kind: 'game', slug: 'zipper', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/domino-topple/index.html', route: 'games/domino-topple/', kind: 'game', slug: 'domino-topple', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/hammer-nails/index.html', route: 'games/hammer-nails/', kind: 'game', slug: 'hammer-nails', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/stamp-thud/index.html', route: 'games/stamp-thud/', kind: 'game', slug: 'stamp-thud', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/wind-chimes/index.html', route: 'games/wind-chimes/', kind: 'game', slug: 'wind-chimes', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/newtons-cradle/index.html', route: 'games/newtons-cradle/', kind: 'game', slug: 'newtons-cradle', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/spray-graffiti/index.html', route: 'games/spray-graffiti/', kind: 'game', slug: 'spray-graffiti', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/ball-pit/index.html', route: 'games/ball-pit/', kind: 'game', slug: 'ball-pit', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/fidget-spinner/index.html', route: 'games/fidget-spinner/', kind: 'game', slug: 'fidget-spinner', priority: '0.9', lvlName: 'n1',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'games/drum-kit/index.html', route: 'games/drum-kit/', kind: 'game', slug: 'drum-kit', priority: '0.9', lvlName: 'fin.red',
    genre: { en: ['Music', 'Casual', 'Simulation'], zh: ['音乐', '休闲', '模拟'], ja: ['音楽', 'カジュアル', 'シミュレーション'] } },
  { src: 'games/chop-wood/index.html', route: 'games/chop-wood/', kind: 'game', slug: 'chop-wood', priority: '0.9', lvlName: 'log.oak',
    genre: { en: ['Casual', 'Relaxing', 'Simulation'], zh: ['休闲', '解压', '模拟'], ja: ['カジュアル', '癒し', 'シミュレーション'] } },
  { src: 'about.html', route: 'about', kind: 'page', priority: '0.4' },
  { src: 'privacy.html', route: 'privacy', kind: 'page', priority: '0.3' },
  { src: 'terms.html', route: 'terms', kind: 'page', priority: '0.3' },
];
const PAGE_ROUTES = new Set(PAGES.map(p => '/' + p.route));
const PER_PAGE = 12; // 首页每页游戏数：电脑约 4 列 × 3 行，手机也刚好一屏多一点
const DEFAULT_GENRE = {
  en: ['Casual', 'Relaxing', 'Simulation'],
  zh: ['休闲', '解压', '模拟'],
  ja: ['カジュアル', '癒し', 'シミュレーション'],
};
const homeRoute = n => (n <= 1 ? '' : 'page/' + n + '/');

function parseGameCards(html) {
  const m = html.match(/<ul id="games">([\s\S]*?)<\/ul>/);
  if (!m) return [];
  const cards = [];
  const re = /<li\b[^>]*>[\s\S]*?<\/li>/g;
  let lm;
  while ((lm = re.exec(m[1]))) {
    const block = lm[0];
    const attrs = (block.match(/^<li\b([^>]*)>/) || [])[1] || '';
    const path = ((attrs.match(/data-path="([^"]*)"/) || [])[1] || '').replace(/^\//, '').replace(/index\.html$/, '');
    if (!path.startsWith('games/')) continue;
    const slug = path.replace(/^games\/|\/$/g, '');
    const date = (attrs.match(/data-date="([^"]*)"/) || [])[1] || '';
    const tags = (attrs.match(/data-tags="([^"]*)"/) || [])[1] || '';
    const titleEn = ((block.match(/<h3>([^<]*)<\/h3>/) || [])[1] || '').trim();
    const descEn = ((block.match(/<p>([^<]*)<\/p>/) || [])[1] || '').trim();
    const titleZh = (attrs.match(/data-title-zh="([^"]*)"/) || [])[1] || titleEn;
    const titleJa = (attrs.match(/data-title-ja="([^"]*)"/) || [])[1] || titleEn;
    const descZh = (attrs.match(/data-desc-zh="([^"]*)"/) || [])[1] || descEn;
    const descJa = (attrs.match(/data-desc-ja="([^"]*)"/) || [])[1] || descEn;
    const thumb = (block.match(/<img[^>]*\ssrc="([^"]+)"/) || [])[1] || ('games/' + slug + '/thumb.webp');
    cards.push({ html: block, path, slug, date, tags, thumb, title: { en: titleEn, zh: titleZh, ja: titleJa }, desc: { en: descEn, zh: descZh, ja: descJa } });
  }
  return cards;
}
function discoverGamesFromHome(cards) {
  const have = new Set(PAGES.filter(p => p.kind === 'game').map(p => p.slug));
  const insertAt = PAGES.findIndex(p => p.kind === 'page');
  let added = 0;
  for (const c of cards) {
    if (have.has(c.slug)) continue;
    const src = 'games/' + c.slug + '/index.html';
    if (!fs.existsSync(path.join(SRC, src))) { console.warn('  ! 首页卡片没有对应游戏页', c.slug); continue; }
    PAGES.splice(insertAt + added, 0, { src, route: 'games/' + c.slug + '/', kind: 'game', slug: c.slug, priority: '0.9', genre: DEFAULT_GENRE });
    have.add(c.slug);
    added++;
    console.log('  + 从首页卡片自动加入', c.slug);
  }
}
function syncRoutes(totalPages) {
  PAGE_ROUTES.clear();
  for (const p of PAGES) PAGE_ROUTES.add('/' + p.route);
  for (let n = 2; n <= totalPages; n++) PAGE_ROUTES.add('/page/' + n + '/');
}
function renderPager(l, t, pageNum, totalPages) {
  if (totalPages <= 1) return '<nav class="pager" id="pager" hidden></nav>';
  const prev = pageNum > 1
    ? `<a class="pager-btn" href="${urlPath(l, homeRoute(pageNum - 1))}" rel="prev">${esc(t('pager.prev'))}</a>`
    : `<span class="pager-btn is-disabled">${esc(t('pager.prev'))}</span>`;
  const next = pageNum < totalPages
    ? `<a class="pager-btn" href="${urlPath(l, homeRoute(pageNum + 1))}" rel="next">${esc(t('pager.next'))}</a>`
    : `<span class="pager-btn is-disabled">${esc(t('pager.next'))}</span>`;
  let nums = '';
  for (let n = 1; n <= totalPages; n++) {
    const href = urlPath(l, homeRoute(n));
    nums += n === pageNum
      ? `<a class="pager-num" href="${href}" aria-current="page">${n}</a>`
      : `<a class="pager-num" href="${href}">${n}</a>`;
  }
  return `<nav class="pager" id="pager" aria-label="${esc(t('pager.label'))}">${prev}<div class="pager-nums">${nums}</div>${next}</nav>`;
}
function applyHomePage(html, l, t, pageNum, totalPages) {
  html = html.replace(/<template id="games-all"><\/template>\s*/g, '');
  html = html.replace(/<nav class="pager"[^>]*>[\s\S]*?<\/nav>\s*/g, '');
  html = html.replace(/<ul id="games">([\s\S]*?)<\/ul>/, (m, inner) => {
    const cards = [];
    const re = /<li\b[^>]*>[\s\S]*?<\/li>/g;
    let lm;
    while ((lm = re.exec(inner))) cards.push(lm[0]);
    const start = (pageNum - 1) * PER_PAGE;
    // 缩略图：全部 decoding=async；本页前 2 张（首屏）改成立即加载，第 1 张高优先级。模板里同一张卡也同样处理（JS 会用模板克隆替换列表）
    const tune = (card, i) => card.replace(/<img\b([^>]*?)\sloading="lazy"([^>]*)>/, (m, a, b) => {
      const first = i >= start && i < start + 2;
      return `<img${a}${first ? (i === start ? ' fetchpriority="high"' : '') : ' loading="lazy"'} decoding="async"${b}>`;
    });
    cards.forEach((c, i) => { cards[i] = tune(c, i); });
    const slice = cards.slice(start, start + PER_PAGE);
    return `<ul id="games">\n${slice.join('\n')}\n</ul>\n<template id="games-all">\n${cards.join('\n')}\n</template>`;
  });
  const title = totalPages > 1 ? t('all.paged', { n: pageNum, pages: totalPages }) : t('all');
  html = html.replace(/<h2 class="section-title" id="listTitle"[^>]*>[^<]*<\/h2>/,
    `<h2 class="section-title" id="listTitle">${esc(title)}</h2>`);
  html = html.replace(/<p class="empty"/, renderPager(l, t, pageNum, totalPages) + '\n  <p class="empty"');
  html = html.replace(/<html\b([^>]*)>/, (m, attrs) => {
    attrs = attrs.replace(/\sdata-home-page="[^"]*"/g, '').replace(/\sdata-home-pages="[^"]*"/g, '').replace(/\sdata-per-page="[^"]*"/g, '');
    return `<html${attrs} data-home-page="${pageNum}" data-home-pages="${totalPages}" data-per-page="${PER_PAGE}">`;
  });
  return html;
}

// ---------- 小工具 ----------
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
// 从 start 位置开始找配对的 { }，返回对象字面量源码（跳过字符串）
function balanced(src, start) {
  let i = src.indexOf('{', start), depth = 0, q = null;
  const from = i;
  for (; i < src.length; i++) {
    const c = src[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === '`') q = c;
    else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return src.slice(from, i + 1);
  }
  throw new Error('unbalanced braces');
}
const evalObj = (code, scope) => new Function(...Object.keys(scope || {}), 'return (' + code + ');')(...Object.values(scope || {}));
const url = (l, route) => ORIGIN + PREFIX[l] + route;
const urlPath = (l, route) => PREFIX[l] + route;

// ---------- 字典 ----------
const siteJs = read('site.js');
const COMMON = evalObj(balanced(siteJs, siteJs.indexOf('const COMMON =')), { SITE_NAME });
function pageDict(html, kind) {
  if (kind === 'game') return evalObj(balanced(html, html.indexOf('const TX=')));
  const i = html.indexOf('Site.addDict(');
  return i < 0 ? { en: {}, zh: {}, ja: {} } : evalObj(balanced(html, i));
}
function makeT(dict, l) {
  return (k, vars) => {
    let v = (dict[l] || {})[k];
    if (v === undefined) v = COMMON[l][k];
    if (v === undefined) v = dict.en[k];
    if (v === undefined) v = COMMON.en[k];
    if (v === undefined) { console.warn('  ! 缺少翻译键', k, l); v = k; }
    return vars ? String(v).replace(/\{(\w+)\}/g, (m, x) => (vars[x] !== undefined ? vars[x] : m)) : String(v);
  };
}

// ---------- 静态资源版本号（内容哈希） ----------
const VERSIONED = ['site.js', 'config.js', 'ad.js', 'more.js', 'rank.js', 'net.js', 'rec.js', 'hintfit.js', 'style.css'];
const VER = {};
for (const f of VERSIONED) {
  if (fs.existsSync(path.join(SRC, f))) VER['/' + f] = crypto.createHash('sha1').update(read(f)).digest('hex').slice(0, 8);
}
// ad.js 会按自己的 ?v= 去加载 more.js：版本号要同时覆盖两个文件（JS/CSS 是 1 年 immutable 缓存，改了内容必须换版本号）
if (VER['/ad.js'] && fs.existsSync(path.join(SRC, 'more.js'))) VER['/ad.js'] = crypto.createHash('sha1').update(read('ad.js') + read('more.js')).digest('hex').slice(0, 8);

// ---------- 文本替换 ----------
function fillI18n(html, t, kind) {
  const T = kind === 'game' ? { text: 'data-t', html: 'data-th', title: 'data-tt' } : { text: 'data-i18n', html: 'data-i18n-html' };
  // 纯文本叶子元素
  html = html.replace(new RegExp(`(<(\\w+)\\b[^>]*\\s${T.text}="([^"]+)"[^>]*>)([^<]*)(</\\2>)`, 'g'),
    (m, open, tag, key, inner, close) => open + esc(t(key)) + close);
  // 允许 HTML 的元素（内容当前为空或简单内容）
  html = html.replace(new RegExp(`(<(\\w+)\\b[^>]*\\s${T.html}="([^"]+)"[^>]*>)([\\s\\S]*?)(</\\2>)`, 'g'),
    (m, open, tag, key, inner, close) => open + t(key) + close);
  if (T.title) html = html.replace(new RegExp(`(<\\w+\\b[^>]*\\s${T.title}="([^"]+)"[^>]*?)\\stitle="[^"]*"`, 'g'),
    (m, pre, key) => pre + ' title="' + esc(t(key)) + '"');
  // data-i18n-attr="placeholder:key;aria-label:key"
  html = html.replace(/<(\w+)\b([^>]*)\sdata-i18n-attr="([^"]+)"([^>]*)>/g, (m, tag, a, spec, b) => {
    let attrs = a + ' data-i18n-attr="' + spec + '"' + b;
    spec.split(';').forEach(pair => {
      const [attr, key] = pair.split(':').map(x => x.trim());
      if (!attr || !key) return;
      const re = new RegExp('\\s' + attr + '="[^"]*"');
      const v = ' ' + attr + '="' + esc(t(key)) + '"';
      attrs = re.test(attrs) ? attrs.replace(re, v) : attrs + v;
    });
    return '<' + tag + attrs + '>';
  });
  return html;
}
// 长文页：只保留当前语言的 <div data-lang="xx"> 块（按 div 嵌套深度切）
function keepLangBlocks(html, l) {
  let out = '', i = 0;
  const open = /<div data-lang="(en|zh|ja)"[^>]*>/g;
  let m;
  while ((m = open.exec(html))) {
    out += html.slice(i, m.index);
    let depth = 1, j = m.index + m[0].length;
    const tagRe = /<\/?div\b[^>]*>/g;
    tagRe.lastIndex = j;
    let tm;
    while ((tm = tagRe.exec(html))) { depth += tm[0][1] === '/' ? -1 : 1; if (!depth) break; }
    const end = tm.index + tm[0].length;
    if (m[1] === l) out += html.slice(m.index, end).replace(/^<div data-lang="\w+"( lang="[^"]*")?/, '<div class="lang-block"');
    i = end;
    open.lastIndex = end;
  }
  return out + html.slice(i);
}
// 首页卡片：h3 / p / alt 换成对应语言
function fillCards(html, l) {
  if (l === 'en') return html;
  return html.replace(/<li\b([^>]*)>([\s\S]*?)<\/li>/g, (m, attrs, body) => {
    const tt = (attrs.match(new RegExp(`data-title-${l}="([^"]*)"`)) || [])[1];
    const dd = (attrs.match(new RegExp(`data-desc-${l}="([^"]*)"`)) || [])[1];
    if (!tt) return m;
    body = body.replace(/(<h3>)[^<]*(<\/h3>)/, `$1${tt}$2`).replace(/(<p>)[^<]*(<\/p>)/, dd ? `$1${dd}$2` : '$&').replace(/(class="thumb"><img [^>]*alt=")[^"]*"/, `$1${tt}"`);
    return '<li' + attrs + '>' + body + '</li>';
  });
}
// href/src：相对地址 → 根相对；站内页面加语言前缀；共享 JS/CSS 以及首页 thumb.webp 加 ?v=（图片是 7 天缓存，换图必须换 URL）
function rewriteLinks(html, page, l, srcPath) {
  const base = ORIGIN + '/' + srcPath.replace(/index\.html$/, '').replace(/[^/]+\.html$/, '');
  return html.replace(/(\s(?:href|src))="([^"]*)"/g, (m, attr, v) => {
    if (!v || /^(https?:|\/\/|#|data:|mailto:|javascript:)/.test(v)) return m;
    const u = new URL(v, base);
    let p = u.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
    if (PAGE_ROUTES.has(p)) p = PREFIX[l] + p.slice(1);
    else if (!u.search && (/\.(js|css)$/.test(p) || /\/thumb\.webp$/.test(p))) {
      if (!VER[p] && fs.existsSync(path.join(SRC, p))) VER[p] = crypto.createHash('sha1').update(read(p.slice(1))).digest('hex').slice(0, 8);
      if (VER[p]) u.search = '?v=' + VER[p];
    }
    return `${attr}="${p}${u.search}${u.hash}"`;
  });
}

// ---------- <head> ----------
function stripSeo(head) {
  return head
    .replace(/\s*<title>[\s\S]*?<\/title>/g, '')
    .replace(/\s*<meta\s+name="(description|twitter:[^"]+|robots)"[^>]*>/g, '')
    .replace(/\s*<meta\s+property="og:[^"]+"[^>]*>/g, '')
    .replace(/\s*<link\s+rel="(canonical|icon|apple-touch-icon|alternate|manifest)"[^>]*>/g, '')
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '')
    .replace(/\s*<!--[^>]*?(SEO|分享标签)[\s\S]*?-->/g, '');
}
function ogImage(page, l) {
  return page.kind === 'game' ? `${ORIGIN}/games/${page.slug}/og-${l}.jpg` : `${ORIGIN}/og/site-${l}.jpg`;
}
function seoHead(page, l, t) {
  let title = t('title');
  if (page.kind === 'home' && page.pageNum > 1) title = t('title.paged', { title, n: page.pageNum });
  const desc = t('meta.desc');
  const canon = url(l, page.route);
  const img = ogImage(page, l);
  const alts = LANGS.map(x => `<link rel="alternate" hreflang="${HREFLANG[x]}" href="${url(x, page.route)}">`).join('\n')
    + `\n<link rel="alternate" hreflang="x-default" href="${url('en', page.route)}">`;
  const website = {
    '@type': 'WebSite', '@id': url(l, '') + '#website', name: SITE_NAME[l],
    alternateName: LANGS.filter(x => x !== l).map(x => SITE_NAME[x]),
    url: url(l, ''), inLanguage: HREFLANG[l],
  };
  const graph = [website];
  if (page.kind !== 'home' || (page.pageNum && page.pageNum > 1)) {
    const items = [{ name: HOME_CRUMB[l], item: url(l, '') }];
    if (page.kind === 'game') items.push({ name: GAMES_CRUMB[l], item: url(l, '') + '#games' });
    items.push({ name: page.kind === 'game' ? t('name') : (page.kind === 'home' ? t('pager.n', { n: page.pageNum }) : stripTags(title.split(' · ')[0])), item: canon });
    graph.push({ '@type': 'BreadcrumbList', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: x.item })) });
  }
  if (page.kind === 'game') {
    graph.push({
      '@type': 'VideoGame', name: t('name'), alternateName: LANGS.filter(x => x !== l).map(x => page.names[x]),
      description: desc, url: canon, image: img, inLanguage: HREFLANG[l],
      genre: page.genre[l], gamePlatform: ['Web browser', 'iOS', 'Android', 'Windows', 'macOS'],
      applicationCategory: 'Game', operatingSystem: 'Any', playMode: 'SinglePlayer', isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      publisher: { '@type': 'Organization', name: 'Turn Off Brain', url: ORIGIN + '/' },
      isPartOf: { '@id': url(l, '') + '#website' },
    });
  }
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1).replace(/</g, '\\u003c');
  const ogType = page.kind === 'game' ? 'game' : 'website';
  return `
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
${alts}${page.kind === 'home' && page.totalPages > 1 && page.pageNum > 1 ? `\n<link rel="prev" href="${url(l, homeRoute(page.pageNum - 1))}">` : ''}${page.kind === 'home' && page.totalPages > 1 && page.pageNum < page.totalPages ? `\n<link rel="next" href="${url(l, homeRoute(page.pageNum + 1))}">` : ''}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="${ogType === 'game' ? 'website' : 'website'}">
<meta property="og:site_name" content="${esc(SITE_NAME[l])}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(page.kind === 'game' ? t('name') : SITE_NAME[l])}">
<meta property="og:locale" content="${OG_LOCALE[l]}">
${LANGS.filter(x => x !== l).map(x => `<meta property="og:locale:alternate" content="${OG_LOCALE[x]}">`).join('\n')}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<script type="application/ld+json">${ld}</script>`;
}

// ---------- 生成 ----------
function build() {
  const homeSrc = read('index.html');
  const cards = parseGameCards(homeSrc);
  discoverGamesFromHome(cards);
  const totalPages = Math.max(1, Math.ceil(cards.length / PER_PAGE));
  syncRoutes(totalPages);

  const written = [];
  const gameNames = {};
  const jobs = [];
  for (const page of PAGES) {
    if (page.kind === 'home') {
      page.pageNum = 1;
      page.totalPages = totalPages;
      jobs.push(page);
      for (let n = 2; n <= totalPages; n++) {
        jobs.push({ ...page, route: homeRoute(n), src: 'page/' + n + '/index.html', pageNum: n, totalPages, priority: '0.6' });
      }
    } else {
      jobs.push(page);
    }
  }
  for (const page of jobs) {
    // 首页分页的源始终是根目录 index.html（用来解析相对链接）
    const srcFile = page.kind === 'home' ? 'index.html' : page.src;
    const src = page.kind === 'home' ? homeSrc : read(srcFile);
    const dict = pageDict(src, page.kind === 'home' ? 'home' : page.kind);
    if (page.kind === 'game') { page.names = {}; LANGS.forEach(l => { page.names[l] = makeT(dict, l)('name'); }); gameNames[page.route] = page.names; }
    for (const l of LANGS) {
      const t = makeT(dict, l);
      let html = src;
      // head
      const hs = html.indexOf('<head>') + 6, he = html.indexOf('</head>');
      let head = stripSeo(html.slice(hs, he));
      head = head.replace(/(<meta name="viewport"[^>]*>)/, `$1${seoHead(page, l, t)}`);
      html = html.slice(0, hs) + head + html.slice(he);
      html = html.replace(/<html lang="[^"]*"[^>]*>/, `<html lang="${HREFLANG[l]}" data-lang-page="${l}" data-ui-lang="${l}">`);
      // body（去掉 HTML 注释：注释里写给开发者的说明不发布）
      html = html.replace(/<!--[\s\S]*?-->\n?/g, '');
      html = keepLangBlocks(html, l);
      html = fillI18n(html, t, page.kind === 'home' ? 'home' : page.kind);
      if (page.kind === 'home') {
        html = fillCards(html, l);
        html = applyHomePage(html, l, t, page.pageNum, page.totalPages);
      }
      if (page.kind === 'game') {
        html = html.replace(/(['"])assets\//g, `$1/games/${page.slug}/assets/`);
        if (html.includes('<div id="lvl">')) html = html.replace(/(<div id="lvl">)[^<]*(<\/div>)/, `$1${esc(t('lvl', { n: 1, name: t(page.lvlName || 'nose.round') }))}$2`)
          .replace(/(<div id="score">)[^<]*(<\/div>)/, `$1${esc(t('score', { s: 0 }))}$2`);
        html = html.replace(/(<span id="langLbl">)[^<]*(<\/span>)/, `$1${{ en: 'English', zh: '中文', ja: '日本語' }[l]}$2`);
        html = html.replace(/(<option value="(\w+)")( selected)?>/g, (m, a, v) => a + (v === l ? ' selected' : '') + '>');
      }
      html = html.replace(/(<a class="logo"[^>]*><img src=")([^"]*)icon\.png\?v=2(" alt="" width="34" height="34")/, '$1$2logo-68.webp$3');
      html = rewriteLinks(html, page, l, srcFile);
      const out = path.join(DIST, PREFIX[l].slice(1), page.src);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      fs.writeFileSync(out, html);
      written.push(path.relative(DIST, out));
    }
  }
  // 原样复制的页面（如 games/*/play/index.html）里没带 ?v= 的本地 JS/CSS：补内容哈希，这样 JS/CSS 才能放心长期缓存
  (function versionRaw(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) { versionRaw(f); continue; }
      if (!e.name.endsWith('.html')) continue;
      const h = fs.readFileSync(f, 'utf8');
      const h2 = h.replace(/(\s(?:href|src))="([^":?#]+\.(?:js|css))"/g, (m, a, v) => {
        const abs = v.startsWith('/') ? path.join(DIST, v) : path.resolve(dir, v);
        if (!abs.startsWith(DIST) || !fs.existsSync(abs)) return m;
        const key = '/' + path.relative(DIST, abs).split(path.sep).join('/');
        const ver = VER[key] || crypto.createHash('sha1').update(fs.readFileSync(abs)).digest('hex').slice(0, 8);
        return `${a}="${v}?v=${ver}"`;
      });
      if (h2 !== h) fs.writeFileSync(f, h2);
    }
  })(DIST);
  // 404：只做 ?v= 版本号
  let nf = read('404.html');
  nf = nf.replace(/(\s(?:href|src))="(\/[^"?#]+)"/g, (m, a, p) => (VER[p] ? `${a}="${p}?v=${VER[p]}"` : m))
    .replace('<link rel="icon" href="/icon.png?v=2" type="image/png">', '<link rel="icon" href="/favicon.ico" sizes="any">');
  fs.writeFileSync(path.join(DIST, '404.html'), nf);
  // 全站游戏清单（首页搜索 / more.js「下一个游戏」用；不进 sitemap）
  const catalog = cards.map(c => ({ path: c.path, date: c.date, tags: c.tags, title: c.title, desc: c.desc, thumb: c.thumb }));
  fs.writeFileSync(path.join(DIST, 'games.json'), JSON.stringify(catalog, null, 2) + '\n');
  // sitemap
  const today = new Date().toISOString().slice(0, 10);
  const lastmod = f => { try { return require('child_process').execSync(`git log -1 --format=%cs -- "${f}"`, { cwd: SRC }).toString().trim() || today; } catch (e) { return today; } };
  const sitemapPages = PAGES.slice();
  for (let n = 2; n <= totalPages; n++) sitemapPages.push({ src: 'index.html', route: homeRoute(n), kind: 'home', priority: '0.6' });
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  for (const page of sitemapPages) {
    const lm = page.kind === 'home' || page.kind === 'game' ? today : lastmod(page.src);
    for (const l of LANGS) {
      xml += `  <url>\n    <loc>${url(l, page.route)}</loc>\n    <lastmod>${lm}</lastmod>\n    <priority>${page.priority}</priority>\n`;
      for (const x of LANGS) xml += `    <xhtml:link rel="alternate" hreflang="${HREFLANG[x]}" href="${url(x, page.route)}"/>\n`;
      xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('en', page.route)}"/>\n  </url>\n`;
    }
  }
  xml += '</urlset>\n';
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), xml);
  // 所有可收录 URL（IndexNow 提交用）
  const urls = sitemapPages.flatMap(p => LANGS.map(l => url(l, p.route)));
  fs.writeFileSync(path.join(SRC, 'scripts', '.urls.txt'), urls.join('\n') + '\n');
  console.log(`gen-pages: ${written.length} 个页面，${cards.length} 个游戏，首页 ${totalPages} 页，${urls.length} 个 URL 写入 sitemap.xml`);
}
build();
