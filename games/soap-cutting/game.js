/* 切肥皂 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('sc_snd') !== '0'; vibOn = localStorage.getItem('sc_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('sc_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('sc_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* ---------- 切肥皂：点一下 / 划一下，刀落下，薄片掉落，碎屑飞溅 ---------- */
const SOAPS = [
  { key: 'sc.s1', type: 'marble', base: '#f7bccb', dark: '#d9809a', hi: '#ffe3ea', crumb: ['#f9c6d2', '#fbd9e2', '#f2a8bb'] },
  { key: 'sc.s2', type: 'speck', base: '#cdb6f0', dark: '#9d82cf', hi: '#efe5ff', crumb: ['#d6c3f4', '#e6dafa', '#bba0e6'] },
  { key: 'sc.s3', type: 'herb', base: '#b9e9c8', dark: '#74b98c', hi: '#e6fbee', crumb: ['#c4eed2', '#dcf6e4', '#8fd0a5'] },
  { key: 'sc.s4', type: 'glass', base: '#ffc861', dark: '#d98a1c', hi: '#fff0c4', crumb: ['#ffd88a', '#ffe7ae', '#f4b33f'] },
  { key: 'sc.s5', type: 'wave', base: '#94d3f3', dark: '#58a6d3', hi: '#e2f5ff', crumb: ['#a8dcf6', '#cdeafb', '#78c0e8'] },
  { key: 'sc.s6', type: 'layer', base: '#fff08a', dark: '#d9bd2f', hi: '#fffbd0', crumb: ['#fff3a0', '#fffad0', '#f1dc58'] },
];
let BW = 300, SH = 90, DB = 46, KD = .9, X0 = 0, YT = 0, KX = 0;
let soapNo = 0, cuts = 0, soap = null, pieces = [], falls = [], crumbs = [], curls = [], enter = null, boardBG = null;
let knife = { x: 0, t: 1, rest: true, ang: 0 }, lastCutX = null, down = false, doneTimer = 0, cutCool = 0;
const G = { get cuts() { return cuts; }, get pieces() { return pieces; }, get soap() { return soapNo; } };
window.__game.G = G;

function layout() {
  BW = Math.min(CW * .78, 440); SH = BW * .30; DB = SH * .5; KD = .9; KX = DB * KD;
  X0 = (CW - (BW + KX)) / 2; YT = CH * .5 - SH * .3;
  RELEASE = BW / 9.5;
}
let RELEASE = 40;

/* ---- 木纹案板背景 ---- */
function makeBoard() {
  const c = document.createElement('canvas'); c.width = Math.round(CW * DPR); c.height = Math.round(CH * DPR);
  const x = c.getContext('2d'); x.scale(DPR, DPR);
  const g = x.createLinearGradient(0, 0, CW, CH); g.addColorStop(0, '#e2bc92'); g.addColorStop(.5, '#d8ae82'); g.addColorStop(1, '#c99d70');
  x.fillStyle = g; x.fillRect(0, 0, CW, CH);
  // 木板拼缝
  const pw = CW / 2.4;
  for (let px = -pw * .3; px < CW; px += pw) { x.fillStyle = 'rgba(80,45,20,.28)'; x.fillRect(px, 0, 2, CH); x.fillStyle = 'rgba(255,230,190,.25)'; x.fillRect(px + 2, 0, 1.5, CH); }
  // 木纹：竖向长曲线
  for (let i = 0; i < 150; i++) {
    const px = rand(0, CW), a = rand(.04, .13), w = rand(.5, 1.8), off = rand(-14, 14);
    x.strokeStyle = Math.random() < .7 ? `rgba(110,64,28,${a})` : `rgba(255,236,200,${a * .9})`; x.lineWidth = w;
    x.beginPath(); x.moveTo(px, -10);
    for (let y = 0; y <= CH + 20; y += 60) x.lineTo(px + Math.sin(y * .012 + off) * 6 + off * (y / CH), y);
    x.stroke();
  }
  // 木节
  for (let i = 0; i < 3; i++) {
    const kx = rand(.1, .9) * CW, ky = rand(.1, .9) * CH;
    for (let r = 4; r < 34; r += 4) { x.strokeStyle = `rgba(100,58,26,${.16 - r * .003})`; x.lineWidth = 1.2; x.beginPath(); x.ellipse(kx, ky, r * .6, r * 1.5, 0, 0, PI * 2); x.stroke(); }
  }
  const vg = x.createRadialGradient(CW / 2, CH * .5, Math.min(CW, CH) * .3, CW / 2, CH * .5, Math.max(CW, CH) * .75);
  vg.addColorStop(0, 'rgba(60,30,10,0)'); vg.addColorStop(1, 'rgba(60,30,10,.4)'); x.fillStyle = vg; x.fillRect(0, 0, CW, CH);
  return c;
}

