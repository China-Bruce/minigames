/* 推倒骨牌 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('dt_snd') !== '0'; vibOn = localStorage.getItem('dt_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('dt_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('dt_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* 推倒骨牌：碰一下，长长的一串骨牌依次倒下，“哒哒哒”越来越高 */
let doms = [], DW = 22, DT = 8, DH = 40, bgc = null, fallen = 0, rebuilding = null, startAt = -1;
function pathPts() {
  const k = CW / 390, sp = 24 * k, pts = []; const kind = (round - 1) % 3; DW = 22 * k; DT = 8 * k; DH = 40 * k;
  const dense = []; const top = 120, bot = CH - 90, l = 36, r = CW - 36;
  if (kind === 0) { for (let t = 0; t <= 1; t += .0005) dense.push([CW / 2 + Math.sin(t * PI * 4.2) * (CW * .34) * (.5 + .5 * Math.sin(t * PI)), top + t * (bot - top)]); }
  else if (kind === 1) { const cx = CW / 2, cy = (top + bot) / 2, R0 = Math.min(CW * .44, (bot - top) * .5); for (let t = 0; t <= 1; t += .0005) { const a = t * PI * 5.2, rr2 = R0 * (1 - t * .86); dense.push([cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2]); } }
  else { const rows = 5, h = (bot - top) / (rows - 1), R = h / 2; let x = l, y = top; dense.push([x, y]); for (let rI = 0; rI < rows; rI++) { const dir = rI % 2 ? -1 : 1; const xe = dir > 0 ? r - R : l + R; const yy = top + rI * h; for (let t = 0; t <= 1; t += .002) dense.push([lerp(dir > 0 ? l : r, xe, t), yy]); if (rI < rows - 1) for (let a = -PI / 2; a <= PI / 2; a += .02) dense.push([xe + dir * Math.cos(a) * R, yy + R + Math.sin(a) * R]); } }
  let acc = 0, last = dense[0]; pts.push({ x: last[0], y: last[1] });
  for (const p of dense) { acc += hyp(p[0] - last[0], p[1] - last[1]); last = p; if (acc >= sp) { acc = 0; pts.push({ x: p[0], y: p[1] }); } }
  for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; pts[i].ang = Math.atan2(b.y - a.y, b.x - a.x); }
  return pts;
}
function layout() {
  const pts = pathPts(); doms = pts.map((p, i) => ({ ...p, t0: -1, p: 0, pipA: (Math.random() * 7) | 0, pipB: (Math.random() * 7) | 0, hue: [8, 40, 205, 140][i % 4], up: 1 })); fallen = 0; rebuilding = null; startAt = -1; setCount(0);
  bgc = mkc(CW, CH); const b = bgc.getContext('2d'); const g = b.createRadialGradient(CW / 2, CH / 2, 40, CW / 2, CH / 2, CH * .8); g.addColorStop(0, '#2f7a52'); g.addColorStop(1, '#1b4a33'); b.fillStyle = g; b.fillRect(0, 0, CW, CH);
  SEED = 9 + round; for (let y = 0; y < CH; y += 4) for (let x = 0; x < CW; x += 4) { const n = vnoise(x * .3, y * .3); b.fillStyle = `rgba(${n > .5 ? '255,255,255' : '0,0,0'},.035)`; b.fillRect(x, y, 4, 4); }
}
function onResize() { layout(); }
function topple(i) { const d = doms[i]; if (d && d.t0 < 0 && !rebuilding) { d.t0 = clock; if (startAt < 0) startAt = clock; fallen++; setCount(fallen); } }
bindInput({ hover: false, down(i) { hit(i.x, i.y); }, move(i) { hit(i.x, i.y); }, up() {} });
function hit(x, y) { for (let k = 0; k < doms.length; k++) { const d = doms[k]; if (d.t0 < 0 && hyp(d.x - x, d.y - y) < DW * .9) { topple(k); break; } } }
G.finish = () => { for (const d of doms) { if (d.t0 < 0) d.t0 = clock - 1; } fallen = doms.length; setCount(fallen); finishRound(() => { layout(); }); };
function update(dt) {
  clock += dt;
  for (let i = 0; i < doms.length; i++) {
    const d = doms[i]; if (d.t0 < 0) continue; const p = Math.min(1, ((clock - d.t0) / .3) ** 2); const was = d.p; d.p = p;
    if (was < .35 && p >= .35 && i + 1 < doms.length) topple(i + 1);
    if (was < .98 && p >= .98) { const f = 1 + Math.min(i, 70) / 55; tone('square', 520 * f, 380 * f, .03, .08); tone('triangle', 1400 * f, 800 * f, .05, .09); thump(190 * f, .1, .05); tick(.1, 4000); }
  }
  if (doms.length && doms[doms.length - 1].p >= .98 && doneAt < 0) { finishRound(() => { layout(); }); }
  updPT(dt); return true;
}
function pips(n, x, y, s, c) { const P = { 0: [], 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[n]; ctx.fillStyle = c; for (const q of P) { ctx.beginPath(); ctx.arc(x + q[0] * s, y + q[1] * s, s * .42, 0, PI * 2); ctx.fill(); } }
function render() {
  ctx.drawImage(bgc, 0, 0, CW, CH);
  for (let i = doms.length - 1; i >= 0; i--) { const d = doms[i], p = d.p; ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.ang);
    const sinT = Math.sin(p * PI / 2), len = DT + DH * sinT * .85;
    // shadow
    ctx.fillStyle = `rgba(0,0,0,${.28 - p * .12})`; ctx.fillRect(-DT / 2 + 4 + sinT * 3, -DW / 2 + 5, len, DW);
    const standing = 1 - p;
    if (p < .6) { // 立着 / 倾倒：显示侧面
      const g = ctx.createLinearGradient(0, 0, len, 0); g.addColorStop(0, '#f6efe0'); g.addColorStop(1, '#cfc6b2'); ctx.fillStyle = g; rr(ctx, -DT / 2, -DW / 2, len, DW, 2.5); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.28)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = `hsl(${d.hue},60%,45%)`; ctx.fillRect(-DT / 2, -DW / 2 + 1, Math.min(len, DT * .9), DW - 2);
    } else { // 躺平：正面朝上，有点数
      const L2 = DT + DH * .85 * sinT; const g = ctx.createLinearGradient(-DT / 2, 0, L2, 0); g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#ece3cf'); ctx.fillStyle = g; rr(ctx, -DT / 2, -DW / 2, L2, DW, 3); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1; ctx.stroke();
      const mid = -DT / 2 + L2 / 2; ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.moveTo(mid, -DW / 2 + 2); ctx.lineTo(mid, DW / 2 - 2); ctx.stroke();
      ctx.save(); ctx.globalAlpha = clamp((p - .6) * 3, 0, 1); const s = DW * .16; pips(d.pipA, mid - L2 / 4, 0, s, '#222'); pips(d.pipB, mid + L2 / 4, 0, s, '#222'); ctx.restore();
    }
    ctx.restore(); }
  if (startAt < 0 && doms.length && !rebuilding) { const d = doms[0], pu = (Math.sin(clock * 4) + 1) / 2; ctx.strokeStyle = `rgba(255,255,255,${.4 + pu * .4})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(d.x, d.y, DW * .8 + pu * 8, 0, PI * 2); ctx.stroke(); }
  drawPT();
}
function boot() { newGameState(); layout(); hint('hint', 7000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'domino-topple',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
    txt($('lvl').textContent, 12, 12, 15, '#ffffff');
    txt($('score').textContent, 12, 34, 20, '#89f5b6');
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
