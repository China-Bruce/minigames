/* 洗猪 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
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
try { sndOn = localStorage.getItem('mp_snd') !== '0'; vibOn = localStorage.getItem('mp_vib') !== '0'; } catch (e) {}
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
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; try { localStorage.setItem('mp_snd', sndOn ? '1' : '0'); } catch (e) {} initAudio(); if (master) master.gain.value = sndOn ? .85 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; try { localStorage.setItem('mp_vib', vibOn ? '1' : '0'); } catch (e) {} if (vibOn) vib(20); syncBtns(); });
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

/* ---------- 洗猪：按住用水枪冲泥巴，泥一点点冲掉，小猪说谢谢 ---------- */
const MW = 320, MH = 180, PIG_AR = 618 / 1100;
const NAMES = ['mp.n1', 'mp.n2', 'mp.n3', 'mp.n4', 'mp.n5'];
let PX = 0, PY = 0, PW = 0, PH = 0, SC = 1, NZ = { x: 0, y: 0 };
let pigImg = null, sil = null, ready = false, bgCv = null, LC = null, lctx = null, detail = null;
let mud = [null, null], wet = [null, null], tex = null, init0 = [1, 1], rem = [1, 1];
let MC = null, MCx = null, mudCv = null, mudX = null, mudData = null, wetCv = null, wetX = null, wetData = null;
let washNo = 0, side = 0, flip = null, phase = 'play', t0 = 0, tDone = 0, resShown = false, clock = 0;
let spray = false, T = { x: 0, y: 0 }, onPig = false, shake = 0, oinkCd = 0, lastTouch = null;
let drops = [], mist = [], sparks = [], stars = [];
let jetG = null, hitG = null, wetDirty = true, mudDirty = true, idleT = 0, hinted = false, flipHinted = false;
const G = {
  get progress() { return progress(); }, get side() { return side; }, get phase() { return phase; }, get ready() { return ready; },
  get washNo() { return washNo; }, get rem() { return rem.slice(); }, get init() { return init0.slice(); },
  clean: s => { if (!ready) return; for (const k of s == null ? [0, 1] : [s]) { mud[k].fill(0); rem[k] = 0; } mudDirty = true; checkDone(); },
  rect: () => ({ x: PX, y: PY, w: PW, h: PH }),
  aim: (x, y) => { T.x = x; T.y = y; }, spray: v => { spray = !!v; },
};
window.__game.G = G;

/* ---------- 噪声 ---------- */
let SEED = 1;
const hash = (x, y) => { let h = (x * 374761393 + y * 668265263 + SEED * 1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
function vnoise(x, y) { const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy); return lerp(lerp(hash(ix, iy), hash(ix + 1, iy), u), lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), u), v); }
const fbm = (x, y) => vnoise(x, y) * .55 + vnoise(x * 2.1, y * 2.1) * .3 + vnoise(x * 4.3, y * 4.3) * .15;