/* ---- 肥皂花纹贴图 ---- */
function pattern(W, H, S, seed) {
  const c = document.createElement('canvas'); c.width = Math.ceil(W * DPR); c.height = Math.ceil(H * DPR);
  const x = c.getContext('2d'); x.scale(DPR, DPR);
  let sd = seed; const rn = () => ((sd = (sd * 9301 + 49297) % 233280) / 233280);
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, S.hi); g.addColorStop(.18, S.base); g.addColorStop(1, S.base);
  x.fillStyle = S.type === 'glass' ? (() => { const gg = x.createLinearGradient(0, 0, W, H); gg.addColorStop(0, '#ffd77a'); gg.addColorStop(.5, '#ffbf4d'); gg.addColorStop(1, '#f2a233'); return gg; })() : g;
  x.fillRect(0, 0, W, H);
  const stroke = (col, lw, pts, alpha) => { x.strokeStyle = col; x.globalAlpha = alpha; x.lineWidth = lw; x.lineCap = 'round'; x.beginPath(); x.moveTo(pts[0], pts[1]); x.bezierCurveTo(pts[2], pts[3], pts[4], pts[5], pts[6], pts[7]); x.stroke(); x.globalAlpha = 1; };
  if (S.type === 'marble' || S.type === 'wave') {
    for (let i = 0; i < 9; i++) {
      const y0 = rn() * H, lw = H * (.05 + rn() * .12);
      for (let k = 0; k < 4; k++) stroke(i % 2 ? S.dark : '#ffffff', lw * (1 - k * .22), [-10, y0, W * .3, y0 + (rn() - .5) * H * 1.4, W * .65, y0 + (rn() - .5) * H * 1.4, W + 10, y0 + (rn() - .5) * H], .13 + k * .02);
    }
  } else if (S.type === 'speck' || S.type === 'herb') {
    const n = W * H / (S.type === 'herb' ? 70 : 55);
    for (let i = 0; i < n; i++) {
      const px = rn() * W, py = rn() * H, r = .6 + rn() * (S.type === 'herb' ? 2.2 : 1.4);
      x.fillStyle = S.type === 'herb' ? (rn() < .6 ? 'rgba(40,110,60,.55)' : 'rgba(255,255,255,.4)') : (rn() < .7 ? 'rgba(255,255,255,.55)' : 'rgba(110,80,170,.3)');
      x.beginPath(); x.ellipse(px, py, r * (1 + rn()), r, rn() * 3, 0, PI * 2); x.fill();
    }
    for (let i = 0; i < 4; i++) stroke('#ffffff', H * .08, [-10, rn() * H, W * .4, rn() * H, W * .6, rn() * H, W + 10, rn() * H], .12);
  } else if (S.type === 'glass') {
    for (let i = 0; i < 26; i++) { const px = rn() * W, py = rn() * H, r = 1 + rn() * 3.5; const bg = x.createRadialGradient(px - r * .3, py - r * .3, 0, px, py, r); bg.addColorStop(0, 'rgba(255,255,255,.75)'); bg.addColorStop(1, 'rgba(255,255,255,.08)'); x.fillStyle = bg; x.beginPath(); x.arc(px, py, r, 0, PI * 2); x.fill(); }
    const gl = x.createLinearGradient(0, 0, W, 0); gl.addColorStop(0, 'rgba(255,255,255,.28)'); gl.addColorStop(.35, 'rgba(255,255,255,0)'); gl.addColorStop(.7, 'rgba(255,255,255,.18)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gl; x.fillRect(0, 0, W, H);
  } else if (S.type === 'layer') {
    x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(0, H * .38, W, H * .16);
    x.fillStyle = S.dark; x.globalAlpha = .35; x.fillRect(0, H * .62, W, H * .08); x.globalAlpha = 1;
    for (let i = 0; i < 80; i++) { x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(rn() * W, rn() * H, 1.4, 1.4); }
  }
  // 细小颗粒（皂体质感）
  for (let i = 0; i < W * H / 40; i++) { x.fillStyle = rn() < .5 ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.05)'; x.fillRect(rn() * W, rn() * H, 1, 1); }
  return c;
}
function newSoap(anim) {
  soapNo++; soap = SOAPS[(soapNo - 1) % SOAPS.length];
  soap.front = pattern(BW, SH, soap, 11 + soapNo * 7); soap.top = pattern(BW, DB, soap, 31 + soapNo * 5);
  pieces = [{ x: X0, tx: X0, w: BW, s0: 0 }];
  enter = anim ? { t: 0 } : null; knife.x = X0 + BW * .5; lastCutX = null;
  $('lvl').textContent = tr('lvl', { n: soapNo, name: tr(soap.key) });
  if (anim) { tone('sine', 120, 50, .16, .5, .25); noise(.1, .4, 'lowpass', 600, 200, 1, .25); }
  dirty = true;
}
function hud() { $('score').innerHTML = tr('score', { s: '<b>' + cuts + '</b>' }); }

