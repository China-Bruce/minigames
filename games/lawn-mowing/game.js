/* 割草 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('lm_snd') !== '0'; vibOn = localStorage.getItem('lm_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('lm_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('lm_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* 割草：拖动割草机，高草变成条纹短草，草屑飞溅，发动机嗡嗡响 */
let LS = 1, A = null, B = null, M = null, Cc = null, Mx = null, Cx = null, mw = 50, mower = { x: 0, y: 0, vx: 0, vy: 0, h: -PI / 2 }, flowers = [], cells = null, CC = 0, CR = 0, covered = 0, tot = 1, maskDirty = true, eng = null, hasMowed = false;
const CELL = 22, PAL = [[88, 150, 62], [96, 158, 80], [76, 140, 70]];
function genLawn() {
  const w = Math.round(CW * LS), h = Math.round(CH * LS); SEED = 5 + round * 31;
  const pal = PAL[(round - 1) % 3];
  A = mkc(w, h); const a = A.getContext('2d'); a.scale(LS, LS);
  const g = a.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, cs(shade(pal, -.28))); g.addColorStop(1, cs(shade(pal, -.4))); a.fillStyle = g; a.fillRect(0, 0, CW, CH);
  for (let y = 0; y < CH; y += 14) for (let x = 0; x < CW; x += 14) { const n = fbm(x * .012, y * .012); a.fillStyle = `rgba(${n > .5 ? '120,190,90' : '20,60,20'},${Math.abs(n - .5) * .5})`; a.fillRect(x, y, 14, 14); }
  for (let i = 0; i < CW * CH / 28; i++) { const x = Math.random() * CW, y = Math.random() * CH, l = rand(6, 15), c = Math.random(); a.strokeStyle = c < .4 ? cs(shade(pal, .05), .55) : c < .8 ? cs(shade(pal, -.45), .6) : cs(shade(pal, .22), .5); a.lineWidth = 1.4; a.beginPath(); a.moveTo(x, y); a.quadraticCurveTo(x + rand(-3, 3), y - l / 2, x + rand(-5, 5), y - l); a.stroke(); }
  B = mkc(w, h); const b = B.getContext('2d'); b.scale(LS, LS);
  const bp = shade(pal, .12); for (let y = 0, k = 0; y < CH; y += 38, k++) { b.fillStyle = cs(shade(bp, k % 2 ? .1 : -.06)); b.fillRect(0, y, CW, 38); }
  for (let i = 0; i < CW * CH / 60; i++) { b.fillStyle = Math.random() < .5 ? 'rgba(255,255,200,.10)' : 'rgba(10,50,10,.10)'; b.fillRect(Math.random() * CW, Math.random() * CH, rand(1, 3), rand(1, 4)); }
  M = mkc(w, h); Mx = M.getContext('2d'); Mx.scale(LS, LS); Mx.lineCap = 'round'; Mx.strokeStyle = '#fff'; Mx.fillStyle = '#fff';
  Cc = mkc(w, h); Cx = Cc.getContext('2d');
  CC = Math.ceil(CW / CELL); CR = Math.ceil(CH / CELL); cells = new Uint8Array(CC * CR); covered = 0; tot = CC * CR;
  flowers = []; for (let i = 0; i < 26; i++) flowers.push({ x: rand(24, CW - 24), y: rand(100, CH - 70), r: rand(5, 8), c: [[255, 255, 255], [255, 220, 80], [255, 150, 190]][i % 3] });
  mower.x = CW / 2; mower.y = CH * .78; mower.vx = mower.vy = 0; maskDirty = true; setCount(0);
}
function onResize() { LS = Math.min(DPR, 1.5); mw = Math.max(44, Math.min(64, CW * .15)); genLawn(); }
function onAudio() {
  const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 60; const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; const g = AC.createGain(); g.gain.value = 0;
  o.connect(lp); lp.connect(g); g.connect(master); o.start();
  const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = .6; const g2 = AC.createGain(); g2.gain.value = 0; s.connect(bp); bp.connect(g2); g2.connect(master); s.start();
  eng = { o, g, g2, bp };
}
function mark(x, y) {
  const r = mw / 2, c0 = Math.max(0, Math.floor((x - r) / CELL)), c1 = Math.min(CC - 1, Math.floor((x + r) / CELL)), r0 = Math.max(0, Math.floor((y - r) / CELL)), r1 = Math.min(CR - 1, Math.floor((y + r) / CELL));
  for (let j = r0; j <= r1; j++) for (let i = c0; i <= c1; i++) { const cx2 = (i + .5) * CELL, cy2 = (j + .5) * CELL; if (!cells[j * CC + i] && hyp(cx2 - x, cy2 - y) < r - 3) { cells[j * CC + i] = 1; covered++; } }
  for (const f of flowers) if (!f.cut && hyp(f.x - x, f.y - y) < r * .8) { f.cut = true; emit(12, f.x, f.y, { v: 160, cols: [f.c, [255, 255, 255]], r: 3, g: 200, life: .9, shape: 'r' }); tone('sine', 900, 1500, .08, .1); }
}
let target = null;
bindInput({ hover: false,
  down(i) { target = { x: i.x, y: i.y - 30 }; if (!hasMowed) { hasMowed = true; } },
  move(i) { target = { x: i.x, y: i.y - 30 }; }, up() { target = null; } });
