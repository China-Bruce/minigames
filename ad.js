/*
 * ad.js —— 结算画面广告 + 自动引入 more.js（照参考站的做法）。
 * 各游戏在 </body> 前引入：
 *   <script src="../../ad.js" data-result="#result" data-inline="#adSlot"></script>
 * 没有固定结果节点时，省略 data-result，改由游戏调用 resultAd(true / false)。
 *
 * 规则（AdSense 政策要求，不要改）：
 *  - 每次访问只填充一次广告（filled 标记），再玩一次不会重新请求；
 *  - 第一次出结果才加载 adsbygoogle.js，不拖慢对局；
 *  - 窗高不足 600px 不出；
 *  - 广告与任何可点按钮至少相距 150px，距离不够就不出，绝不盖住按钮。
 * 发布商编号 / 广告单元 ID 在 config.js 里填；任一留空则完全不出广告（more.js 照常加载）。
 */
(() => {
  const C = window.SITE_CONFIG || {};
  const CLIENT = /^ca-pub-\d{10,20}$/.test(C.adsenseClient || '') ? C.adsenseClient : '';
  const SLOT = /^\d{10}$/.test(C.adsenseSlot || '') ? C.adsenseSlot : '';
  const me = document.currentScript;

  if (me) {
    const more = document.createElement('script');
    more.src = new URL('more.js', me.src).href;
    if (me.dataset.result) more.dataset.result = me.dataset.result;
    document.head.append(more);
  }
  if (!CLIENT || !SLOT) { window.resultAd = () => {}; return; }
  document.documentElement.classList.add('ads-on'); // 游戏页可据此为 #adSlot 预留高度

  const selector = me && me.dataset.result;
  const inlineSel = me && me.dataset.inline;
  const slotEl = () => inlineSel && document.querySelector(inlineSel);
  const MIN_H = 600;
  const GAP = 150;
  const MIN_SCALE = 0.55;
  const SKIP = new Set(['SCRIPT', 'STYLE', 'LINK', 'NOSCRIPT', 'TEMPLATE', 'HEADER']);

  const style = document.createElement('style');
  style.textContent = [
    '#result-ad { position: fixed; left: 50%; transform: translateX(-50%);',
    '  z-index: 2147483000; width: min(calc(100vw - 24px), 352px);',
    '  box-sizing: border-box; padding: 4px 8px 8px; background: #fff;',
    '  border-radius: 14px; box-shadow: 0 2px 10px rgba(0,0,0,.15); display: none; }',
    '#result-ad.on { display: block; }',
    '#result-ad .label { font: 11px/1.4 system-ui, sans-serif; color: #889; margin: 0 0 3px; text-align: left; }',
    '#result-ad ins { display: block; width: 100%; }',
    '#result-ad:has(ins[data-ad-status="unfilled"]) { display: none !important; }',
    '#result-ad.inline { position: static; transform: none; margin: 0 auto;',
    '  width: min(100%, 352px); z-index: auto; }',
  ].join('\n');
  document.head.append(style);

  let box = null, filled = false, on = false, shown = false, blocked = false, scale = 1;
  const shrunk = new Map();

  function build() {
    box = document.createElement('div');
    box.id = 'result-ad';
    box.innerHTML = '<p class="label"></p>';
    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.height = (innerHeight >= 800 ? 100 : 50) + 'px';
    ins.dataset.adClient = CLIENT;
    ins.dataset.adSlot = SLOT;
    box.append(ins);
    const slot = slotEl();
    if (slot) { box.classList.add('inline'); slot.append(box); }
    else document.body.append(box);
  }

  function label() {
    const back = document.querySelector('header a');
    const t = (back ? back.textContent : '') + document.title;
    if (/[\u3040-\u30ff]/.test(t)) return '広告';
    if (/[\uac00-\ud7af]/.test(t)) return '광고';
    if (/[\u0e00-\u0e7f]/.test(t)) return 'โฆษณา';
    if (/[\u4e00-\u9fff]/.test(t)) return '广告';
    return 'Advertisement';
  }

  function fill() {
    filled = true;
    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT;
    document.head.append(s);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }

  function layers(root, out) {
    root = root || document.body;
    out = out || [];
    for (const el of root.children) {
      if (el === box || SKIP.has(el.tagName)) continue;
      if (getComputedStyle(el).display === 'contents') layers(el, out);
      else out.push(el);
    }
    return out;
  }

  function shrink() {
    const cx = innerWidth / 2, cy = innerHeight;
    for (const el of layers()) {
      if (shrunk.has(el)) continue;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const tf = getComputedStyle(el).transform;
      const m = new DOMMatrix(tf === 'none' ? undefined : tf);
      const ox = r.left + r.width / 2 - m.e, oy = r.top + r.height / 2 - m.f;
      shrunk.set(el, [el.style.scale, el.style.translate]);
      el.style.translate = (1 - scale) * (cx - ox) + 'px ' + (1 - scale) * (cy - oy) + 'px';
      el.style.scale = scale;
    }
  }

  function buttons() {
    return [...document.querySelectorAll('button, a[href], input, select, [role=button]')].filter(el => {
      if (el.closest('header') || (box && box.contains(el))) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0 &&
        (el.checkVisibility ? el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) : true);
    });
  }

  function scaleForButtons(adBottom) {
    let s = 1;
    for (const el of buttons()) {
      const top = el.getBoundingClientRect().top;
      s = Math.min(s, (innerHeight - adBottom - GAP - 4) / (innerHeight - top));
    }
    return s;
  }

  function tooClose() {
    const adBottom = box.getBoundingClientRect().bottom;
    return buttons().some(el => el.getBoundingClientRect().top < adBottom + GAP);
  }

  function hideAd() {
    if (shown && on) blocked = true;
    shown = false;
    if (box) box.classList.remove('on');
    unshrink();
  }

  function unshrink() {
    for (const [el, pair] of shrunk) { el.style.scale = pair[0]; el.style.translate = pair[1]; }
    shrunk.clear();
  }

  window.resultAd = function (show) {
    if (show === on) return;
    on = show;
    if (!show) { hideAd(); blocked = false; return; }
    tryShow();
  };

  function tryShow() {
    if (innerHeight < MIN_H || blocked) return;
    if (!box) build();
    box.querySelector('.label').textContent = label();
    if (box.classList.contains('inline')) {
      box.classList.add('on');
      if (tooClose()) { box.classList.remove('on'); blocked = true; return; }
      if (!filled) fill();
      shown = true;
      return;
    }
    const header = document.querySelector('header');
    box.style.top = (header ? Math.max(6, header.getBoundingClientRect().bottom + 6) : 6) + 'px';
    box.classList.add('on');
    const adBottom = box.getBoundingClientRect().bottom;
    scale = Math.min(1, (innerHeight - adBottom - 8) / innerHeight, scaleForButtons(adBottom));
    if (scale < MIN_SCALE) { box.classList.remove('on'); return; }
    if (!filled) fill();
    shown = true;
    shrunk.clear();
    shrink();
  }

  const visible = el => el && (el.checkVisibility
    ? el.checkVisibility({ opacityProperty: true, visibilityProperty: true })
    : el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');

  setInterval(() => {
    if (selector) resultAd(!!visible(document.querySelector(selector)));
    if (shown) { if (!box.classList.contains('inline')) shrink(); if (tooClose()) hideAd(); }
    else if (on) tryShow();
  }, 400);
})();