/* ---- 切 ---- */
function crunch() {
  const k = rand(.85, 1.25);
  noise(.05, .22, 'highpass', 4500, 0, .5);                       // 刀刃划过
  tone('sine', 170 * k, 58, .07, .5);                              // 闷响
  for (let i = 0; i < 7; i++) noise(.014, rand(.22, .4), 'bandpass', rand(1400, 5200), 0, 5, .01 + i * rand(.008, .018));   // 咔嚓颗粒
  if (Math.random() < .5) noise(.07, .1, 'bandpass', rand(4200, 6500), rand(2600, 3800), 9, .03);               // 偶尔的吱声
}
function cutAt(cx) {
  const p = pieces.find(q => cx >= q.tx && cx <= q.tx + q.w); if (!p) return false;
  const c = cx - p.tx, rw = p.w - c;
  if (c < 7 || rw < 7) return false;
  knife.x = cx; knife.t = 0;
  cuts++; hud(); if (cuts === 1) hint('');
  crunch(); vib(8);
  spawnCrumbs(cx);
  const L = { x: p.x, tx: p.tx - 3, w: c, s0: p.s0 }, R = { x: p.x + c, tx: p.tx + c + 7, w: rw - 0, s0: p.s0 + c };
  pieces.splice(pieces.indexOf(p), 1, L, R);
  // 太薄的一块：倒下去掉落
  for (const q of [L, R]) if (q.w <= RELEASE) release(q);
  if (!pieces.length) doneTimer = .75;
  dirty = true;
  return true;
}
function release(q) {
  pieces.splice(pieces.indexOf(q), 1);
  q.vy = rand(-40, 20); q.rot = 0; q.vr = (q.tx < BW / 2 + X0 ? -1 : 1) * rand(.7, 1.5); q.t = 0; q.dir = Math.random() < .5 ? 1 : -1;
  falls.push(q);
}
function spawnCrumbs(cx) {
  const cols = soap.crumb;
  for (let i = 0; i < 12; i++) crumbs.push({ x: cx + rand(-4, 4), y: YT + rand(-DB * .6, SH * .5), vx: rand(-130, 130), vy: rand(-260, -40), r: rand(1.6, 4.2), rot: rand(0, 6), vr: rand(-9, 9), col: cols[(Math.random() * cols.length) | 0], t: 0, floor: YT + SH + rand(-6, 22) });
  for (let i = 0; i < 2; i++) curls.push({ x: cx + rand(-5, 5), y: YT + rand(0, SH * .4), vx: rand(-60, 60), vy: rand(-120, -30), rot: rand(0, 6), vr: rand(-4, 4), s: rand(9, 16), t: 0, col: cols[1] });
}