G.finish = () => { cells.fill(1); covered = tot; Mx.fillRect(0, 0, CW, CH); maskDirty = true; finishRound(genLawn); };
function update(dt) {
  clock += dt; let sp = 0;
  if (target && doneAt < 0) {
    const dx = target.x - mower.x, dy = target.y - mower.y, d = hyp(dx, dy), maxv = 430;
    let vx = dx * 7, vy = dy * 7; const v = hyp(vx, vy); if (v > maxv) { vx *= maxv / v; vy *= maxv / v; }
    const ox = mower.x, oy = mower.y; mower.x += vx * dt; mower.y += vy * dt; mower.vx = lerp(mower.vx, vx, .2); mower.vy = lerp(mower.vy, vy, .2); sp = hyp(mower.vx, mower.vy);
    if (sp > 20) mower.h += Math.atan2(Math.sin(Math.atan2(mower.vy, mower.vx) - mower.h), Math.cos(Math.atan2(mower.vy, mower.vx) - mower.h)) * Math.min(1, dt * 9);
    if (d > 2) { Mx.lineWidth = mw; Mx.beginPath(); Mx.moveTo(ox, oy); Mx.lineTo(mower.x, mower.y); Mx.stroke(); Mx.beginPath(); Mx.arc(mower.x, mower.y, mw / 2, 0, PI * 2); Mx.fill(); maskDirty = true; const c0 = covered; mark(mower.x, mower.y); mark((ox + mower.x) / 2, (oy + mower.y) / 2);
      if (covered > c0 && sp > 40) { emit(2, mower.x - Math.cos(mower.h) * 10, mower.y - Math.sin(mower.h) * 10, { v: 130, ang: mower.h + PI + (Math.random() - .5), spread: .9, g: 260, r: 2.2, cols: [[90, 170, 60], [60, 130, 40], [130, 200, 90]], shape: 'r', life: .7 }); }
      const pct = Math.min(100, Math.floor(covered / tot * 100)); if (pct !== count) setCount(pct); if (covered / tot > .96) G.finish(); }
  } else { mower.vx *= .9; mower.vy *= .9; }
  if (eng) { const t = AC.currentTime; eng.g.gain.setTargetAtTime(target ? .05 + Math.min(sp, 400) / 400 * .04 : 0, t, .08); eng.g2.gain.setTargetAtTime(target ? .05 + Math.min(sp, 400) / 400 * .08 : 0, t, .08); eng.o.frequency.setTargetAtTime(52 + Math.min(sp, 400) * .06, t, .1); }
  updPT(dt); return true;
}
function drawMower() {
  const m = mower; ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(m.h + PI / 2);
  ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(4, 8, mw * .5, mw * .62, 0, 0, PI * 2); ctx.fill();
  ctx.fillStyle = '#222'; for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) rr(ctx, x * mw * .34 - 6, y * mw * .34 - 9, 12, 18, 4), ctx.fill();
  ctx.fillStyle = '#7a8a60'; rr(ctx, -mw * .3, mw * .22, mw * .6, mw * .34, 8); ctx.fill(); ctx.strokeStyle = '#5a6a45'; ctx.lineWidth = 1.5; ctx.stroke();
  const g = ctx.createLinearGradient(-mw * .35, 0, mw * .35, 0); g.addColorStop(0, '#e23b32'); g.addColorStop(.5, '#ff6a5c'); g.addColorStop(1, '#bb2a24'); ctx.fillStyle = g; rr(ctx, -mw * .36, -mw * .45, mw * .72, mw * .8, 14); ctx.fill();
  ctx.fillStyle = '#2a2a2e'; ctx.beginPath(); ctx.arc(0, -mw * .05, mw * .17, 0, PI * 2); ctx.fill(); ctx.fillStyle = '#9a9aa2'; ctx.beginPath(); ctx.arc(0, -mw * .05, mw * .07, 0, PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; rr(ctx, -mw * .3, -mw * .4, mw * .12, mw * .5, 5); ctx.fill();
  ctx.strokeStyle = '#444'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-mw * .22, mw * .42); ctx.lineTo(-mw * .22, mw * .7); ctx.lineTo(mw * .22, mw * .7); ctx.lineTo(mw * .22, mw * .42); ctx.stroke();
  ctx.restore();
}
function render() {
  if (maskDirty) { Cx.globalCompositeOperation = 'source-over'; Cx.clearRect(0, 0, Cc.width, Cc.height); Cx.drawImage(B, 0, 0); Cx.globalCompositeOperation = 'destination-in'; Cx.drawImage(M, 0, 0); maskDirty = false; }
  ctx.drawImage(A, 0, 0, CW, CH); ctx.drawImage(Cc, 0, 0, CW, CH);
  for (const f of flowers) if (!f.cut) { ctx.fillStyle = cs(f.c); for (let i = 0; i < 6; i++) { const a = i * PI / 3; ctx.beginPath(); ctx.arc(f.x + Math.cos(a) * f.r * .7, f.y + Math.sin(a) * f.r * .7, f.r * .55, 0, PI * 2); ctx.fill(); } ctx.fillStyle = f.c[0] === 255 && f.c[1] === 220 ? '#d98a1c' : '#ffd23c'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * .45, 0, PI * 2); ctx.fill(); }
  drawPT(); drawMower();
}
function boot() { newGameState(); LS = Math.min(DPR, 1.5); genLawn(); setCount(0); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'lawn-mowing',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#ffffff');
    txt($('score').textContent, 12, 34, 20, '#a4f589');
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
