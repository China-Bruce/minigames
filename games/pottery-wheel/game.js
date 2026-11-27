/* 陶艺转盘 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('pw_snd') !== '0'; vibOn = localStorage.getItem('pw_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('pw_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('pw_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* 陶艺转盘：手指按在旋转的泥坯上，推拉出各种花瓶形状，湿泥声 */
const N = 160, CLAYS = [[196, 108, 74], [226, 208, 176], [112, 132, 156]];
let rad = new Float32Array(N), rid = new Float32Array(N), cx = 0, yTop = 0, yBot = 0, dy = 1, maxR = 100, minR = 14, spin = 0, work = 0, aud = null, fing = null, wet = 0, bgc = null, drops = [];
function resetClay() { const r0 = maxR * .52; for (let j = 0; j < N; j++) { rad[j] = r0 * (j < 4 ? .85 + j * .04 : 1); rid[j] = 0; } work = 0; setCount(0); }
function layout() { cx = CW / 2; yBot = CH * .8; const ph = Math.min(CH * .52, 430); yTop = yBot - ph; dy = ph / (N - 1); maxR = Math.min(CW * .4, 170);
  bgc = mkc(CW, CH); const b = bgc.getContext('2d'); const g = b.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#efe3cf'); g.addColorStop(1, '#cfb996'); b.fillStyle = g; b.fillRect(0, 0, CW, CH);
  SEED = 4; for (let y = 0; y < CH; y += 6) for (let x = 0; x < CW; x += 6) { const n = fbm(x * .02, y * .02); b.fillStyle = `rgba(${n > .5 ? '255,255,255' : '90,60,30'},${Math.abs(n - .5) * .12})`; b.fillRect(x, y, 6, 6); }
  const wy = yBot + 6; b.fillStyle = 'rgba(60,40,20,.25)'; b.beginPath(); b.ellipse(cx, wy + 26, maxR * 1.55, 36, 0, 0, PI * 2); b.fill(); }
