/* 捏泡泡纸 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('bw_snd') !== '0'; vibOn = localStorage.getItem('bw_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('bw_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('bw_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* ---------- 泡泡纸：一张透明气泡膜，点按/划过就“啪”地捏破 ---------- */
const SURF = [   // 垫在气泡膜下面的纸面颜色（每张换一个）
  { key: 'bw.s1', a: '#8fc9ee', b: '#5aa6dc' }, { key: 'bw.s2', a: '#f4b6cc', b: '#e88aaa' },
  { key: 'bw.s3', a: '#ffe08a', b: '#f4c23f' }, { key: 'bw.s4', a: '#a9e6c4', b: '#62c995' },
  { key: 'bw.s5', a: '#cdb8f0', b: '#a384dc' },
];
let COLS = 6, ROWS = 12, D = 60, GX = 0, GY = 0, RY = 0;
let bubbles = [], sheetNo = 0, popped = 0, total = 0, sheetPopped = 0, left = 0;
let sprites = null, bgCv = null, bgKey = '';
let slide = null;          // 换新张动画 {t, old}
let rings = [], bits = [];
const G = { popAll: () => bubbles.forEach(b => pop(b)), get popped() { return popped; }, get left() { return left; }, get sheet() { return sheetNo; }, get bubbles() { return bubbles; } };
window.__game.G = G;

function layout() {
  const padX = 12, top = Math.max(78, CH * .105), bot = 54;
  COLS = CW < 300 ? 5 : 6;
  D = (CW - padX * 2) / (COLS + .5);
  RY = D * .87;
  const availH = CH - top - bot;
  ROWS = Math.max(4, Math.floor((availH - D) / RY) + 1);
  GX = (CW - (COLS + .5) * D) / 2 + D / 2;
  GY = top + (availH - ((ROWS - 1) * RY + D)) / 2 + D / 2;
}
const bxy = b => ({ x: GX + b.c * D + (b.r % 2 ? D / 2 : 0), y: GY + b.r * RY });