/* ---------- 布局 ---------- */
function layout() {
  PW = Math.min(CW * .98, CH * .62 / PIG_AR * .98); PH = PW * PIG_AR; PX = (CW - PW) / 2; PY = CH * .5 - PH * .5; SC = PW / MW;
  NZ = { x: CW * .62, y: CH - 56 };
}
function makeBG() {
  const c = document.createElement('canvas'); c.width = Math.round(CW * DPR); c.height = Math.round(CH * DPR);
  const x = c.getContext('2d'); x.scale(DPR, DPR);
  const hz = CH * .56;
  const sky = x.createLinearGradient(0, 0, 0, hz); sky.addColorStop(0, '#9fd3f2'); sky.addColorStop(1, '#e9f6ee'); x.fillStyle = sky; x.fillRect(0, 0, CW, hz + 2);
  // 远处的小山
  x.fillStyle = '#b7dca3'; x.beginPath(); x.moveTo(0, hz); for (let i = 0; i <= 12; i++) x.lineTo(CW * i / 12, hz - 26 - Math.sin(i * 1.3) * 12 - (i % 3) * 5); x.lineTo(CW, hz); x.closePath(); x.fill();
  // 木栅栏
  const fy = hz - 52, fh = 62;
  for (let px = 4; px < CW; px += 30) { const g = x.createLinearGradient(px, 0, px + 22, 0); g.addColorStop(0, '#d9b98a'); g.addColorStop(1, '#b8946a'); x.fillStyle = g; x.beginPath(); x.moveTo(px, fy + 8); x.lineTo(px + 11, fy); x.lineTo(px + 22, fy + 8); x.lineTo(px + 22, fy + fh); x.lineTo(px, fy + fh); x.closePath(); x.fill(); }
  x.fillStyle = '#a88459'; x.fillRect(0, fy + 20, CW, 7); x.fillRect(0, fy + 42, CW, 7);
  x.fillStyle = 'rgba(255,255,255,.18)'; x.fillRect(0, fy + 20, CW, 2); x.fillRect(0, fy + 42, CW, 2);
  // 草地
  const gr = x.createLinearGradient(0, hz, 0, CH); gr.addColorStop(0, '#9ccb73'); gr.addColorStop(1, '#6e9f4c'); x.fillStyle = gr; x.fillRect(0, hz, CW, CH - hz);
  for (let i = 0; i < CW * (CH - hz) / 90; i++) { x.strokeStyle = Math.random() < .5 ? 'rgba(255,255,255,.08)' : 'rgba(30,70,20,.13)'; x.lineWidth = 1; const gx = Math.random() * CW, gy = hz + Math.random() * (CH - hz); x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + rand(-2, 2), gy - rand(3, 8)); x.stroke(); }
  // 泥坑
  const mp = x.createRadialGradient(CW / 2, PY + PH * .97, 6, CW / 2, PY + PH * .97, PW * .62);
  mp.addColorStop(0, 'rgba(92,62,36,.9)'); mp.addColorStop(.7, 'rgba(110,76,44,.75)'); mp.addColorStop(1, 'rgba(110,76,44,0)');
  x.save(); x.translate(0, PY + PH * .97); x.scale(1, .16); x.translate(0, -(PY + PH * .97)); x.fillStyle = mp; x.beginPath(); x.arc(CW / 2, PY + PH * .97, PW * .62, 0, PI * 2); x.fill(); x.restore();
  return c;
}

/* ---------- 泥巴地图 ---------- */
function newPig() {
  washNo++; SEED = 7 + washNo * 131; side = 0; flip = null; phase = 'play'; resShown = false; t0 = clock; drops = []; mist = []; sparks = []; stars = [];
  $('result').classList.remove('show');
  for (let s = 0; s < 2; s++) {
    const a = new Float32Array(MW * MH); SEED = 7 + washNo * 131 + s * 17; let n = 0;
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      const i = y * MW + x; if (!sil[i]) continue;
      const u = x / MW, v = y / MH, base = .3 + .85 * smooth(.3, .95, v);
      let m = base + (fbm(x * .045, y * .045) - .5) * 1.7;
      m -= .5 * (1 - smooth(.3, .62, v)); m -= .45 * (1 - smooth(.12, .3, u));
      const ex = u - .147, ey = v - .165; if (ex * ex * 3 + ey * ey * 8 < .004) m = 0;     // 眼睛周围留干净
      a[i] = m > .1 ? clamp(m, 0, 1.5) : 0; if (a[i] > .1) n++;
    }
    mud[s] = a; wet[s] = new Float32Array(MW * MH); init0[s] = Math.max(1, n); rem[s] = n;
  }
  if (!tex) { tex = new Float32Array(MW * MH); SEED = 99; for (let i = 0; i < tex.length; i++) { const x = i % MW, y = (i / MW) | 0; tex[i] = fbm(x * .22, y * .22) * .6 + hash(x, y) * .4; } }
  mudDirty = wetDirty = true;
  $('lvl').textContent = tr('lvl', { n: washNo, name: tr(NAMES[(washNo - 1) % NAMES.length]) }); hud();
  dirty = true;
}
const progress = () => ready ? 1 - (rem[0] + rem[1]) / (init0[0] + init0[1]) : 0;
function hud() { $('score').innerHTML = tr('score', { s: '<b>' + Math.floor(Math.min(100, progress() * 100 + (phase === 'done' ? 100 : 0))) + '</b>' }); }

