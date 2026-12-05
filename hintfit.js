/* hintfit.js — 保证「提示气泡」(#hint / #toast) 永远不被底部按钮盖住。
 * 提示气泡在 CSS 里有默认的 bottom；这里每次显示/换行/切语言/改窗口大小时量一下舞台里的按钮，
 * 如果和气泡有重叠（或按钮就在气泡下方），就把气泡往上抬到最上面一排按钮的上方 8px。
 * 不碰任何按钮的位置/层级；没有重叠时什么都不做（保持游戏自己的默认位置）。
 */
(function () {
  'use strict';
  var SEL = 'button,a[href],select,input,label.langbtn,#fillWrap';
  var SKIP = '#tips,#result,#recOv,#guide,#top,#chrome,#sideL,#sideR,.ov,.sr';
  var GAP = 8;
  function shown(el, stop) {
    for (var e = el; e && e !== stop; e = e.parentElement) {
      var cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
    }
    return true;
  }
  function fit(el, st) {
    el.style.bottom = '';
    var sr = st.getBoundingClientRect();
    var ctrls = [];
    var all = st.querySelectorAll(SEL);
    for (var i = 0; i < all.length; i++) {
      var c = all[i];
      if (el.contains(c) || c.closest(SKIP)) continue;
      var r = c.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (r.top < sr.top + sr.height * 0.4) continue;      // 只管下半屏的按钮
      if (!shown(c, st)) continue;
      ctrls.push(r);
    }
    if (!ctrls.length) return;
    for (var n = 0; n < 6; n++) {
      var er = el.getBoundingClientRect();
      if (er.width < 2) return;
      var need = 0;
      for (var j = 0; j < ctrls.length; j++) {
        var q = ctrls[j];
        if (q.right <= er.left + 1 || q.left >= er.right - 1) continue;   // 左右不相交
        if (q.bottom <= er.top + GAP - 1) continue;                      // 按钮已经在气泡上方且留有间隙
        if (q.top >= er.bottom + GAP) continue;                          // 按钮在气泡下方且留有间隙
        var d = sr.bottom - q.top + GAP;                                   // 气泡底边需要离舞台底边这么远
        // 气泡与按钮重叠，或距离不足：抬到该按钮上方
        if (q.top < er.bottom + GAP) need = Math.max(need, d);
      }
      if (!need) return;
      var cur = sr.bottom - er.bottom;
      if (need <= cur + 0.5) return;
      el.style.bottom = Math.ceil(need) + 'px';
    }
  }
  function init() {
    var st = document.getElementById('stage');
    var els = [document.getElementById('hint'), document.getElementById('toast')].filter(Boolean);
    if (!st || !els.length) return;
    var busy = false;
    function run() {
      if (busy) return; busy = true;
      try { els.forEach(function (el) { fit(el, st); }); } catch (e) {}
      busy = false;
    }
    var mo = new MutationObserver(function () { requestAnimationFrame(run); });
    els.forEach(function (el) { mo.observe(el, { attributes: true, attributeFilter: ['class'], childList: true, characterData: true, subtree: true }); });
    window.addEventListener('resize', run);
    window.addEventListener('orientationchange', run);
    if (window.PK_I18N && PK_I18N.onChange) PK_I18N.onChange(function () { setTimeout(run, 30); });
    setInterval(run, 600);   // 兜底：按钮换行/显隐（如语言切换、结算）
    run();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