/* ---- 输入 ---- */
function cutPath(a, b) {
  // 从 a 到 b 每隔 RELEASE*.9 切一刀（最多 6 刀），保证划得快也是一片片薄片
  const step = RELEASE * .9, dist = Math.abs(b - a); if (dist < step) return;
  const dir = Math.sign(b - a), n = Math.min(6, Math.floor(dist / step));
  for (let i = 1; i <= n; i++) { const x = a + dir * step * i; cutAt(x); lastCutX = x; }
}
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); initAudio(); try { cv.setPointerCapture(e.pointerId); } catch (er) {}
  const p = ptr(e); down = true; knife.x = clamp(p.x, X0, X0 + BW + KX);
  lastCutX = p.x; cutAt(p.x) || cutAt(clamp(p.x, X0 + 8, X0 + BW + KX - 8)); lastCutX = p.x;
});
cv.addEventListener('pointermove', e => {
  const p = ptr(e); if (!down) { knife.x = lerp(knife.x, p.x, .6); dirty = true; return; }
  knife.x = p.x; if (lastCutX != null) cutPath(lastCutX, p.x);
});
const up = () => { down = false; lastCutX = null; };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('contextmenu', e => e.preventDefault());

function onResize() { layout(); boardBG = makeBoard(); if (soap) { soap.front = pattern(BW, SH, soap, 11 + soapNo * 7); soap.top = pattern(BW, DB, soap, 31 + soapNo * 5); pieces = [{ x: X0, tx: X0, w: BW, s0: 0 }]; falls = []; } }
function onLang() { if (soap) $('lvl').textContent = tr('lvl', { n: soapNo, name: tr(soap.key) }); hud(); const h = $('hint'); if (h.dataset.k) h.textContent = tr(h.dataset.k); }

function update(dt) {
  let act = false;
  for (const p of pieces) { if (Math.abs(p.x - p.tx) > .3) { p.x = lerp(p.x, p.tx, 1 - Math.pow(.0005, dt)); act = true; } }
  for (const f of falls) { f.t += dt; f.vy += 1500 * dt; f.y = (f.y || 0) + f.vy * dt; f.rot += f.vr * dt; act = true; }
  falls = falls.filter(f => f.t < .8);
  for (const c of crumbs) { c.t += dt; c.vy += 1100 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt; if (c.y > c.floor) { c.y = c.floor; c.vy *= -.25; c.vx *= .5; c.vr *= .4; } act = true; }
  crumbs = crumbs.filter(c => c.t < 1.5);
  for (const c of curls) { c.t += dt; c.vy += 400 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt; act = true; }
  curls = curls.filter(c => c.t < 1.1);
  if (knife.t < 1) { knife.t = Math.min(1, knife.t + dt * 5.5); act = true; }
  if (enter) { enter.t += dt * 1.8; act = true; if (enter.t >= 1) enter = null; }
  if (doneTimer > 0) { doneTimer -= dt; act = true; if (doneTimer <= 0 && !falls.length) { toast(tr('sc.done')); [660, 880, 1320].forEach((f, i) => tone('sine', f, f * 1.003, .45, .14, i * .08)); setTimeout(() => newSoap(true), 600); doneTimer = -1; } else if (doneTimer <= 0) doneTimer = .1; }
  return act;
}