/* ---------- 冲洗 ---------- */
function toGrid(px, py) { let gx = (px - PX) / PW * MW; const gy = (py - PY) / PH * MH; if (side) gx = MW - gx; return { gx, gy }; }
function washAt(px, py, dt) {
  const { gx, gy } = toGrid(px, py), R = Math.max(9, PW * .075 / SC), R2 = R * R;
  const m = mud[side], w = wet[side];
  const x0 = Math.max(0, Math.floor(gx - R)), x1 = Math.min(MW - 1, Math.ceil(gx + R)), y0 = Math.max(0, Math.floor(gy - R)), y1 = Math.min(MH - 1, Math.ceil(gy + R));
  let removed = 0, hitPig = false;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const d2 = (x - gx) ** 2 + (y - gy) ** 2; if (d2 > R2) continue; const i = y * MW + x; if (!sil[i]) continue;
    hitPig = true; const f = 1 - Math.sqrt(d2) / R, ff = .45 + .55 * f;
    w[i] = Math.min(1, w[i] + dt * 7 * f);
    if (m[i] > 0) {
      const before = m[i], rate = 4.2 / (1 + before * .7);
      m[i] = Math.max(0, before - rate * dt * ff * (.7 + .6 * tex[i]));
      removed += before - m[i];
      if (before > .1 && m[i] <= .1) { rem[side]--; m[i] = 0; }
    }
  }
  if (hitPig) { wetDirty = true; if (removed > 0) mudDirty = true; }
  return { hitPig, removed };
}
function checkDone() {
  if (phase !== 'play' || progress() < .97) return;
  phase = 'done'; tDone = clock; for (const s of [0, 1]) { mud[s].fill(0); rem[s] = 0; } mudDirty = true; spray = false; setJet(0, 0);
  hud(); toast(tr('mp.thanks'));
  // 开心的叫声 + 闪亮铃声
  squeal(.8, 1.1); setTimeout(() => oink(1.3), 380);
  [1047, 1319, 1568, 2093].forEach((f, i) => tone('sine', f, f * 1.003, .6, .12, .15 + i * .1));
  for (let i = 0; i < 40; i++) stars.push({ x: PX + rand(.05, .95) * PW, y: PY + rand(.05, .95) * PH, t: -rand(0, 1.4), s: rand(5, 11) });
  vib([20, 40, 20]);
}
function showResult() {
  const sec = Math.max(1, Math.round((tDone - t0)));
  $('resT').textContent = tr('mp.done'); $('resTxt').innerHTML = tr('mp.res', { s: '<b>' + sec + '</b>' });
  $('result').classList.add('show'); resShown = true; dirty = true; G.sec = sec;
}

/* ---------- 声音 ---------- */
function onAudio() {
  const mk = (type, f, q, vol) => { const s = AC.createBufferSource(); s.buffer = noiseBuf; s.loop = true; const fl = AC.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = AC.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(master); s.start(); return { g, fl, vol }; };
  jetG = mk('bandpass', 2800, .6, .22); hitG = mk('lowpass', 900, .7, .5);
}
function setJet(a, b) { if (!AC || !jetG) return; const t = AC.currentTime; jetG.g.gain.setTargetAtTime(a * jetG.vol, t, .05); hitG.g.gain.setTargetAtTime(b * hitG.vol, t, .08); }
function vowel(f0a, f0b, dur, vol, f1, f2, vib) {
  if (!AC) return; const t = AC.currentTime, o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0a, t); o.frequency.exponentialRampToValueAtTime(f0b, t + dur);
  const g = AC.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  if (vib) { const l = AC.createOscillator(), lg = AC.createGain(); l.frequency.value = vib; lg.gain.value = vol * .6; l.connect(lg); lg.connect(g.gain); l.start(t); l.stop(t + dur + .05); }
  for (const f of [f1, f2]) { const b = AC.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 4; const bg = AC.createGain(); bg.gain.value = f === f1 ? 1 : .6; o.connect(b); b.connect(bg); bg.connect(g); }
  g.connect(master); o.start(t); o.stop(t + dur + .05);
}
const oink = (k = 1) => { vowel(170 * k, 105 * k, .26, .5, 520, 1250, 26); noise(.1, .08, 'bandpass', 1500, 700, 2); };
const squeal = (a = 1, k = 1) => { vowel(520 * k, 980 * k, .16, .32 * a, 900, 2300, 0); setTimeout(() => vowel(980 * k, 640 * k, .24, .3 * a, 850, 2200, 0), 150); };