/* 预渲染：整齐的气泡 / 破掉的气泡（几种皱褶） */
function makeSprites() {
  const S = Math.ceil(D * DPR), pad = Math.ceil(S * .28), W = S + pad * 2;
  const mk = draw => { const c = document.createElement('canvas'); c.width = c.height = W; const x = c.getContext('2d'); draw(x, W / 2, S / 2); return c; };
  const out = { W, pad, S, whole: [], flat: [] };
  const whole = (x, m, R) => {
    // 落在纸面上的软阴影
    const sh = x.createRadialGradient(m + R * .12, m + R * .22, R * .55, m + R * .12, m + R * .22, R * 1.22);
    sh.addColorStop(0, 'rgba(20,30,60,.34)'); sh.addColorStop(.7, 'rgba(20,30,60,.10)'); sh.addColorStop(1, 'rgba(20,30,60,0)');
    x.fillStyle = sh; x.beginPath(); x.arc(m + R * .12, m + R * .22, R * 1.22, 0, PI * 2); x.fill();
    // 塑料本体：边缘折射偏暗、中间通透
    const g = x.createRadialGradient(m - R * .18, m - R * .22, R * .1, m, m, R);
    g.addColorStop(0, 'rgba(255,255,255,.20)'); g.addColorStop(.62, 'rgba(255,255,255,.06)'); g.addColorStop(.88, 'rgba(255,255,255,.14)'); g.addColorStop(1, 'rgba(255,255,255,.42)');
    x.fillStyle = g; x.beginPath(); x.arc(m, m, R, 0, PI * 2); x.fill();
    // 外圈焊边
    x.lineWidth = Math.max(1.5, R * .07); x.strokeStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.arc(m, m, R * .965, 0, PI * 2); x.stroke();
    x.lineWidth = Math.max(1, R * .05); x.strokeStyle = 'rgba(30,50,90,.22)'; x.beginPath(); x.arc(m, m, R * .995, 0, PI * 2); x.stroke();
    // 暗部（右下）：气泡里的空气更厚
    const dk = x.createRadialGradient(m + R * .38, m + R * .42, R * .05, m + R * .38, m + R * .42, R * .9);
    dk.addColorStop(0, 'rgba(25,45,90,.0)'); dk.addColorStop(1, 'rgba(25,45,90,.18)');
    x.save(); x.beginPath(); x.arc(m, m, R * .96, 0, PI * 2); x.clip(); x.fillStyle = dk; x.fillRect(0, 0, W, W); x.restore();
    // 高光：左上大椭圆窗光 + 小圆点 + 右下反光弧
    x.save(); x.translate(m - R * .34, m - R * .4); x.rotate(-.7);
    const hg = x.createLinearGradient(0, -R * .3, 0, R * .3); hg.addColorStop(0, 'rgba(255,255,255,.95)'); hg.addColorStop(1, 'rgba(255,255,255,.18)');
    x.fillStyle = hg; x.beginPath(); x.ellipse(0, 0, R * .36, R * .17, 0, 0, PI * 2); x.fill(); x.restore();
    x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(m - R * .08, m - R * .56, R * .06, 0, PI * 2); x.fill();
    x.lineWidth = R * .07; x.lineCap = 'round'; x.strokeStyle = 'rgba(255,255,255,.5)'; x.beginPath(); x.arc(m, m, R * .8, .25 * PI, .62 * PI); x.stroke();
  };
  const flat = (x, m, R, seed) => {
    let s = seed * 9301 + 49297; const rn = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
    // 塌下去的气泡：比较暗淡、一圈皱褶 + 放射状折痕
    x.fillStyle = 'rgba(255,255,255,.10)'; x.beginPath(); x.arc(m, m, R * .98, 0, PI * 2); x.fill();
    x.lineWidth = Math.max(1.2, R * .06); x.strokeStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.arc(m, m, R * .94, 0, PI * 2); x.stroke();
    x.strokeStyle = 'rgba(20,40,80,.16)'; x.lineWidth = Math.max(1, R * .04); x.beginPath(); x.arc(m + 1, m + 1, R * .97, 0, PI * 2); x.stroke();
    for (let i = 0; i < 6; i++) {
      const a = rn() * PI * 2, r0 = R * (.2 + rn() * .25), r1 = R * (.5 + rn() * .32), w = (rn() - .5) * 1.1;
      const px = m + Math.cos(a) * r0, py = m + Math.sin(a) * r0, qx = m + Math.cos(a + w) * r1, qy = m + Math.sin(a + w) * r1;
      x.lineWidth = Math.max(1, R * (.025 + rn() * .03)); x.lineCap = 'round';
      x.strokeStyle = 'rgba(255,255,255,.42)'; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo((px + qx) / 2 + (rn() - .5) * R * .3, (py + qy) / 2 + (rn() - .5) * R * .5, qx, qy); x.stroke();
      x.strokeStyle = 'rgba(20,40,80,.2)'; x.beginPath(); x.moveTo(px + 1, py + 1.5); x.quadraticCurveTo((px + qx) / 2 + 1, (py + qy) / 2 + 1.5, qx + 1, qy + 1.5); x.stroke();
    }
    // 塌陷后的弧形皱褶
    for (let i = 0; i < 3; i++) { const a0 = rn() * PI * 2, rr = R * (.3 + rn() * .45), sw = .7 + rn() * .9; x.lineWidth = Math.max(1.2, R * .05); x.strokeStyle = 'rgba(255,255,255,.34)'; x.beginPath(); x.arc(m, m, rr, a0, a0 + sw); x.stroke(); x.strokeStyle = 'rgba(20,40,80,.14)'; x.beginPath(); x.arc(m + 1, m + 1.4, rr, a0, a0 + sw); x.stroke(); }
    // 小破口
    x.fillStyle = 'rgba(20,40,80,.28)'; x.beginPath(); x.ellipse(m + (rn() - .5) * R * .3, m + (rn() - .5) * R * .3, R * .07, R * .035, rn() * PI, 0, PI * 2); x.fill();
  };
  out.whole = [mk((x, m, R) => whole(x, m, R * .94))];
  for (let i = 0; i < 4; i++) out.flat.push(mk((x, m, R) => flat(x, m, R * .94, i + 1)));
  return out;
}

