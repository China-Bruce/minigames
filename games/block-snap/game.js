/* 积木拼插 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('bs_snd') !== '0'; vibOn = localStorage.getItem('bs_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('bs_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('bs_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* 积木拼插：从托盘拖积木，松手“咔哒”扣在塔上，一层层往上搭 */
const BCOL = [[226, 58, 52], [250, 200, 40], [46, 110, 214], [48, 170, 90], [244, 244, 240], [244, 130, 36]];
let CWd = 40, BH = 30, LEFT = 0, BASEY = 0, NCOL = 8, LEVELS = 12, tower = [], heights = [], rack = [], held = null, falling = [], clearing = null, bgc = null;
const WS = [1, 2, 2, 3, 4];
function newBrick() { return { w: WS[(Math.random() * WS.length) | 0], c: BCOL[(Math.random() * BCOL.length) | 0] }; }
function layout() {
  CWd = Math.min(52, (CW - 24) / NCOL); BH = CWd * .78; LEFT = (CW - CWd * NCOL) / 2; BASEY = CH * .72; LEVELS = Math.max(6, Math.min(16, Math.floor((BASEY - 120) / BH)));
  tower = []; heights = new Array(NCOL).fill(0); falling = []; clearing = null; held = null; if (!rack.length) for (let i = 0; i < 3; i++) rack.push(newBrick()); setCount(0);
  bgc = mkc(CW, CH); const b = bgc.getContext('2d'); const g = b.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#cfe9ff'); g.addColorStop(1, '#f3f8ff'); b.fillStyle = g; b.fillRect(0, 0, CW, CH);
  b.strokeStyle = 'rgba(80,120,170,.14)'; b.lineWidth = 1; for (let i = 0; i <= NCOL; i++) { b.beginPath(); b.moveTo(LEFT + i * CWd, 110); b.lineTo(LEFT + i * CWd, BASEY); b.stroke(); }
  b.fillStyle = '#3b9e5b'; rr(b, LEFT - 10, BASEY, CWd * NCOL + 20, 22, 6); b.fill(); b.fillStyle = '#2f8049'; for (let i = 0; i < NCOL; i++) { b.beginPath(); b.ellipse(LEFT + (i + .5) * CWd, BASEY, CWd * .22, 4, 0, 0, PI * 2); b.fill(); }
  b.fillStyle = 'rgba(0,0,0,.08)'; b.fillRect(0, BASEY + 22, CW, CH);
  b.fillStyle = 'rgba(255,255,255,.6)'; rr(b, 14, CH - 150, CW - 28, 100, 20); b.fill();
}
function onResize() { layout(); }
function rackScale(b) { const gap = (CW - 28) / Math.max(1, rack.length); return Math.min(1, (gap - 12) / (b.w * CWd)); }
function rackPos(i) { const n = rack.length, gap = (CW - 28) / n; return { x: 14 + gap * (i + .5), y: CH - 100 }; }
function drawBrick(x, y, w, c, a, studsOnly) { // x,y = 左上；w 格数
  const W = w * CWd - 2, H = BH; ctx.save(); ctx.globalAlpha = a == null ? 1 : a;
  const g = ctx.createLinearGradient(0, y, 0, y + H); g.addColorStop(0, cs(shade(c, .18))); g.addColorStop(.5, cs(c)); g.addColorStop(1, cs(shade(c, -.28)));
  ctx.fillStyle = 'rgba(0,0,0,.18)'; rr(ctx, x + 2, y + 3, W, H, 5); ctx.fill();
  for (let i = 0; i < w; i++) { const sx = x + CWd * (i + .5) - 1; ctx.fillStyle = cs(shade(c, -.2)); rr(ctx, sx - CWd * .22, y - 5, CWd * .44, 7, 3); ctx.fill(); ctx.fillStyle = cs(shade(c, .2)); rr(ctx, sx - CWd * .22, y - 5, CWd * .44, 4, 3); ctx.fill(); }
  ctx.fillStyle = g; rr(ctx, x, y, W, H, 5); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.28)'; rr(ctx, x + 3, y + 3, W - 6, 4, 2); ctx.fill(); ctx.restore();
}
function landing(col, w) { let h = 0; for (let i = col; i < col + w; i++) h = Math.max(h, heights[i]); return h; }
function snapCol(x, w) { return clamp(Math.round((x - LEFT) / CWd - w / 2), 0, NCOL - w); }
function drop(b, col) {
  const lv = landing(col, b.w); if (lv >= LEVELS) return false;
  const tx = LEFT + col * CWd, ty = BASEY - (lv + 1) * BH; falling.push({ b, col, lv, x: tx, y: held ? held.y : ty - 140, vy: 0, tx, ty, w: b.w }); for (let i = col; i < col + b.w; i++) heights[i] = lv + 1; return true;
}
bindInput({ hover: false,
  down(i) { if (clearing || doneAt >= 0) return; for (let k = 0; k < rack.length; k++) { const p = rackPos(k), b = rack[k], hw = b.w * CWd * rackScale(b) / 2 + 8; if (Math.abs(i.x - p.x) < hw && Math.abs(i.y - p.y) < BH + 20) { held = { k, b, x: i.x, y: i.y }; click(.12, 1500); break; } } },
  move(i) { if (held) { held.x = i.x; held.y = i.y; } },
  up(i) { if (!held) return; const b = held.b, col = snapCol(held.x, b.w); const h0 = held; if (held.y < CH - 190) { if (drop(b, col)) { rack[h0.k] = newBrick(); } } held = null; } });
