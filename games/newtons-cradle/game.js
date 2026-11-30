/* 牛顿摆 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('nc_snd') !== '0'; vibOn = localStorage.getItem('nc_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('nc_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('nc_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* 牛顿摆：拖起一颗球放手，“咔——咔——”一颗接一颗传下去 */
let MAXTH = 1.35, cc2 = 0, ccd = 0, B = [], L = 250, R = 28, px0 = 0, py0 = 150, held = -1, bgc = null, NBL = 5;
const BALLS = [(i) => [[232, 236, 244], [120, 126, 140]], (i) => [[246, 214, 120], [150, 104, 30]], (i) => [[[240, 80, 80], [250, 190, 60], [90, 200, 120], [70, 150, 240], [190, 110, 230]][i], null]];
function ballCol(i) { const k = (round - 1) % 3; if (k === 2) { const c = [[240, 80, 80], [250, 190, 60], [90, 200, 120], [70, 150, 240], [190, 110, 230]][i]; return [shade(c, .4), shade(c, -.4), c]; } return k === 0 ? [[246, 248, 252], [90, 96, 110], [190, 196, 208]] : [[255, 240, 190], [130, 90, 24], [226, 176, 70]]; }
function layout() {
  R = Math.min(32, CW / 16); L = Math.min(300, CH * .36, CW * .62); px0 = CW / 2; py0 = Math.max(160, Math.round((CH - (L + R + 40)) / 2 - 40)); MAXTH = Math.min(1.35, Math.asin(Math.min(.976, Math.max(.25, (CW / 2 - 8 - 3 * R) / L)))); B = []; for (let i = 0; i < NBL; i++) B.push({ ax: px0 + (i - 2) * 2 * R, th: 0, w: 0 }); held = -1; setCount(0);
  bgc = mkc(CW, CH); const b = bgc.getContext('2d'); const g = b.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#2a2f3d'); g.addColorStop(1, '#14161e'); b.fillStyle = g; b.fillRect(0, 0, CW, CH);
  const fx0 = px0 - R * 7, fx1 = px0 + R * 7, top = py0 - 10, fl = py0 + L + R + 30;
  b.fillStyle = '#1b1d25'; rr(b, fx0 - 14, fl, fx1 - fx0 + 28, 18, 6); b.fill(); const mg = b.createLinearGradient(0, top - 14, 0, top + 10); mg.addColorStop(0, '#d8dce6'); mg.addColorStop(1, '#6a707e'); b.fillStyle = mg;
  rr(b, fx0 - 10, top - 14, fx1 - fx0 + 20, 14, 6); b.fill(); for (const x of [fx0, fx1]) { b.fillStyle = mg; rr(b, x - 7, top - 14, 14, fl - top + 14, 6); b.fill(); }
  const rg = b.createLinearGradient(0, fl + 18, 0, fl + 150); rg.addColorStop(0, 'rgba(255,255,255,.08)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); b.fillStyle = rg; b.fillRect(0, fl + 18, CW, 140);
}
function onResize() { layout(); }
const bpx = (b) => b.ax + Math.sin(b.th) * L, bpy = (b) => py0 + Math.cos(b.th) * L;
function clack(v) { if (clock - cc2 < .05) return; cc2 = clock; const a = Math.min(1, v / 400); tone('sine', rand(2200, 2500), 2000, .12, .06 + a * .2); tone('sine', rand(4600, 5200), 4000, .05, .04 + a * .08); noise(.02, .06 + a * .1, 'highpass', 5000, 5000, 1); thump(rand(500, 560), .03 + a * .08, .02); bump(); if (count >= 150) G.finish(); }
bindInput({ hover: false, down(i) { let best = -1, bd = R * 4; B.forEach((b, k) => { const d = hyp(bpx(b) - i.x, bpy(b) - i.y); if (d < bd) { bd = d; best = k; } }); held = best; if (best >= 0) { B[best].w = 0; setTh(i); } }, move(i) { if (held >= 0) setTh(i); }, up() { if (held >= 0) { B[held].w = clamp(B[held].w, -12, 12); held = -1; } } });
function setTh(i) { const b = B[held], old = b.th; b.th = clamp(Math.atan2(i.x - b.ax, i.y - py0), -MAXTH, MAXTH); b.w = lerp(b.w, (b.th - old) * 30, .5); }
G.finish = () => finishRound(() => layout());
function update(dt) {
  clock += dt; const sub = 4, h = dt / sub;
  for (let s = 0; s < sub; s++) {
    B.forEach((b, k) => { if (k === held) return; b.w += -(26) * Math.sin(b.th) * h; b.w *= Math.pow(.82, h); b.th += b.w * h; if (b.th > MAXTH) { b.th = MAXTH; if (b.w > 0) b.w = 0; } else if (b.th < -MAXTH) { b.th = -MAXTH; if (b.w < 0) b.w = 0; } });
    for (let it = 0; it < 4; it++) for (let k = 0; k < NBL - 1; k++) { const a = B[k], c = B[k + 1], gap = bpx(c) - bpx(a) - 2 * R; if (gap < 0) { const va = a.w * L * Math.cos(a.th), vc = c.w * L * Math.cos(c.th); if (k === held || k + 1 === held) { if (k === held) { c.th -= gap / L; } else { a.th += gap / L; } if (clock - ccd > .1) { ccd = clock; clack(160); } continue; } a.th += gap / L / 2; c.th -= gap / L / 2; if (va - vc > 25) { const t0 = a.w; a.w = c.w * .98; c.w = t0 * .98; clack(va - vc); } } }
  }
  updPT(dt); return true;
}
function render() {
  ctx.drawImage(bgc, 0, 0, CW, CH);
  B.forEach((b, k) => { const x = bpx(b), y = bpy(b), c = ballCol(k); ctx.strokeStyle = 'rgba(220,224,235,.7)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(b.ax - 6, py0 - 12); ctx.lineTo(x - R * .0, y - R * .0); ctx.moveTo(b.ax + 6, py0 - 12); ctx.lineTo(x, y); ctx.stroke(); });
  B.forEach((b, k) => { const x = bpx(b), y = bpy(b), c = ballCol(k); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x + 6, py0 + L + R + 28, R * .9, 5, 0, 0, PI * 2); ctx.fill();
    const g = ctx.createRadialGradient(x - R * .35, y - R * .4, R * .1, x, y, R * 1.05); g.addColorStop(0, cs(c[0])); g.addColorStop(.55, cs(c[2])); g.addColorStop(1, cs(c[1])); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, R, 0, PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.beginPath(); ctx.ellipse(x - R * .35, y - R * .45, R * .22, R * .12, -.6, 0, PI * 2); ctx.fill(); });
  if (held >= 0) { const b = B[held]; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(bpx(b), bpy(b), R + 6, 0, PI * 2); ctx.stroke(); }
  drawPT();
}
function boot() { newGameState(); layout(); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'newtons-cradle',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#ffffff');
    txt($('score').textContent, 12, 34, 20, '#89a4f5');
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