/* 纸面 + 塑料膜底（焊缝、皱褶、反光） */
function makeBG(s) {
  const c = document.createElement('canvas'); c.width = Math.round(CW * DPR); c.height = Math.round(CH * DPR);
  const x = c.getContext('2d'); x.scale(DPR, DPR);
  const g = x.createLinearGradient(0, 0, CW * .3, CH); g.addColorStop(0, s.a); g.addColorStop(1, s.b);
  x.fillStyle = g; x.fillRect(0, 0, CW, CH);
  // 纸面细噪点
  for (let i = 0; i < CW * CH / 90; i++) { x.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,40,.05)'; x.fillRect(Math.random() * CW, Math.random() * CH, 1.2, 1.2); }
  // 塑料膜：整体更亮一点的半透明层，格子之间是平的封边
  x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, 0, CW, CH);
  // 封边小菱形压纹
  x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 1;
  for (let r = 0; r < ROWS; r++) for (let cc = 0; cc < COLS; cc++) {
    const px = GX + cc * D + (r % 2 ? D / 2 : 0), py = GY + r * RY;
    for (const [dx, dy] of [[.5, -.5 * .87 * 2 * .5], [.5, .5 * .87 * 2 * .5]]) {
      x.beginPath(); x.arc(px + dx * D, py + dy * D, D * .09, 0, PI * 2); x.stroke();
    }
  }
  // 大块塑料皱褶反光（斜向软条）
  for (let i = 0; i < 5; i++) {
    const y0 = rand(-.1, 1) * CH, w = rand(14, 40), a = rand(.04, .09);
    const lg = x.createLinearGradient(0, y0, CW, y0 - CW * .35);
    lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, `rgba(255,255,255,${a})`); lg.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = lg; x.beginPath(); x.moveTo(0, y0 - w); x.lineTo(CW, y0 - CW * .35 - w); x.lineTo(CW, y0 - CW * .35 + w); x.lineTo(0, y0 + w); x.fill();
  }
  // 四边的暗角
  const vg = x.createRadialGradient(CW / 2, CH / 2, Math.min(CW, CH) * .35, CW / 2, CH / 2, Math.max(CW, CH) * .8);
  vg.addColorStop(0, 'rgba(0,0,40,0)'); vg.addColorStop(1, 'rgba(0,0,40,.28)'); x.fillStyle = vg; x.fillRect(0, 0, CW, CH);
  return c;
}

function newSheet(anim) {
  const old = anim ? { bg: bgCv, bubbles: bubbles.map(b => ({ ...b })), t: 0 } : null;
  sheetNo++; sheetPopped = 0;
  const s = SURF[(sheetNo - 1) % SURF.length];
  bubbles = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) bubbles.push({ r, c, st: 0, t: 0, v: (Math.random() * 4) | 0, rot: Math.random() * 6.28, sx: 0 });
  left = bubbles.length;
  sprites = makeSprites(); bgCv = makeBG(s); bgKey = CW + 'x' + CH;
  slide = anim ? { t: 0, old } : null;
  $('lvl').textContent = tr('lvl', { n: sheetNo, name: tr(s.key) });
  dirty = true;
}

function hud() { $('score').innerHTML = tr('score', { s: '<b>' + popped + '</b>' }); }

/* 捏破一个气泡 */
function pop(b, gx, gy) {
  if (b.st) return false;
  b.st = 1; b.t = 0; left--; popped++; sheetPopped++; total++;
  const p = bxy(b);
  rings.push({ x: p.x, y: p.y, t: 0, R: D * .5 });
  for (let i = 0; i < 4; i++) bits.push({ x: p.x, y: p.y, vx: rand(-90, 90), vy: rand(-110, -20), t: 0, r: rand(1, 2.2) });
  // 声音：高频“啪”+ 塑料共鸣 + 低频闷响，每次音高略不同
  const k = rand(.85, 1.35);
  noise(.03, .9, 'highpass', 2400 * k, 0, .7);
  noise(.045, .55, 'bandpass', 3800 * k, 1800 * k, 5);
  tone('sine', 260 * k, 70, .07, .5);
  tone('triangle', 1500 * k, 500 * k, .035, .12);
  if (Math.random() < .35) noise(.05, .25, 'bandpass', 900 * k, 400, 3, .02);   // 偶尔带一点“吱”的余响
  vib(10);
  hud();
  if (popped === 1) hint('');
  if (!left) setTimeout(sheetDone, 420);
  dirty = true;
  return true;
}
function sheetDone() {
  // 整张捏完：一声轻轻的“叮”，换新的一张
  [880, 1175, 1480].forEach((f, i) => tone('sine', f, f * 1.004, .5, .16, i * .09));
  toast(tr('bw.done'));
  setTimeout(() => newSheet(true), 650);
}

