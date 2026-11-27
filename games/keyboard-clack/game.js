/* 敲键盘 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
(() => {
'use strict';
const tr = window.PK_I18N.t;
const $ = id => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d');
let CW = 0, CH = 0, DPR = 1;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const hyp = Math.hypot, PI = Math.PI;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
let dirty = true;

/* ---------- 音频（Web Audio 合成） ---------- */
let AC = null, master = null, noiseBuf = null, sndOn = true, vibOn = true;
try { sndOn = localStorage.getItem('kb_snd') !== '0'; vibOn = localStorage.getItem('kb_vib') !== '0'; } catch (e) {}
function initAudio() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      master = AC.createGain(); master.gain.value = sndOn ? .85 : 0;
      const comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6;
      master.connect(comp); comp.connect(AC.destination);
      noiseBuf = AC.createBuffer(1, AC.sampleRate * 1, AC.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      if (typeof onAudio === 'function') onAudio();
    } catch (e) { AC = null; }
  }
  if (AC && AC.state === 'suspended') AC.resume().catch(() => {});
}
function tone(type, f0, f1, dur, vol, delay, dest) {
  if (!AC) return; const t = AC.currentTime + (delay || 0);
  const o = AC.createOscillator(), g = AC.createGain(); o.type = type;
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest || master); o.start(t); o.stop(t + dur + .02);
}
function noise(dur, vol, type, f0, f1, q, delay) {
  if (!AC) return; const t = AC.currentTime + (delay || 0);
  const s = AC.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = rand(.8, 1.25);
  const f = AC.createBiquadFilter(); f.type = type || 'bandpass'; f.Q.value = q || 1;
  f.frequency.setValueAtTime(f0 || 2000, t); if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = AC.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * .5); s.stop(t + dur + .02);
}
function vib(ms) { if (vibOn && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
function syncBtns() { $('btnSnd').classList.toggle('off', !sndOn); $('btnSnd').textContent = sndOn ? '🔊' : '🔇'; $('btnVib').classList.toggle('off', !vibOn); }
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('kb_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('kb_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
syncBtns();

/* ---------- 小提示 / 吐司 ---------- */
let toastTimer = 0, hintTimer = 0;
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
}
function hint(key, ms) {
  const h = $('hint'); clearTimeout(hintTimer);
  if (!key) { h.classList.remove('show'); h.dataset.k = ''; return; }
  h.dataset.k = key; h.textContent = tr(key); h.classList.add('show');
  if (ms) hintTimer = setTimeout(() => { h.classList.remove('show'); h.dataset.k = ''; }, ms);
}

/* ---------- 画布尺寸 ---------- */
function resize() {
  const r = cv.getBoundingClientRect(); if (r.width < 10 || r.height < 10) return;
  DPR = Math.min(2.5, window.devicePixelRatio || 1); CW = r.width; CH = r.height;
  cv.width = Math.round(CW * DPR); cv.height = Math.round(CH * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  onResize(); dirty = true;
}
addEventListener('resize', resize);
if (window.ResizeObserver) new ResizeObserver(resize).observe($('stage'));

/* ---------- 指针 ---------- */
function ptr(e) { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

window.__game = { audio: () => (AC ? AC.state : 'none'), get rec() { return rec; } };

/* ---------- 公共小工具（20 个新游戏共用） ---------- */
const rr = (c, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
const cs = (c, a) => a == null ? `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})` : `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const shade = (c, k) => k >= 0 ? mixc(c, [255, 255, 255], k) : mixc(c, [0, 0, 0], -k);
const hexc = h => { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
let SEED = 1;
const hash2 = (x, y) => { let h = (x * 374761393 + y * 668265263 + SEED * 1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
function vnoise(x, y) { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return lerp(lerp(hash2(ix, iy), hash2(ix + 1, iy), u), lerp(hash2(ix, iy + 1), hash2(ix + 1, iy + 1), u), v); }
const fbm = (x, y) => vnoise(x, y) * .55 + vnoise(x * 2.1, y * 2.1) * .3 + vnoise(x * 4.3, y * 4.3) * .15;
const easeOut = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3), easeIO = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const elastic = t => t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.exp(-6 * t) * Math.cos(t * 14);

/* 通用回合：names = n1..n3；round 计数；done → 吐司 + 铃声 + 下一轮 */
const NNAMES = 3; let round = 1, count = 0, doneAt = -1, clock = 0;
const nameOf = r => tr('n' + (((r - 1) % NNAMES) + 1));
function setLvl() { $('lvl').textContent = tr('lvl', { n: round, name: nameOf(round) }); }
function setScore() { $('score').innerHTML = tr('score', { s: '<b>' + count + '</b>' }); }
function bump(n) { count += n == null ? 1 : n; setScore(); }
function chime(base) { base = base || 784; [1, 1.26, 1.5, 2].forEach((m, i) => tone('sine', base * m, base * m * 1.002, .5, .11, .08 + i * .09)); vib([15, 30, 15]); }
function finishRound(next) { if (doneAt >= 0) return; doneAt = clock; toast(tr('done')); chime(); setTimeout(() => { if (doneAt < 0) return; doneAt = -1; round++; setLvl(); setScore(); next(); dirty = true; }, 1500); }

/* 粒子 */
let PT = [];
function emit(n, x, y, o) {
  o = o || {};
  for (let i = 0; i < n; i++) {
    const a = (o.ang == null ? rand(0, PI * 2) : o.ang) + rand(-1, 1) * (o.spread == null ? PI : o.spread), v = (o.v || 100) * rand(.4, 1.1);
    PT.push({ x: x + rand(-1, 1) * (o.jit || 0), y: y + rand(-1, 1) * (o.jit || 0), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g == null ? 500 : o.g, drag: o.drag == null ? .5 : o.drag, life: (o.life || .8) * rand(.7, 1.2), t: 0, r: (o.r || 3) * rand(.6, 1.2), col: o.cols ? o.cols[(Math.random() * o.cols.length) | 0] : (o.col || [255, 255, 255]), shape: o.shape || 'c', rot: rand(0, PI * 2), vr: rand(-8, 8), grow: o.grow || 0 });
  }
  if (PT.length > 900) PT.splice(0, PT.length - 900);
}
function updPT(dt) { for (const p of PT) { p.t += dt; p.vy += p.g * dt; const k = Math.max(0, 1 - p.drag * dt); p.vx *= k; p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; } PT = PT.filter(p => p.t < p.life); }
function drawPT(c) {
  c = c || ctx;
  for (const p of PT) {
    const k = p.t / p.life, a = 1 - k * k, r = p.r * (1 + p.grow * k); c.globalAlpha = clamp(a, 0, 1); c.fillStyle = cs(p.col);
    if (p.shape === 'c') { c.beginPath(); c.arc(p.x, p.y, r, 0, PI * 2); c.fill(); }
    else { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); if (p.shape === 'r') c.fillRect(-r, -r * .45, r * 2, r * .9); else { c.beginPath(); c.moveTo(0, -r); c.lineTo(r * .8, r * .6); c.lineTo(-r * .8, r * .6); c.closePath(); c.fill(); } c.restore(); }
  }
  c.globalAlpha = 1;
}

/* 指针：统一 down/move/up；inp.x/y 为画布 CSS 坐标；speed 为平滑后的速度 px/s */
const inp = { x: 0, y: 0, px: 0, py: 0, down: false, speed: 0, vx: 0, vy: 0, id: null, moved: 0 };
function bindInput(h) {
  const el = $('c');
  const upd = e => { const p = ptr(e); inp.px = inp.x; inp.py = inp.y; inp.x = p.x; inp.y = p.y; };
  el.addEventListener('pointerdown', e => { e.preventDefault(); initAudio(); upd(e); inp.px = inp.x; inp.py = inp.y; inp.down = true; inp.id = e.pointerId; inp.moved = 0; try { el.setPointerCapture(e.pointerId); } catch (er) {} hint(''); dirty = true; if (h.down) h.down(inp, e); });
  el.addEventListener('pointermove', e => { upd(e); const d = hyp(inp.x - inp.px, inp.y - inp.py); inp.moved += d; inp.vx = lerp(inp.vx, (inp.x - inp.px) * 60, .35); inp.vy = lerp(inp.vy, (inp.y - inp.py) * 60, .35); inp.speed = hyp(inp.vx, inp.vy); dirty = true; if (h.move && (inp.down || h.hover)) h.move(inp, e); });
  const up = e => { if (!inp.down) return; upd(e); inp.down = false; inp.speed = 0; if (h.up) h.up(inp, e); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

/* 常用声音 */
function thump(f, vol, dur) { f = f || 110; tone('sine', f * 1.8, f, dur || .16, vol || .35); noise((dur || .16) * .6, (vol || .35) * .35, 'lowpass', f * 6, f, .7); }
function tick(vol, f) { noise(.03, vol || .2, 'highpass', f || 3500, f ? f * .6 : 2500, 1); }
function click(vol, f) { tone('square', f || 1900, (f || 1900) * .5, .03, (vol || .1) * .5); noise(.03, vol || .15, 'bandpass', (f || 1900) * 1.4, f || 1900, 3); }
function squish(vol, f) { noise(.16, vol || .22, 'bandpass', (f || 500) * rand(.8, 1.3), (f || 500) * .35, 2.5); tone('sine', (f || 500) * .6, (f || 500) * .3, .14, (vol || .22) * .4); }
function swish(dur, vol, f) { noise(dur || .2, vol || .15, 'bandpass', (f || 1500) * .6, f || 1500, .8); }
function setCount(n) { count = n; setScore(); }
function newGameState() { round = 1; count = 0; doneAt = -1; PT = []; setLvl(); setScore(); }
const G = { ready: true, get count() { return count; }, get round() { return round; }, finish() {} };
window.__game.G = G;

/* 敲键盘：机械键盘，点按/滑过按键发出清脆的“哒哒”，也支持真实键盘 */
const ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const THEMES = [{ cap: [236, 232, 222], leg: [60, 64, 74], plate: [52, 56, 66], glow: 200 }, { cap: [92, 98, 112], leg: [235, 235, 240], plate: [30, 32, 40], glow: 290 }, { cap: [250, 214, 224], leg: [120, 80, 100], plate: [120, 100, 130], glow: 330 }];
let keys = [], KB = { x: 0, y: 0, w: 0, h: 0 }, text = '', glowK = 0, theme = THEMES[0], sw = 0, lastKey = null;
function layout() {
  const u = Math.min((CW - 22) / 10.2, 54), g = u * .1, h = u * 1.08; keys = [];
  const top = CH * .53, left = (CW - u * 10.2) / 2 + u * .1;
  const add = (label, x, y, w) => keys.push({ label, x, y, w, h, press: 0 });
  ROWS.forEach((r, ri) => { const off = ri === 1 ? u * .5 : ri === 2 ? u * .95 : 0; for (let i = 0; i < r.length; i++) add(r[i], left + off + i * u, top + ri * (h + g), u - g); });
  add('⌫', left + u * .95 + 7 * u, top + 2 * (h + g), u * 1.45 - g);
  add(' ', left + u * 1.4, top + 3 * (h + g), u * 5.6 - g); add('⏎', left + u * 7.1, top + 3 * (h + g), u * 2.0 - g);
  KB = { x: left - 10, y: top - 12, w: u * 10 + 18, h: 4 * (h + g) + 14 };
}
function onResize() { layout(); }
function keySound(k) {
  const big = k.label === ' ' || k.label === '⏎', m = big ? .65 : rand(.92, 1.1), v = big ? .3 : .22;
  if (sw === 0) { click(v * .9, 2300 * m); thump(rand(150, 190) * m, v * .8, .07); tone('sine', 5200 * m, 3000, .02, v * .12); }
  else if (sw === 1) { noise(.05, v * .7, 'bandpass', 2200 * m, 1200, 1.5); thump(rand(130, 160) * m, v * 1.2, .1); }
  else { thump(rand(110, 140) * m, v * 1.5, .13); noise(.06, v * .35, 'lowpass', 900, 400, .7); tick(v * .15, 2200); }
}
function press(k, fromKb) {
  if (!k) return; k.press = 1; keySound(k); glowK = 1; vib(5); bump();
  if (k.label === '⌫') text = text.slice(0, -1); else if (k.label === '⏎') text += '\n'; else text += k.label.toLowerCase();
  if (text.length > 90) text = text.slice(-60);
  emit(2, k.x + k.w / 2, k.y, { v: 90, ang: -PI / 2, spread: .8, g: 400, r: 1.6, col: [255, 255, 255], life: .4 });
  if (count % 40 === 0 && count > 0) G.finish();
}
const keyAt = (x, y) => keys.find(k => x >= k.x && x <= k.x + k.w + 4 && y >= k.y && y <= k.y + k.h + 4);
bindInput({ hover: false,
  down(i) { lastKey = keyAt(i.x, i.y); if (lastKey) press(lastKey); },
  move(i) { const k = keyAt(i.x, i.y); if (k && k !== lastKey) { lastKey = k; press(k); } },
  up() { lastKey = null; } });
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  let l = null; if (e.key === 'Backspace') l = '⌫'; else if (e.key === 'Enter') l = '⏎'; else if (e.key === ' ') l = ' '; else if (/^[a-zA-Z]$/.test(e.key)) l = e.key.toUpperCase();
  if (l) { e.preventDefault(); initAudio(); hint(''); press(keys.find(k => k.label === l)); }
});
G.finish = () => finishRound(() => { sw = (round - 1) % 3; theme = THEMES[sw]; });
function update(dt) { clock += dt; for (const k of keys) k.press = Math.max(0, k.press - dt * 7); glowK = Math.max(0, glowK - dt * 2.4); updPT(dt); return true; }
function render() {
  const g = ctx.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#2a2f3d'); g.addColorStop(1, '#14161e'); ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH);
  // 屏幕
  const sx = 14, sy = 100, sw2 = CW - 28, hh = Math.max(90, KB.y - 50 - sy);
  ctx.fillStyle = '#0b0e14'; rr(ctx, sx, sy, sw2, hh, 14); ctx.fill(); ctx.strokeStyle = '#3a4152'; ctx.lineWidth = 3; ctx.stroke();
  ctx.save(); rr(ctx, sx, sy, sw2, hh, 14); ctx.clip();
  ctx.font = '700 17px ui-monospace,Menlo,Consolas,monospace'; ctx.fillStyle = cs(shade([120, 255, 170], 0)); ctx.textBaseline = 'top';
  const cols = Math.max(8, Math.floor((sw2 - 24) / 10.2)), lines = []; let cur = '';
  for (const ch of (text + (Math.floor(clock * 2) % 2 ? '█' : ' '))) { if (ch === '\n' || cur.length >= cols) { lines.push(cur); cur = ch === '\n' ? '' : ch; } else cur += ch; } lines.push(cur);
  const show = lines.slice(-Math.floor((hh - 20) / 24)); show.forEach((l, i) => ctx.fillText(l, sx + 14, sy + 12 + i * 24));
  ctx.fillStyle = 'rgba(255,255,255,.04)'; for (let y = sy; y < sy + hh; y += 3) ctx.fillRect(sx, y, sw2, 1); ctx.restore();
  // 键盘底板 + RGB 灯
  const gl = ctx.createRadialGradient(CW / 2, KB.y + KB.h, 10, CW / 2, KB.y + KB.h, CW * .7); const hue = (clock * 40 + theme.glow) % 360;
  gl.addColorStop(0, `hsla(${hue},90%,60%,${.28 + glowK * .3})`); gl.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gl; ctx.fillRect(0, KB.y - 40, CW, KB.h + 120);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 20; ctx.shadowOffsetY = 10; rr(ctx, KB.x, KB.y, KB.w, KB.h, 18); ctx.fillStyle = cs(theme.plate); ctx.fill(); ctx.restore();
  rr(ctx, KB.x, KB.y, KB.w, KB.h, 18); ctx.strokeStyle = cs(shade(theme.plate, .25)); ctx.lineWidth = 2; ctx.stroke();
  for (const k of keys) {
    const d = k.press * 4, up = 5 - d;
    ctx.fillStyle = 'rgba(0,0,0,.4)'; rr(ctx, k.x, k.y + 2, k.w, k.h, 8); ctx.fill();
    const side = shade(theme.cap, -.3); ctx.fillStyle = cs(side); rr(ctx, k.x, k.y + d + 1, k.w, k.h - 1 + 1, 8); ctx.fill();
    const tg = ctx.createLinearGradient(0, k.y + d, 0, k.y + d + k.h); tg.addColorStop(0, cs(shade(theme.cap, .18))); tg.addColorStop(1, cs(theme.cap));
    ctx.fillStyle = tg; rr(ctx, k.x + 1.5, k.y + d, k.w - 3, k.h - up + 1, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(ctx, k.x + 4, k.y + d + 2, k.w - 8, 3, 2); ctx.fill();
    ctx.fillStyle = cs(theme.leg); ctx.font = `800 ${Math.min(18, k.h * .42)}px system-ui,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(k.label === ' ' ? '' : k.label, k.x + k.w / 2, k.y + d + (k.h - up) / 2 + 1);
    if (k.press > .05) { ctx.fillStyle = `hsla(${hue},90%,65%,${k.press * .35})`; rr(ctx, k.x, k.y + d, k.w, k.h - up + 1, 7); ctx.fill(); }
  }
  ctx.textAlign = 'left'; drawPT();
}
function boot() { newGameState(); layout(); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'keyboard-clack',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#ffffff');
    txt($('score').textContent, 12, 34, 20, '#89b6f5');
  },
}) : { ok: false, start() {}, stop() {}, get: () => ({}) };

/* ---------- 主循环 ---------- */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  const act = update(dt);
  if (act || dirty || $('stage').classList.contains('rec-on')) { render(); dirty = false; }
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => { last = performance.now(); });
// 音频要用户手势才能解锁：第一次触摸 / 点击 / 按键时就解锁（initAudio 可重复调用）
['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, initAudio, { capture: true, passive: true }));
window.PK_I18N.onChange(() => { if (typeof onLang === 'function') onLang(); dirty = true; });
resize();
boot();   // 打开就直接进游戏，没有开始页
requestAnimationFrame(t => { last = t; frame(t); });
})();