/* ---------- 输入 ---------- */
function target(p, touch) { T.x = p.x; T.y = p.y - (touch ? 46 : 0); }
const touches = new Set();
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); initAudio();
  if (e.pointerType === 'mouse' && e.button === 2) { doFlip(); return; }
  touches.add(e.pointerId); if (touches.size >= 2) { doFlip(); return; }
  if (phase !== 'play' || !ready) return;
  try { cv.setPointerCapture(e.pointerId); } catch (er) {}
  spray = true; lastTouch = e.pointerType !== 'mouse'; target(ptr(e), lastTouch); hint(''); hinted = true; idleT = 0; dirty = true;
});
cv.addEventListener('pointermove', e => { const p = ptr(e); if (spray || e.pointerType === 'mouse') target(p, e.pointerType !== 'mouse'); dirty = true; });
const upH = e => { touches.delete(e.pointerId); if (!touches.size) { spray = false; setJet(0, 0); } };
cv.addEventListener('pointerup', upH); cv.addEventListener('pointercancel', upH);
cv.addEventListener('contextmenu', e => e.preventDefault());
function doFlip() { if (flip || phase !== 'play') return; flip = { t: 0, done: false }; spray = false; setJet(0, 0); tone('sine', 380, 520, .12, .12); noise(.12, .12, 'bandpass', 1200, 2400, 1); }
$('btnFlip').addEventListener('click', () => { initAudio(); doFlip(); });
$('btnAgain').addEventListener('click', () => { initAudio(); newPig(); });
$('btnShare2').addEventListener('click', () => { if (window.Site) Site.share({ title: tr('name'), text: tr('share.score', { s: 100 }), url: Site.shareUrlFor('games/mud-pig-wash/') }); });

function onResize() {
  layout(); bgCv = makeBG();
  const w = Math.round(PW * DPR), h = Math.round(PH * DPR);
  LC = document.createElement('canvas'); LC.width = w; LC.height = h; lctx = LC.getContext('2d');
  // 细颗粒：让泥巴有颗粒感
  detail = document.createElement('canvas'); detail.width = w; detail.height = h; const x = detail.getContext('2d'); SEED = 5;
  for (let i = 0; i < w * h / 40; i++) { x.fillStyle = Math.random() < .5 ? 'rgba(255,230,190,.25)' : 'rgba(20,8,0,.25)'; x.fillRect(Math.random() * w, Math.random() * h, (1 + Math.random() * 3) * DPR, (1 + Math.random() * 3) * DPR); }
  mudDirty = wetDirty = true;
}
function onLang() { if (washNo) $('lvl').textContent = tr('lvl', { n: washNo, name: tr(NAMES[(washNo - 1) % NAMES.length]) }); hud(); const h = $('hint'); if (h.dataset.k) h.textContent = tr(h.dataset.k); if (resShown) { $('resT').textContent = tr('mp.done'); $('resTxt').innerHTML = tr('mp.res', { s: '<b>' + (G.sec || 1) + '</b>' }); } }