/* 指针：按下或划过都会捏破 */
let down = false, lastP = null;
function hitAt(x, y, rad) {
  let any = false;
  const r2 = (D * rad) * (D * rad);
  for (const b of bubbles) {
    if (b.st) continue; const p = bxy(b);
    if ((p.x - x) ** 2 + (p.y - y) ** 2 <= r2) any = pop(b) || any;
  }
  return any;
}
function sweep(a, b) {
  const n = Math.max(1, Math.ceil(hyp(b.x - a.x, b.y - a.y) / (D * .3)));
  for (let i = 1; i <= n; i++) hitAt(lerp(a.x, b.x, i / n), lerp(a.y, b.y, i / n), .46);
}
cv.addEventListener('pointerdown', e => {
  if (slide && slide.t < .5) return;
  e.preventDefault(); initAudio(); down = true; try { cv.setPointerCapture(e.pointerId); } catch (er) {}
  lastP = ptr(e); hitAt(lastP.x, lastP.y, .55);
});
cv.addEventListener('pointermove', e => {
  const p = ptr(e); if (!down) { lastP = p; return; }
  if (lastP) sweep(lastP, p); lastP = p;
});
const up = () => { down = false; lastP = null; };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('contextmenu', e => e.preventDefault());

function onResize() {
  const keep = bubbles.map(b => b.st);
  layout();
  if (bubbles.length && (bubbles.length !== ROWS * COLS)) { // 尺寸变化导致行列变：保留当前张的颜色，重排
    const s = SURF[(sheetNo - 1) % SURF.length];
    bubbles = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) bubbles.push({ r, c, st: 0, t: 0, v: (Math.random() * 4) | 0, rot: Math.random() * 6.28, sx: 0 });
    left = bubbles.length; sheetPopped = 0;
  }
  if (bubbles.length) { const s = SURF[(sheetNo - 1) % SURF.length]; sprites = makeSprites(); bgCv = makeBG(s); }
}
function onLang() { const s = SURF[(sheetNo - 1) % SURF.length]; if (s) $('lvl').textContent = tr('lvl', { n: sheetNo, name: tr(s.key) }); hud(); const h = $('hint'); if (h.dataset.k) h.textContent = tr(h.dataset.k); }

function update(dt) {
  let act = false;
  if (slide) { slide.t += dt * 1.5; act = true; if (slide.t >= 1) slide = null; }
  for (const b of bubbles) if (b.st && b.t < 1) { b.t += dt * 6; act = true; }
  for (const r of rings) { r.t += dt * 4.2; act = true; } rings = rings.filter(r => r.t < 1);
  for (const q of bits) { q.t += dt * 2.6; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 520 * dt; act = true; } bits = bits.filter(q => q.t < 1);
  return act;
}

function drawSheet(bg, list, oy, alpha) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(0, oy);
  ctx.drawImage(bg, 0, 0, CW, CH);
  const SP = sprites, k = 1 / DPR;
  for (const b of list) {
    const p = bxy(b);
    let img, sc = 1;
    if (!b.st) img = SP.whole[0];
    else { img = SP.flat[b.v]; const t = Math.min(1, b.t); sc = t < .35 ? 1 + .22 * Math.sin(t / .35 * PI * .5) : lerp(1.22, 1, smooth(.35, 1, t)) * (1 - .06 * Math.sin(smooth(.35, 1, t) * PI)); }
    ctx.save(); ctx.translate(p.x, p.y);
    if (b.st) ctx.rotate(b.rot * 0);
    ctx.scale(sc, sc);
    ctx.drawImage(img, -SP.W / 2 * k, -SP.W / 2 * k, SP.W * k, SP.W * k);
    ctx.restore();
  }
  ctx.restore();
}
function render() {
  if (!CW || !bgCv) return;
  ctx.clearRect(0, 0, CW, CH);
  if (slide) {
    const t = smooth(0, 1, slide.t);
    drawSheet(slide.old.bg, slide.old.bubbles, t * CH * .35, 1 - t);
    drawSheet(bgCv, bubbles, (1 - t) * -CH * .5, t);
  } else drawSheet(bgCv, bubbles, 0, 1);
  // 破裂的冲击环 + 小碎屑
  for (const r of rings) {
    ctx.strokeStyle = `rgba(255,255,255,${.8 * (1 - r.t)})`; ctx.lineWidth = 2.2 * (1 - r.t) + .5;
    ctx.beginPath(); ctx.arc(r.x, r.y, r.R * (.5 + r.t * .9), 0, PI * 2); ctx.stroke();
  }
  for (const q of bits) { ctx.fillStyle = `rgba(255,255,255,${.85 * (1 - q.t)})`; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, PI * 2); ctx.fill(); }
}

function boot() {
  layout(); newSheet(false); hud();
  hint('bw.hint', 6000);
}


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: cv, t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'bubble-wrap',
  overlay: (x, W, H, txt) => {
    txt($('lvl').textContent, 12, 12, 15, '#243b55');
    txt($('score').textContent, 12, 34, 20, '#2f8fd8');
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