G.finish = () => { if (clearing || doneAt >= 0) return; for (let c = 0; c < NCOL; c++) heights[c] = LEVELS; clearing = { t: 0 }; finishRound(() => { rack = []; layout(); }); };
function update(dt) {
  clock += dt;
  for (const f of falling) { f.vy += 2600 * dt; f.y += f.vy * dt; if (f.y >= f.ty) { f.y = f.ty; if (!f.done) { f.done = true; tower.push({ col: f.col, lv: f.lv, w: f.w, c: f.b.c, sq: 1 }); click(.3, 1500 + f.w * -120); thump(150 + f.lv * 12, .22, .08); emit(6, f.x + f.w * CWd / 2, f.ty + BH, { v: 90, ang: -PI / 2, spread: 1.2, g: 500, r: 1.6, col: [255, 255, 255], life: .35 }); bump(); if (f.lv + 1 >= LEVELS && tower.length && !clearing) G.finish(); } } }
  falling = falling.filter(f => !f.done); for (const t of tower) t.sq = Math.max(0, t.sq - dt * 5);
  if (clearing) { clearing.t += dt; if (clearing.t > .5 && !clearing.fell) { clearing.fell = true; for (const t of tower) { t.vx = rand(-160, 160); t.vy = rand(-300, -80); t.vr = rand(-4, 4); t.rot = 0; t.dx = 0; t.dy = 0; } for (let k = 0; k < 8; k++) tone('triangle', rand(500, 900), 300, .1, .06, k * .05); } if (clearing.fell) for (const t of tower) { t.vy += 1400 * dt; t.dx += t.vx * dt; t.dy += t.vy * dt; t.rot += t.vr * dt; } }
  updPT(dt); return true;
}
function render() {
  ctx.drawImage(bgc, 0, 0, CW, CH);
  for (const t of tower) { const x = LEFT + t.col * CWd, y = BASEY - (t.lv + 1) * BH; ctx.save(); if (t.dx != null) { ctx.translate(x + t.w * CWd / 2 + t.dx, y + BH / 2 + t.dy); ctx.rotate(t.rot); ctx.translate(-(x + t.w * CWd / 2), -(y + BH / 2)); } drawBrick(x, y + t.sq * 3, t.w, t.c); ctx.restore(); }
  for (const f of falling) drawBrick(f.x, f.y, f.w, f.b.c);
  if (held) { const b = held.b, col = snapCol(held.x, b.w), lv = landing(col, b.w); if (lv < LEVELS && held.y < CH - 190) { ctx.strokeStyle = 'rgba(40,90,160,.5)'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2; rr(ctx, LEFT + col * CWd, BASEY - (lv + 1) * BH, b.w * CWd - 2, BH, 5); ctx.stroke(); ctx.setLineDash([]); } }
  rack.forEach((b, k) => { if (held && held.k === k) return; const p = rackPos(k), sc = rackScale(b); ctx.save(); ctx.translate(p.x, p.y); ctx.scale(sc, sc); drawBrick(-b.w * CWd / 2, -BH / 2, b.w, b.c); ctx.restore(); });
  if (held) drawBrick(held.x - held.b.w * CWd / 2, held.y - BH / 2 - 30, held.b.w, held.b.c);
  drawPT();
}
function boot() { newGameState(); rack = []; layout(); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'block-snap',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#1e313e');
    txt($('score').textContent, 12, 34, 20, '#2471a8');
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