/* ---------- 更新 ---------- */
function update(dt) {
  clock += dt; let act = false;
  if (!ready) return false;
  if (flip) { flip.t += dt * 2.2; if (flip.t >= .5 && !flip.done) { flip.done = true; side = 1 - side; mudDirty = wetDirty = true; } if (flip.t >= 1) flip = null; act = true; }
  // 水枪
  let hit = null;
  if (spray && phase === 'play' && !flip) {
    act = true; hit = washAt(T.x, T.y, dt); onPig = hit.hitPig; idleT = 0;
    setJet(1, onPig ? 1 : .35);
    // 水花 / 泥点
    for (let i = 0; i < 3; i++) { const a = rand(-PI, 0) + rand(-.4, .4), v = rand(90, 260); mist.push({ x: T.x + rand(-6, 6), y: T.y + rand(-4, 4), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, t: 0, r: rand(1.2, 3.2), mud: hit.removed > 0 && Math.random() < .55 }); }
    if (onPig) { shake = Math.min(1, shake + dt * 5); oinkCd -= dt; const face = (T.x - PX) / PW; const fy = (T.y - PY) / PH; const isFace = (side ? 1 - face : face) < .3 && fy < .5;
      if (oinkCd <= 0) { oinkCd = rand(1.2, 2.2); if (isFace) squeal(.8, rand(.9, 1.15)); else oink(rand(.9, 1.2)); } }
    if (hit.removed > 0 && Math.random() < .5) drops.push({ x: T.x + rand(-10, 10), y: T.y, vy: rand(20, 80), t: 0, r: rand(1.5, 3.5) });
    if (progress() > .9) { for (let s = 0; s < 2; s++) { const m = mud[s]; for (let i = 0; i < m.length; i++) if (m[i] > 0) { m[i] -= dt * .6; if (m[i] <= .1) { m[i] = 0; rem[s]--; } } } mudDirty = true; }
    hud(); checkDone();
    if (!flipHinted && rem[side] < init0[side] * .1 && rem[1 - side] > init0[1 - side] * .5) { flipHinted = true; hint('mp.flip.hint', 5000); }
  } else {
    if (shake > 0) { shake = Math.max(0, shake - dt * 3); act = true; }
    if (phase === 'play' && !hinted) { idleT += dt; }
  }
  // 持续的“快完了”：剩下的小泥点自己冲掉
  if (phase === 'play' && !spray && progress() > .93) { for (let s = 0; s < 2; s++) { const m = mud[s]; for (let i = 0; i < m.length; i++) if (m[i] > 0) { m[i] -= dt * .5; if (m[i] <= .1) { m[i] = 0; rem[s]--; } } } mudDirty = true; hud(); checkDone(); act = true; }
  // 湿度慢慢干
  if (!spray) { const w = wet[side]; if (w && !G._dry) { let any = false; for (let i = 0; i < w.length; i++) if (w[i] > 0) { w[i] = Math.max(0, w[i] - dt * .035); any = true; } if (any) { wetDirty = true; act = true; } } }
  for (const q of mist) { q.t += dt * 1.8; q.vy += 700 * dt; q.x += q.vx * dt; q.y += q.vy * dt; act = true; } mist = mist.filter(q => q.t < 1);
  for (const d of drops) { d.t += dt * .9; d.vy += 900 * dt; d.y += d.vy * dt; act = true; } drops = drops.filter(d => d.t < 1 && d.y < CH);
  for (const s of stars) { s.t += dt; act = true; } stars = stars.filter(s => s.t < 1.4);
  if (phase === 'done') { act = true; if (!resShown && clock - tDone > 2.2) showResult(); }
  if (phase === 'play' && !spray && idleT > 4 && !$('hint').classList.contains('show')) { hint('mp.hint', 4000); idleT = -8; }
  return act || spray;
}