/* ---- 绘制 ---- */
function piecePath(x, y, w) { return { x, y, w }; }
function drawPiece(p, oy, alpha, rot) {
  const x = p.x, w = p.w, y = YT + oy, H = SH, D = DB, kx = KX;
  ctx.save(); ctx.globalAlpha = alpha;
  if (rot) { const px = rot > 0 ? x + w : x, py = y + H; ctx.translate(px, py); ctx.rotate(rot); ctx.translate(-px, -py); }
  // 右侧面
  const sg = ctx.createLinearGradient(x + w, 0, x + w + kx, 0); sg.addColorStop(0, shade(soap.dark, .0)); sg.addColorStop(1, shade(soap.dark, -.12));
  ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w + kx, y - D); ctx.lineTo(x + w + kx, y - D + H); ctx.lineTo(x + w, y + H); ctx.closePath(); ctx.fill();
  const sg2 = ctx.createLinearGradient(0, y - D, 0, y + H); sg2.addColorStop(0, 'rgba(255,255,255,.18)'); sg2.addColorStop(1, 'rgba(0,0,0,.12)'); ctx.fillStyle = sg2; ctx.fill();
  // 顶面（贴图按透视斜切）
  ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w + kx, y - D); ctx.lineTo(x + kx, y - D); ctx.closePath(); ctx.clip();
  ctx.transform(1, 0, kx / D, -1, x, y);
  ctx.drawImage(soap.top, p.s0 * DPR, 0, w * DPR, DB * DPR, 0, 0, w, D);
  ctx.restore();
  const tg = ctx.createLinearGradient(0, y - D, 0, y); tg.addColorStop(0, 'rgba(255,255,255,.35)'); tg.addColorStop(1, 'rgba(255,255,255,.06)');
  ctx.fillStyle = tg; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w + kx, y - D); ctx.lineTo(x + kx, y - D); ctx.closePath(); ctx.fill();
  // 正面
  ctx.drawImage(soap.front, p.s0 * DPR, 0, w * DPR, SH * DPR, x, y, w, H);
  const fg = ctx.createLinearGradient(0, y, 0, y + H); fg.addColorStop(0, 'rgba(255,255,255,.22)'); fg.addColorStop(.3, 'rgba(255,255,255,0)'); fg.addColorStop(1, 'rgba(0,0,0,.16)');
  ctx.fillStyle = fg; ctx.fillRect(x, y, w, H);
  // 光泽条 + 边缘高光
  const gl = ctx.createLinearGradient(x, 0, x + w, 0); gl.addColorStop(0, 'rgba(255,255,255,.0)'); gl.addColorStop(.12, 'rgba(255,255,255,.22)'); gl.addColorStop(.2, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(x, y + H * .1, w, H * .8);
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y + .7); ctx.lineTo(x + w, y + .7); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.beginPath(); ctx.moveTo(x + .7, y); ctx.lineTo(x + .7, y + H); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,.14)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w, y + H); ctx.stroke();
  ctx.restore();
}
function shade(hex, a) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const f = v => Math.round(clamp(a < 0 ? v * (1 + a) : v + (255 - v) * a, 0, 255)); return `rgb(${f(r)},${f(g)},${f(b)})`; }
function drawKnife() {
  const t = knife.t, hover = SH * 1.5;
  // 下落 0→.35 快速切下，之后抬起
  const dn = t < .3 ? smooth(0, .3, t) : 1 - smooth(.3, 1, t);
  const ye = YT - hover * (1 - dn) * .9 + (SH + 8) * dn * 1 - (1 - dn) * 6;
  const cx = knife.x, D = DB, kd = KD, Lb = D * 1.7, Hk = SH * .95;
  const A = { x: cx, y: ye }, B = { x: cx + kd * Lb, y: ye - Lb };
  ctx.save(); ctx.globalAlpha = (enter ? .3 : 1) * (soap && pieces.length ? 1 : .0);
  // 影子
  ctx.fillStyle = 'rgba(40,20,0,.18)'; ctx.beginPath(); ctx.ellipse(cx + kd * Lb * .4, YT + SH + 6, 6 + 22 * (1 - dn), 3, 0, 0, PI * 2); ctx.fill();
  // 刀身
  const bg = ctx.createLinearGradient(0, ye - Hk, 0, ye); bg.addColorStop(0, '#8d949b'); bg.addColorStop(.55, '#d4d9de'); bg.addColorStop(.92, '#f4f7fa'); bg.addColorStop(1, '#ffffff');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(B.x, B.y - Hk); ctx.lineTo(A.x, A.y - Hk); ctx.closePath(); ctx.fill();
  const sh = ctx.createLinearGradient(A.x, 0, B.x, 0); sh.addColorStop(0, 'rgba(255,255,255,.55)'); sh.addColorStop(.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.18)'); ctx.fillStyle = sh; ctx.fill();
  ctx.strokeStyle = 'rgba(60,70,80,.55)'; ctx.lineWidth = 1; ctx.stroke();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();           // 刃口
  ctx.strokeStyle = 'rgba(70,80,90,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(A.x, A.y - Hk); ctx.lineTo(B.x, B.y - Hk); ctx.stroke();   // 刀背
  // 把手（沿进深方向接在刀背后端）
  const hl = D * 1.15, th = Hk * .34, hx = B.x, hy = B.y - Hk * .08;
  const hg = ctx.createLinearGradient(0, hy - th, 0, hy); hg.addColorStop(0, '#8a5530'); hg.addColorStop(.5, '#b8794a'); hg.addColorStop(1, '#6b3f22');
  ctx.fillStyle = hg; ctx.beginPath(); ctx.moveTo(hx - kd * 4, hy + 4); ctx.lineTo(hx + kd * hl, hy - hl + 4); ctx.lineTo(hx + kd * hl, hy - hl - th + 4); ctx.lineTo(hx - kd * 4, hy - th + 4); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.stroke();
  ctx.fillStyle = '#d9c9a8'; for (const f of [.28, .7]) { ctx.beginPath(); ctx.arc(hx + kd * hl * f, hy - hl * f - th * .45 + 4, 2.4, 0, PI * 2); ctx.fill(); }
  ctx.restore();
}
function render() {
  if (!CW || !soap) return;
  ctx.clearRect(0, 0, CW, CH);
  ctx.drawImage(boardBG, 0, 0, CW, CH);
  const eo = enter ? -(1 - easeOutBounce(clamp(enter.t, 0, 1))) * CH * .5 : 0;
  // 影子
  for (const p of pieces) {
    const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    ctx.save(); ctx.translate(p.x + p.w / 2 + KX * .5, YT + SH + 4 + (eo ? eo * .3 : 0)); ctx.scale((p.w + KX) / 2 + 12, 14);
    sg.addColorStop(0, 'rgba(50,25,5,.42)'); sg.addColorStop(1, 'rgba(50,25,5,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, 1, 0, PI * 2); ctx.fill(); ctx.restore();
  }
  // 地上的碎屑
  for (const c of crumbs) { ctx.save(); ctx.globalAlpha = Math.min(1, (1.5 - c.t) * 1.6); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.fillStyle = c.col; ctx.fillRect(-c.r, -c.r * .7, c.r * 2, c.r * 1.4); ctx.restore(); }
  for (const p of pieces) drawPiece(p, eo, 1, 0);
  for (const f of falls) drawPiece(f, f.y || 0, 1 - smooth(.35, .8, f.t), f.rot * f.dir);
  // 卷曲的皂花
  for (const c of curls) {
    ctx.save(); ctx.globalAlpha = 1 - smooth(.5, 1.1, c.t); ctx.translate(c.x, c.y); ctx.rotate(c.rot); ctx.strokeStyle = c.col; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, 0, c.s * .5, .3, 4.6); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(-.5, -.5, c.s * .5, 3.4, 4.6); ctx.stroke(); ctx.restore();
  }
  if (pieces.length || enter) drawKnife();
}
function easeOutBounce(t) { const n1 = 7.5625, d1 = 2.75; if (t < 1 / d1) return n1 * t * t; if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + .75; if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + .9375; return n1 * (t -= 2.625 / d1) * t + .984375; }

function boot() { layout(); boardBG = makeBoard(); newSoap(false); hud(); hint('sc.hint', 6000); }


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: cv, t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'soap-cutting',
  overlay: (x, W, H, txt) => {
    txt($('lvl').textContent, 12, 12, 15, '#4a2f1a');
    txt($('score').textContent, 12, 34, 20, '#d9772b');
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