function onResize() { layout(); resetClay(); }
function onAudio() {
  const o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 46; const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260; const g = AC.createGain(); g.gain.value = .05; o.connect(lp); lp.connect(g); g.connect(master); o.start();
  const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 1.2; const g2 = AC.createGain(); g2.gain.value = 0; s.connect(bp); bp.connect(g2); g2.connect(master); s.start();
  aud = { g2, bp };
}
function press(i) { fing = { x: i.x, y: i.y }; }
bindInput({ hover: false, down: press, move: press, up() { fing = null; } });
G.finish = () => { finishRound(() => resetClay()); };
function update(dt) {
  clock += dt; spin += dt * 5.5; let act = 0;
  if (fing && doneAt < 0) {
    const jf = (fing.y - yTop) / dy;
    if (jf > -3 && jf < N + 3) {
      const tgt = clamp(Math.abs(fing.x - cx), minR, maxR), sig = 5.5; let moved = 0;
      for (let j = Math.max(0, Math.floor(jf - 14)); j <= Math.min(N - 1, Math.ceil(jf + 14)); j++) { const w = Math.exp(-((j - jf) * (j - jf)) / (2 * sig * sig)); const old = rad[j]; rad[j] += (tgt - rad[j]) * w * Math.min(1, dt * 9); moved += Math.abs(rad[j] - old); rid[j] = Math.min(1, rid[j] + w * dt * 4); }
      act = moved; work += moved;
      if (moved > .4 && Math.random() < .3) drops.push({ x: fing.x, y: fing.y, vx: rand(-90, 90), vy: rand(-160, -40), t: 0 });
      const pct = Math.min(100, Math.floor(work / 14000 * 100)); if (pct !== count) setCount(pct); if (work > 14000) finishRound(() => { resetClay(); });
    }
  }
  for (let j = 1; j < N - 1; j++) { const a = (rad[j - 1] + rad[j + 1]) / 2; rad[j] += (a - rad[j]) * Math.min(1, dt * 1.5); }
  for (let j = 0; j < N; j++) rid[j] = Math.max(0, rid[j] - dt * .05);
  wet = lerp(wet, Math.min(1, act / 3), .25);
  if (aud) { const t = AC.currentTime; aud.g2.gain.setTargetAtTime(fing ? wet * .22 : 0, t, .04); aud.bp.frequency.setTargetAtTime(500 + wet * 700, t, .1); }
  if (act > 2 && Math.random() < .06) tone('sine', rand(300, 520), rand(700, 1100), .07, .05);
  for (const d of drops) { d.t += dt; d.vy += 700 * dt; d.x += d.vx * dt; d.y += d.vy * dt; } drops = drops.filter(d => d.t < .8);
  updPT(dt); return true;
}
function render() {
  ctx.drawImage(bgc, 0, 0, CW, CH);
  const base = CLAYS[(round - 1) % 3], wy = yBot + 4;
  // wheel
  const wr = Math.min(maxR * 1.35, CW * .46); let g = ctx.createLinearGradient(cx - wr, 0, cx + wr, 0); g.addColorStop(0, '#4c4f57'); g.addColorStop(.35, '#8c919c'); g.addColorStop(.7, '#4c4f57'); g.addColorStop(1, '#2b2d33');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, wy + 22, wr, 30, 0, 0, PI); ctx.lineTo(cx - wr, wy); ctx.fill(); ctx.fillRect(cx - wr, wy, wr * 2, 22);
  ctx.beginPath(); ctx.ellipse(cx, wy, wr, 30, 0, 0, PI * 2); ctx.fillStyle = '#6d727d'; ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.lineWidth = 2; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(cx, wy, wr * (.5 + k * .15), 30 * (.5 + k * .15), 0, 0, PI * 2); ctx.stroke(); }
  // spinning marks on wheel
  ctx.fillStyle = 'rgba(255,255,255,.35)'; for (let k = 0; k < 3; k++) { const a = spin + k * PI * 2 / 3, x = cx + Math.cos(a) * wr * .88, y = wy + Math.sin(a) * 26; if (Math.sin(a) > -.2) { ctx.beginPath(); ctx.ellipse(x, y, 5, 2.5, 0, 0, PI * 2); ctx.fill(); } }
  // clay
  ctx.save(); ctx.fillStyle = 'rgba(40,20,10,.25)'; ctx.beginPath(); ctx.ellipse(cx + 6, yBot + 3, rad[N - 1] * 1.05, 12, 0, 0, PI * 2); ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); for (let j = 0; j < N; j++) { const x = cx - rad[j], y = yTop + j * dy + dy / 2; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineTo(cx - rad[N - 1], yBot + 2); ctx.lineTo(cx + rad[N - 1], yBot + 2); for (let j = N - 1; j >= 0; j--) ctx.lineTo(cx + rad[j], yTop + j * dy + dy / 2); ctx.closePath(); ctx.clip();
  for (let j = N - 1; j >= 0; j--) {
    const y = yTop + j * dy, r = rad[j], rg = ctx.createLinearGradient(cx - r, 0, cx + r, 0), s = Math.sin(j * 1.7) * rid[j] * .06;
    rg.addColorStop(0, cs(shade(base, -.38 + s))); rg.addColorStop(.18, cs(shade(base, -.05 + s))); rg.addColorStop(.36, cs(shade(base, .24 + s))); rg.addColorStop(.62, cs(shade(base, -.04 + s))); rg.addColorStop(1, cs(shade(base, -.5 + s)));
    ctx.fillStyle = rg; ctx.fillRect(cx - r, y - 1, r * 2, dy + 1.5);
  }
  ctx.lineWidth = 1.2; for (let k = 0; k < 18; k++) { const th = k * PI * 2 / 18 + spin * .5, front = Math.cos(th); if (front < 0) continue; ctx.strokeStyle = cs(shade(base, -.5), .1 + .14 * front); ctx.beginPath(); for (let j = 0; j < N; j++) { const x = cx + rad[j] * Math.sin(th), y = yTop + j * dy; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  ctx.restore();
  // rim
  const r0 = rad[0], ry = r0 * .2; g = ctx.createLinearGradient(cx - r0, 0, cx + r0, 0); g.addColorStop(0, cs(shade(base, -.2))); g.addColorStop(.4, cs(shade(base, .3))); g.addColorStop(1, cs(shade(base, -.25)));
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, yTop, r0, ry, 0, 0, PI * 2); ctx.fill();
  ctx.fillStyle = cs(shade(base, -.55)); ctx.beginPath(); ctx.ellipse(cx, yTop + 1, r0 * .78, ry * .72, 0, 0, PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.ellipse(cx - r0 * .25, yTop - ry * .45, r0 * .4, ry * .18, 0, 0, PI * 2); ctx.fill();
  // water drops
  for (const d of drops) { ctx.fillStyle = `rgba(190,225,255,${.9 * (1 - d.t / .8)})`; ctx.beginPath(); ctx.arc(d.x, d.y, 2.6, 0, PI * 2); ctx.fill(); }
  // finger
  if (fing) { const fx = fing.x, fy = fing.y; ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(fx + 4, fy + 7, 20, 16, 0, 0, PI * 2); ctx.fill(); const fg = ctx.createRadialGradient(fx - 5, fy - 6, 2, fx, fy, 22); fg.addColorStop(0, '#ffd9bd'); fg.addColorStop(1, '#e3a47e'); ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(fx, fy, 19, 0, PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(190,225,255,.5)'; ctx.beginPath(); ctx.arc(fx - 6, fy - 7, 6, 0, PI * 2); ctx.fill(); }
  drawPT();
}
function boot() { newGameState(); layout(); resetClay(); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'pottery-wheel',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#3e271e');
    txt($('score').textContent, 12, 34, 20, '#a84b24');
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