/* ---------- 绘制 ---------- */
function paintMud() {
  const s = side;
  if (!mudCv) { mudCv = document.createElement('canvas'); mudCv.width = MW; mudCv.height = MH; mudX = mudCv.getContext('2d'); mudData = mudX.createImageData(MW, MH); wetCv = document.createElement('canvas'); wetCv.width = MW; wetCv.height = MH; wetX = wetCv.getContext('2d'); wetData = wetX.createImageData(MW, MH); }
  const m = mud[s], w = wet[s], md = mudData.data, wd = wetData.data;
  if (mudDirty) {
    for (let i = 0; i < m.length; i++) {
      const a = m[i], o = i * 4;
      if (a <= .04) { md[o + 3] = 0; continue; }
      const k = tex[i], wt = Math.min(1, w[i] * 1.2 + .15), thick = Math.min(1, a / 1.1);
      // 干泥偏浅黄褐，湿泥偏深巧克力色；厚的地方更深
      const r = lerp(156, 74, wt) - thick * 18 + (k - .5) * 34, g = lerp(116, 49, wt) - thick * 14 + (k - .5) * 26, b = lerp(78, 30, wt) - thick * 10 + (k - .5) * 18;
      md[o] = r; md[o + 1] = g; md[o + 2] = b; md[o + 3] = 255 * smooth(.05, .24, a);
    }
    mudX.putImageData(mudData, 0, 0); mudDirty = false;
  }
  if (wetDirty) {
    for (let i = 0; i < w.length; i++) {
      const o = i * 4, v = w[i];
      if (v <= .01 || !sil[i]) { wd[o + 3] = 0; continue; }
      const glint = tex[i] > .72 ? (tex[i] - .72) * 3.5 : 0;
      wd[o] = 255 - glint * 20; wd[o + 1] = 232 - (1 - glint) * 120; wd[o + 2] = 238 - (1 - glint) * 100; wd[o + 3] = 255 * v * (.14 + glint * .55);
    }
    wetX.putImageData(wetData, 0, 0); wetDirty = false;
  }
  // 合成：小猪 + 湿润 + 泥巴 + 颗粒，最后用小猪轮廓裁掉溢出
  const W = LC.width, H = LC.height;
  lctx.clearRect(0, 0, W, H); lctx.globalCompositeOperation = 'source-over'; lctx.imageSmoothingEnabled = true;
  lctx.drawImage(pigImg, 0, 0, W, H);
  lctx.drawImage(wetCv, 0, 0, W, H);
  if (!MC || MC.width !== W || MC.height !== H) { MC = document.createElement('canvas'); MC.width = W; MC.height = H; MCx = MC.getContext('2d'); }
  MCx.globalCompositeOperation = 'source-over'; MCx.clearRect(0, 0, W, H); MCx.drawImage(mudCv, 0, 0, W, H);
  MCx.globalCompositeOperation = 'source-atop'; MCx.globalAlpha = .45; MCx.drawImage(detail, 0, 0, W, H); MCx.globalAlpha = 1;
  lctx.drawImage(MC, 0, 0, W, H);
  lctx.globalCompositeOperation = 'destination-in'; lctx.drawImage(pigImg, 0, 0, W, H); lctx.globalCompositeOperation = 'source-over';
}
function drawNozzle() {
  const ang = Math.atan2(T.y - NZ.y, T.x - NZ.x), a = spray ? ang : Math.atan2(-1, -.3);
  const tx = NZ.x, ty = NZ.y;
  // 软管
  ctx.save(); ctx.lineCap = 'round';
  const hx = tx + 90, hy = ty + 70; ctx.strokeStyle = '#1f6b3c'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(tx - Math.cos(a) * 44, ty - Math.sin(a) * 44 + 4); ctx.bezierCurveTo(hx - 40, ty + 20, hx, hy - 30, hx + 30, CH + 30); ctx.stroke();
  ctx.strokeStyle = '#3bb06a'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.translate(tx, ty); ctx.rotate(a);
  // 枪身
  const bg = ctx.createLinearGradient(0, -12, 0, 12); bg.addColorStop(0, '#6fd48e'); bg.addColorStop(.5, '#2f9a58'); bg.addColorStop(1, '#1d6b3b');
  ctx.fillStyle = bg; rr(-58, -11, 46, 22, 9); ctx.fill();
  const mg = ctx.createLinearGradient(0, -9, 0, 9); mg.addColorStop(0, '#f6e7a8'); mg.addColorStop(.5, '#d6a93a'); mg.addColorStop(1, '#8c6a14');
  ctx.fillStyle = mg; ctx.beginPath(); ctx.moveTo(-14, -9); ctx.lineTo(-2, -5); ctx.lineTo(-2, 5); ctx.lineTo(-14, 9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b8bec4'; rr(-4, -6, 8, 12, 3); ctx.fill();
  // 握把 + 扳机
  ctx.fillStyle = '#cfd5da'; rr(-34, 10, 6, 14, 3); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.4)'; rr(-52, -9, 34, 3, 1.5); ctx.fill();
  ctx.restore();
}
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawStream() {
  const sx = NZ.x, sy = NZ.y, ex = T.x, ey = T.y, d = hyp(ex - sx, ey - sy), cx = (sx + ex) / 2, cy = Math.min(sy, ey) - d * .18 - 12;
  const pts = []; for (let i = 0; i <= 28; i++) { const u = i / 28, wob = Math.sin(clock * 40 + i * .7) * 1.2 * u; pts.push([(1 - u) * (1 - u) * sx + 2 * u * (1 - u) * cx + u * u * ex + wob, (1 - u) * (1 - u) * sy + 2 * u * (1 - u) * cy + u * u * ey]); }
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts) ctx.lineTo(p[0], p[1]); };
  path(); ctx.strokeStyle = 'rgba(150,210,250,.28)'; ctx.lineWidth = 14; ctx.stroke();
  path(); ctx.strokeStyle = 'rgba(190,230,255,.55)'; ctx.lineWidth = 8; ctx.stroke();
  path(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3.2; ctx.setLineDash([14, 9]); ctx.lineDashOffset = -clock * 260; ctx.stroke();
  ctx.restore();
  // 落点的水雾
  const g = ctx.createRadialGradient(ex, ey, 2, ex, ey, 34); g.addColorStop(0, 'rgba(255,255,255,.65)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, 34, 0, PI * 2); ctx.fill();
}
function drawStar(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = '#fffbe0'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .25 : s; const an = i * PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.shadowColor = '#ffe38a'; ctx.shadowBlur = 8; ctx.fill(); ctx.restore(); }

function render() {
  if (!CW || !bgCv) return;
  ctx.clearRect(0, 0, CW, CH); ctx.drawImage(bgCv, 0, 0, CW, CH);
  if (!ready) return;
  paintMud();
  // 影子
  const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); sg.addColorStop(0, 'rgba(40,25,10,.4)'); sg.addColorStop(1, 'rgba(40,25,10,0)');
  ctx.save(); ctx.translate(CW / 2, PY + PH * .965); ctx.scale(PW * .46, PH * .05); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(0, 0, 1, 0, PI * 2); ctx.fill(); ctx.restore();
  // 小猪（翻面时水平压扁，抖动 / 开心跳）
  const fl = flip ? Math.abs(Math.cos(flip.t * PI)) : 1;
  const bounce = phase === 'done' ? Math.abs(Math.sin((clock - tDone) * 7)) * Math.max(0, 1 - (clock - tDone) / 1.6) * 16 : 0;
  const sh = shake * Math.sin(clock * 40) * 1.6, sy = -shake * Math.abs(Math.sin(clock * 20)) * 1.4 - bounce;
  ctx.save(); ctx.translate(CW / 2 + sh, PY + PH + sy); ctx.rotate(shake * Math.sin(clock * 33) * .004);
  ctx.scale((side ? -1 : 1) * fl, 1); ctx.drawImage(LC, -PW / 2, -PH, PW, PH); ctx.restore();
  // 泥点 / 水花
  for (const q of mist) { ctx.globalAlpha = 1 - q.t; ctx.fillStyle = q.mud ? '#6b4528' : 'rgba(225,244,255,.95)'; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, PI * 2); ctx.fill(); }
  for (const d of drops) { ctx.globalAlpha = 1 - d.t; ctx.fillStyle = '#74492a'; ctx.beginPath(); ctx.ellipse(d.x, d.y, d.r * .7, d.r * 1.5, 0, 0, PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
  if (spray && phase === 'play') drawStream();
  drawNozzle();
  for (const s of stars) if (s.t > 0) drawStar(s.x, s.y, s.s * Math.sin(s.t / 1.4 * PI), 1);
  ctx.globalAlpha = 1;
}

function boot() {
  layout(); bgCv = makeBG(); hud();
  pigImg = new Image(); pigImg.decoding = 'async';
  pigImg.onload = () => {
    const c = document.createElement('canvas'); c.width = MW; c.height = MH; const x = c.getContext('2d'); x.drawImage(pigImg, 0, 0, MW, MH);
    const d = x.getImageData(0, 0, MW, MH).data; sil = new Uint8Array(MW * MH); for (let i = 0; i < sil.length; i++) sil[i] = d[i * 4 + 3] > 140 ? 1 : 0;
    ready = true; onResize(); newPig(); hint('mp.hint', 7000); dirty = true;
  };
  pigImg.src = '/games/mud-pig-wash/pig.webp';
}


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: cv, t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'mud-pig-wash',
  overlay: (x, W, H, txt) => {
    txt($('lvl').textContent, 12, 12, 15, '#2f3b2a');
    txt($('score').textContent, 12, 34, 20, '#e0568a');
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
