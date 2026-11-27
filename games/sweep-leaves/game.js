/* 扫落叶 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('sl_snd') !== '0'; vibOn = localStorage.getItem('sl_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('sl_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('sl_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* 扫落叶：拖动扫帚，把满地落叶扫进藤筐，沙沙声 */
let leaves = [], bgc = null, basket = { x: 0, y: 0, r: 52 }, broom = { x: 0, y: 0, vx: 0, vy: 0, a: 0 }, down = false, total = 1, got = 0, aud = null, LC = [];
const PALS = [[[214, 84, 36], [236, 150, 40], [168, 52, 30], [200, 170, 50]], [[250, 170, 190], [255, 205, 215], [240, 130, 165], [255, 235, 240]], [[96, 160, 70], [140, 190, 80], [70, 120, 60], [200, 190, 70]]];
function genLeaves() {
  const n = Math.round(CW * CH / 3600); leaves = []; got = 0; const pal = PALS[(round - 1) % 3];
  for (let i = 0; i < n; i++) { const c = pal[(Math.random() * pal.length) | 0]; leaves.push({ x: rand(20, CW - 20), y: rand(110, CH - 70), vx: 0, vy: 0, rot: rand(0, PI * 2), vr: 0, s: rand(11, 17), c, z: Math.random(), cap: 0, kind: round % 3 }); }
  leaves = leaves.filter(l => hyp(l.x - basket.x, l.y - basket.y) > basket.r + 14); total = leaves.length; setCount(0);
}
function layout() {
  basket = { x: CW / 2, y: CH - 118, r: Math.min(56, CW * .14) }; genLeaves();
  bgc = mkc(CW, CH); const b = bgc.getContext('2d'); b.fillStyle = round % 3 === 0 ? '#6a8a4a' : '#8a8478'; b.fillRect(0, 0, CW, CH); SEED = 6 + round;
  if (round % 3 !== 0) { const t = 46; for (let y = 0; y < CH + t; y += t) for (let x = (y / t) % 2 ? -t / 2 : 0; x < CW + t; x += t) { const n = vnoise(x * .05, y * .05); b.fillStyle = `rgb(${130 + n * 40 | 0},${126 + n * 36 | 0},${116 + n * 30 | 0})`; rr(b, x + 2, y + 2, t - 4, t - 4, 7); b.fill(); } }
  else { for (let y = 0; y < CH; y += 3) for (let x = 0; x < CW; x += 3) { const n = fbm(x * .05, y * .05); b.fillStyle = `rgba(${n > .5 ? '200,255,150' : '0,40,0'},${Math.abs(n - .5) * .35})`; b.fillRect(x, y, 3, 3); } }
  const R = basket.r, cx = basket.x, cy = basket.y; b.fillStyle = 'rgba(0,0,0,.28)'; b.beginPath(); b.ellipse(cx + 6, cy + 8, R + 14, R + 14, 0, 0, PI * 2); b.fill();
  const g = b.createRadialGradient(cx - R * .4, cy - R * .4, 4, cx, cy, R + 14); g.addColorStop(0, '#d8a860'); g.addColorStop(1, '#8a5a24'); b.fillStyle = g; b.beginPath(); b.arc(cx, cy, R + 14, 0, PI * 2); b.fill();
  b.strokeStyle = 'rgba(70,40,10,.4)'; b.lineWidth = 2; for (let a = 0; a < 40; a++) { b.beginPath(); b.arc(cx, cy, R + 4 + (a % 2) * 5, a * PI / 20, a * PI / 20 + .35); b.stroke(); }
  const g2 = b.createRadialGradient(cx, cy, 4, cx, cy, R); g2.addColorStop(0, '#1c120a'); g2.addColorStop(1, '#3a2512'); b.fillStyle = g2; b.beginPath(); b.arc(cx, cy, R, 0, PI * 2); b.fill();
}
function onResize() { layout(); }
function onAudio() { const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 3200; bp.Q.value = .7; const g = AC.createGain(); g.gain.value = 0; s.connect(bp); bp.connect(g); g.connect(master); s.start(); aud = { g, bp }; }
bindInput({ hover: false, down(i) { down = true; broom.x = i.x; broom.y = i.y - 30; }, move(i) { broom.x = i.x; broom.y = i.y - 30; }, up() { down = false; } });
G.finish = () => { for (const l of leaves) { l.x = basket.x; l.y = basket.y; } };
let tx = null;
function update(dt) {
  clock += dt; const px = broom.px == null ? broom.x : broom.px, py = broom.py == null ? broom.y : broom.py;
  if (down) { broom.vx = lerp(broom.vx, (broom.x - px) / dt, .35); broom.vy = lerp(broom.vy, (broom.y - py) / dt, .35); } else { broom.vx *= .8; broom.vy *= .8; }
  const sp = hyp(broom.vx, broom.vy); if (sp > 30) broom.a = Math.atan2(broom.vy, broom.vx) + PI / 2; broom.px = broom.x; broom.py = broom.y;
  const hw = 38, ca = Math.cos(broom.a), sa = Math.sin(broom.a); let hits = 0;
  for (const l of leaves) {
    if (l.cap) { l.cap += dt * 3; l.x = lerp(l.x, basket.x, .15); l.y = lerp(l.y, basket.y, .15); l.s *= .96; continue; }
    if (down && sp > 20) { const rx = l.x - broom.x, ry = l.y - broom.y, lx = rx * ca + ry * sa, ly = -rx * sa + ry * ca; if (Math.abs(lx) < hw && Math.abs(ly) < 22) { const push = clamp(sp / 400, .2, 1.4); l.vx = lerp(l.vx, broom.vx * 1.05 + (Math.random() - .5) * 90, .5 + push * .1); l.vy = lerp(l.vy, broom.vy * 1.05 + (Math.random() - .5) * 90, .5 + push * .1); l.vr += (Math.random() - .5) * 8; hits++; } }
    l.x += l.vx * dt; l.y += l.vy * dt; l.rot += l.vr * dt; const f = Math.pow(.04, dt); l.vx *= f; l.vy *= f; l.vr *= f;
    if (l.x < 10) { l.x = 10; l.vx = Math.abs(l.vx) * .3; } if (l.x > CW - 10) { l.x = CW - 10; l.vx = -Math.abs(l.vx) * .3; } if (l.y < 96) { l.y = 96; l.vy = Math.abs(l.vy) * .3; } if (l.y > CH - 12) { l.y = CH - 12; l.vy = -Math.abs(l.vy) * .3; }
    if (hyp(l.x - basket.x, l.y - basket.y) < basket.r - 6) { l.cap = .001; got++; tone('sine', rand(500, 800), rand(300, 450), .06, .05); if (got % 3 === 0) emit(1, l.x, l.y, { v: 40, r: 2, col: [l.c[0], l.c[1], l.c[2]], life: .4 }); }
  }
  leaves = leaves.filter(l => !l.cap || l.cap < 1);
  if (hits && Math.random() < .35) tick(.12, 3500 + Math.random() * 1500);
  const pct = Math.min(100, Math.floor(got / total * 100)); if (doneAt < 0 && pct !== count) setCount(pct); if (doneAt < 0 && pct >= 96) { finishRound(() => layout()); }
  if (aud) { const t = AC.currentTime; aud.g.gain.setTargetAtTime(down ? Math.min(sp, 700) / 700 * .22 : 0, t, .05); aud.bp.frequency.setTargetAtTime(2400 + Math.min(sp, 700) * 2, t, .08); }
  updPT(dt); return true;
}
function leafPath(l) { const s = l.s; if (l.kind === 1) { ctx.beginPath(); ctx.ellipse(0, 0, s * .45, s * .6, 0, 0, PI * 2); return; } ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .9, -s * .5, s * .8, s * .5, 0, s); ctx.bezierCurveTo(-s * .8, s * .5, -s * .9, -s * .5, 0, -s); }
function render() {
  ctx.drawImage(bgc, 0, 0, CW, CH);
  for (const l of leaves) { ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(l.rot); ctx.globalAlpha = l.cap ? clamp(1 - l.cap, 0, 1) : 1; ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.save(); ctx.translate(2, 3); leafPath(l); ctx.fill(); ctx.restore(); ctx.fillStyle = cs(shade(l.c, l.z * .12 - .05)); leafPath(l); ctx.fill(); if (l.kind !== 1) { ctx.strokeStyle = cs(shade(l.c, -.35), .7); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -l.s * .9); ctx.lineTo(0, l.s * .9); ctx.stroke(); } ctx.restore(); }
  // 扫帚
  ctx.save(); ctx.translate(broom.x, broom.y); ctx.rotate(broom.a); ctx.fillStyle = 'rgba(0,0,0,.22)'; rr(ctx, -36, -10 + 8, 76, 24, 6); ctx.fill();
  for (let i = 0; i < 18; i++) { const x = -38 + i * 4.4; ctx.strokeStyle = i % 2 ? '#d8b05a' : '#b8903a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, -4); ctx.lineTo(x + Math.sin(clock * 20 + i) * (down ? 1.4 : 0), 14); ctx.stroke(); }
  ctx.fillStyle = '#7a5530'; rr(ctx, -40, -14, 80, 11, 4); ctx.fill(); ctx.strokeStyle = '#4a3320'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(0, -120); ctx.stroke(); ctx.restore();
  drawPT();
}
function boot() { newGameState(); layout(); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'sweep-leaves',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#ffffff');
    txt($('score').textContent, 12, 34, 20, '#f5bc89');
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
