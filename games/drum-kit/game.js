/* 架子鼓 —— three.js 3D 架子鼓。音色是真实录音采样（Karoryfer「Big Rusty Drums」，CC0），多力度层 + 轮换；
   Web Audio 低延迟播放 + 合成混响；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
(() => {
'use strict';
const TH = window.THREE;
const tr = window.PK_I18N.t;
const $ = id => document.getElementById(id);
const BASE = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*(\?.*)?$/, '');
const MANIFEST = {"bell":[["bell_2_1",0.415],["bell_4_1",0.817]],"crash2":[["crash2_4_1",0.562],["crash2_6_1",0.823]],"crash":[["crash_3_2",0.353],["crash_3_1",0.466],["crash_5_1",0.83],["crash_5_2",0.843]],"hhc":[["hhc_3_2",0.188],["hhc_3_1",0.202],["hhc_5_2",0.375],["hhc_5_1",0.42],["hhc_8_1",0.861],["hhc_8_2",0.867]],"hho":[["hho_3_2",0.328],["hho_3_1",0.335],["hho_6_1",0.802],["hho_6_2",0.881]],"hhp":[["hhp_3_1",0.434],["hhp_5_1",0.908]],"kick":[["kick_3_2",0.195],["kick_3_3",0.195],["kick_3_1",0.2],["kick_6_1",0.376],["kick_6_2",0.389],["kick_6_3",0.392],["kick_10_3",0.781],["kick_10_1",0.808],["kick_10_2",0.845]],"ride":[["ride_4_1",0.241],["ride_4_2",0.272],["ride_9_1",0.778],["ride_9_2",0.864]],"rim":[["rim_3_1",0.411],["rim_3_2",0.43],["rim_6_2",0.81],["rim_6_1",0.832]],"snare":[["snare_3_1",0.092],["snare_3_2",0.11],["snare_3_3",0.131],["snare_6_1",0.273],["snare_6_2",0.315],["snare_6_3",0.33],["snare_10_1",0.665],["snare_10_3",0.722],["snare_10_2",0.843]],"t1":[["t1_2_2",0.204],["t1_2_1",0.262],["t1_4_1",0.403],["t1_4_2",0.423],["t1_6_2",0.826],["t1_6_1",0.832]],"t2":[["t2_3_1",0.192],["t2_3_2",0.209],["t2_5_2",0.347],["t2_5_1",0.348],["t2_8_1",0.809],["t2_8_2",0.855]],"t3":[["t3_2_1",0.157],["t3_2_2",0.161],["t3_4_1",0.325],["t3_4_2",0.333],["t3_7_2",0.813],["t3_7_1",0.845]],"xstick":[["xstick_3_1",0.716],["xstick_3_2",0.844]]};
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const PI = Math.PI;
const LS = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
const LSset = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

/* ======================= 音频 ======================= */
let AC = null, out = null, bus = null, wet = null, sndOn = LS('dk_snd', '1') !== '0', vibOn = LS('dk_vib', '1') !== '0';
const RAW = {}, BUF = {}, OFS = {};
let loaded = 0, total = 0, decodeStarted = false;
// 每个鼓：混音音量
const MIX = { kick: 1.0, snare: .86, rim: .8, xstick: .62, hhc: .5, hho: .46, hhp: .42, t1: .72, t2: .76, t3: .84, crash: .52, crash2: .48, ride: .46, bell: .44 };
// 力度层：按文件名 _<vl>_ 分组，每层记录平均峰值
const LAYERS = {};
for (const k in MANIFEST) {
  const g = {};
  for (const [f, pk] of MANIFEST[k]) { const vl = f.split('_')[1]; (g[vl] = g[vl] || { files: [], pk: 0 }).files.push(f); g[vl].pk += pk; }
  const arr = Object.values(g).map(L => ({ files: L.files, pk: L.pk / L.files.length, last: -1 })).sort((a, b) => a.pk - b.pk);
  LAYERS[k] = arr;
  total += MANIFEST[k].length;
}
function makeIR(ctx) {
  const sr = ctx.sampleRate, len = Math.floor(sr * 1.7), ir = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch); let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr; if (t < .008) { d[i] = 0; continue; }
      const k = clamp(.55 - t * .28, .08, .55); // 越往后越暗
      lp += (Math.random() * 2 - 1 - lp) * k;
      d[i] = lp * Math.exp(-t * 4.2) * (t < .05 ? (Math.random() < .02 ? 3 : 1) : 1);
    }
  }
  return ir;
}
function initAudio() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      out = AC.createGain(); out.gain.value = sndOn ? .95 : 0;
      const comp = AC.createDynamicsCompressor();
      comp.threshold.value = -10; comp.knee.value = 6; comp.ratio.value = 3.5; comp.attack.value = .002; comp.release.value = .16;
      bus = AC.createGain(); bus.gain.value = .9;
      wet = AC.createGain(); wet.gain.value = .16;
      const conv = AC.createConvolver(); conv.buffer = makeIR(AC);
      bus.connect(comp); wet.connect(conv); conv.connect(comp); comp.connect(out); out.connect(AC.destination);
      decodeAll();
    } catch (e) { AC = null; }
  }
  if (AC && AC.state === 'suspended') AC.resume().catch(() => {});
}
function decodeOne(f) {
  if (BUF[f] || !RAW[f] || !AC) return;
  const ab = RAW[f]; RAW[f] = null;
  const done = b => {
    BUF[f] = b;
    // 跳过 mp3 编码器前面的静音，保证敲下去立刻出声
    const d = b.getChannelData(0); let pk = 0; for (let i = 0; i < Math.min(d.length, 8000); i++) pk = Math.max(pk, Math.abs(d[i]));
    let i0 = 0; const th = pk * .06; while (i0 < d.length && Math.abs(d[i0]) < th) i0++;
    OFS[f] = Math.max(0, i0 - 24) / b.sampleRate;
    loaded++; progress();
  };
  try { const p = AC.decodeAudioData(ab, done, () => { loaded++; progress(); }); if (p && p.catch) p.catch(() => {}); } catch (e) { loaded++; progress(); }
}
function decodeAll() { decodeStarted = true; for (const f in RAW) decodeOne(f); }
function loadSamples() {
  // 先下每个鼓中等力度那一层（最常敲到的），再下其余力度层；play() 本来就会用已加载的最接近的采样，所以边下边就能玩
  const first = [], rest = [];
  for (const k in LAYERS) LAYERS[k].forEach((L, i) => (i === (LAYERS[k].length >> 1) ? first : rest).push(...L.files));
  const fetchOne = f => fetch(BASE + 'assets/' + f + '.mp3', { priority: 'low' }).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(ab => { RAW[f] = ab; if (AC) decodeOne(f); })
    .catch(() => { loaded++; progress(); });
  Promise.all(first.map(fetchOne)).then(() => rest.forEach(fetchOne));
}
const voices = {};
function play(snd, v, when, pan) {
  if (!AC || !LAYERS[snd]) return;
  const Ls = LAYERS[snd], top = Ls[Ls.length - 1].pk;
  const target = clamp(v, .05, 1.1) * top;
  let L = Ls[Ls.length - 1];
  for (const c of Ls) if (c.pk >= target * .9) { L = c; break; }
  // 轮换：同一层不连续用同一个文件
  let idx = Math.floor(Math.random() * L.files.length);
  if (L.files.length > 1 && idx === L.last) idx = (idx + 1) % L.files.length;
  L.last = idx;
  let f = L.files[idx];
  if (!BUF[f]) { f = L.files.find(x => BUF[x]) || Ls.flatMap(x => x.files).find(x => BUF[x]); if (!f) return; }
  const t = Math.max(AC.currentTime, when || 0);
  const src = AC.createBufferSource(); src.buffer = BUF[f];
  src.playbackRate.value = 1 + rand(-.012, .012);
  const g = AC.createGain(); g.gain.value = MIX[snd] * clamp(target / L.pk, .25, 1.2);
  src.connect(g);
  let node = g;
  if (AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = clamp(pan || 0, -.7, .7); g.connect(p); node = p; }
  node.connect(bus); node.connect(wet);
  src.start(t, OFS[f] || 0);
  const list = voices[snd] = voices[snd] || [];
  list.push({ src, g, t });
  src.onended = () => { const l = voices[snd] || [], i = l.findIndex(x => x.src === src); if (i >= 0) l.splice(i, 1); };
  if (list.length > 6) { const o = list.shift(); try { o.g.gain.setTargetAtTime(0, t, .02); o.src.stop(t + .15); } catch (e) {} }
}
function choke(snd, when) {
  if (!AC || !voices[snd]) return; const t = Math.max(AC.currentTime, when || 0);
  voices[snd] = voices[snd].filter(o => {
    if (o.t > t) return true;
    try { o.g.gain.cancelScheduledValues(t); o.g.gain.setValueAtTime(o.g.gain.value, t); o.g.gain.setTargetAtTime(0, t, .03); o.src.stop(t + .3); } catch (e) {}
    return false;
  });
}
function vib(ms) { if (vibOn && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
function syncBtns() { $('btnSnd').classList.toggle('off', !sndOn); $('btnSnd').textContent = sndOn ? '🔊' : '🔇'; $('btnVib').classList.toggle('off', !vibOn); }
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; LSset('dk_snd', sndOn ? '1' : '0'); initAudio(); if (out) out.gain.value = sndOn ? .95 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; LSset('dk_vib', vibOn ? '1' : '0'); if (vibOn) vib(20); syncBtns(); });
syncBtns();

/* ======================= 提示 ======================= */
let hintTimer = 0;
function toast(msg) { const el = $('toast'); el.textContent = msg; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
function hint(key, ms, vars) {
  const h = $('hint'); clearTimeout(hintTimer);
  if (!key) { h.classList.remove('show'); h.dataset.k = ''; return; }
  h.dataset.k = key; h.dataset.v = vars ? JSON.stringify(vars) : ''; h.textContent = tr(key, vars); h.classList.add('show');
  if (ms) hintTimer = setTimeout(() => h.classList.remove('show'), ms);
}
let loadShown = false, playHinted = false;
function progress() {
  const p = Math.round(loaded / total * 100);
  if (loaded >= total) {
    if (loadShown || !playHinted) { playHinted = true; hint(matchMedia('(hover:hover) and (pointer:fine)').matches ? 'hint.keys' : 'hint.play', 6000); }
  } else if (decodeStarted) { loadShown = true; hint('hint.load', 0, { p }); }
}

/* ======================= 程序化贴图 ======================= */
function cvs(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function texOf(c, srgb, rep) {
  const t = new TH.CanvasTexture(c); if (srgb) t.colorSpace = TH.SRGBColorSpace;
  t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = TH.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
// 涂层鼓皮：米白 + 细颗粒 + 中心敲击痕
function headTex(wear, tint) {
  const S = 512, c = cvs(S, S), x = c.getContext('2d');
  x.fillStyle = tint || '#efebe1'; x.fillRect(0, 0, S, S);
  const id = x.getImageData(0, 0, S, S), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 16; d[i] += n; d[i + 1] += n; d[i + 2] += n * .9; }
  x.putImageData(id, 0, 0);
  // 外圈（领口）略暗
  const g = x.createRadialGradient(S / 2, S / 2, S * .38, S / 2, S / 2, S * .5);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.8, 'rgba(60,50,40,.10)'); g.addColorStop(1, 'rgba(40,30,20,.35)');
  x.fillStyle = g; x.fillRect(0, 0, S, S);
  if (wear) {
    for (let i = 0; i < 260 * wear; i++) {
      const a = Math.random() * PI * 2, r = Math.abs(rand(-1, 1) * rand(0, 1)) * S * .16;
      x.fillStyle = `rgba(${90 + rand(0, 40)},${80 + rand(0, 30)},${70},${rand(.05, .22)})`;
      x.beginPath(); x.ellipse(S / 2 + Math.cos(a) * r + S * .02, S / 2 + Math.sin(a) * r + S * .03, rand(2, 7), rand(1.5, 4), rand(0, PI), 0, PI * 2); x.fill();
    }
  }
  return texOf(c, true);
}
// 鼓身包皮：闪粉烤漆 / 原木
const FINISHES = [
  { k: 'fin.red', base: ['#5a0710', '#8f1424', '#4a050c'], spark: [255, 120, 120] },
  { k: 'fin.blue', base: ['#06213f', '#0f4a8a', '#041a33'], spark: [150, 200, 255] },
  { k: 'fin.black', base: ['#0c0c0e', '#1d1d22', '#060607'], spark: [210, 210, 230] },
  { k: 'fin.maple', wood: true },
];
function wrapTex(fin) {
  const W = 1024, H = 256, c = cvs(W, H), x = c.getContext('2d');
  if (fin.wood) {
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#b97a3c'); g.addColorStop(.5, '#d79a55'); g.addColorStop(1, '#a86a30');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 160; i++) {
      const y0 = rand(0, H); x.strokeStyle = `rgba(${rand(80, 120)},${rand(40, 60)},20,${rand(.08, .3)})`; x.lineWidth = rand(.5, 2.5);
      x.beginPath(); for (let X = 0; X <= W; X += 16) x.lineTo(X, y0 + Math.sin(X / rand(60, 140) + i) * rand(2, 7)); x.stroke();
    }
    return texOf(c, true);
  }
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, fin.base[0]); g.addColorStop(.5, fin.base[1]); g.addColorStop(1, fin.base[2]);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const [r, gg, b] = fin.spark;
  for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(${r},${gg},${b},${rand(.08, .55)})`; x.fillRect(rand(0, W), rand(0, H), rand(.6, 1.8), rand(.6, 1.8)); }
  return texOf(c, true);
}
// 镲片车纹：沿 v 方向的细密同心纹（Lathe 的 v 就是半径方向）+ 锤痕
function cymTex(kind) {
  const W = 256, H = 1024, col = cvs(W, H), x = col.getContext('2d');
  const rough = cvs(W, H), y = rough.getContext('2d');
  const base = kind === 'dark' ? [176, 136, 82] : [226, 188, 122];
  for (let j = 0; j < H; j++) {
    const n = Math.sin(j * 2.3) * .35 + Math.sin(j * .11) * .15 + rand(-.5, .5);
    const k = 1 + n * .035, bell = j < H * .2;
    x.fillStyle = `rgb(${base[0] * k * (bell ? 1.06 : 1) | 0},${base[1] * k | 0},${base[2] * k * (bell ? .95 : 1) | 0})`; x.fillRect(0, j, W, 1);
    const rv = bell ? 55 : 78 + n * 22; y.fillStyle = `rgb(${rv},${rv},${rv})`; y.fillRect(0, j, W, 1);
  }
  for (let i = 0; i < 420; i++) { // 锤痕
    const px = rand(0, W), py = rand(H * .22, H * .98), rw = rand(3, 7), rh = rand(5, 10);
    x.fillStyle = `rgba(${Math.random() < .5 ? '60,35,10' : '255,230,170'},${rand(.05, .14)})`; x.beginPath(); x.ellipse(px, py, rw, rh, 0, 0, PI * 2); x.fill();
    y.fillStyle = `rgba(150,150,150,${rand(.1, .3)})`; y.beginPath(); y.ellipse(px, py, rw, rh, 0, 0, PI * 2); y.fill();
  }
  // 镲片边缘略暗（氧化）
  const g = x.createLinearGradient(0, H * .9, 0, H); g.addColorStop(0, 'rgba(60,30,0,0)'); g.addColorStop(1, 'rgba(60,30,0,.25)'); x.fillStyle = g; x.fillRect(0, H * .9, W, H * .1);
  return { map: texOf(col, true), rough: texOf(rough, false) };
}
function floorTex() {
  const S = 1024, c = cvs(S, S), x = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    const y0 = i * S / 8; const l = rand(26, 38);
    x.fillStyle = `hsl(25,40%,${l * .5}%)`; x.fillRect(0, y0, S, S / 8);
    for (let k = 0; k < 40; k++) { x.strokeStyle = `rgba(0,0,0,${rand(.05, .2)})`; x.lineWidth = rand(.5, 2); const yy = y0 + rand(0, S / 8); x.beginPath(); x.moveTo(0, yy); for (let X = 0; X <= S; X += 32) x.lineTo(X, yy + Math.sin(X / 90 + k) * 2); x.stroke(); }
    x.fillStyle = 'rgba(0,0,0,.5)'; x.fillRect(0, y0, S, 2);
    const cut = rand(0, S); x.fillRect(cut, y0, 2, S / 8);
  }
  return texOf(c, true, [3, 3]);
}
function rugTex() {
  const S = 1024, c = cvs(S, S), x = c.getContext('2d');
  x.fillStyle = '#1c1a1f'; x.fillRect(0, 0, S, S);
  const id = x.getImageData(0, 0, S, S), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - .5) * 22; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(id, 0, 0);
  x.strokeStyle = '#6b1d24'; x.lineWidth = 26; x.strokeRect(40, 40, S - 80, S - 80);
  x.strokeStyle = '#b08a3e'; x.lineWidth = 5; x.strokeRect(80, 80, S - 160, S - 160);
  x.strokeStyle = 'rgba(176,138,62,.5)'; x.lineWidth = 3; x.strokeRect(100, 100, S - 200, S - 200);
  return texOf(c, true);
}
function glowTex() {
  const S = 128, c = cvs(S, S), x = c.getContext('2d'); const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,240,210,.6)'); g.addColorStop(1, 'rgba(255,220,160,0)');
  x.fillStyle = g; x.fillRect(0, 0, S, S); return texOf(c, true);
}

/* ======================= 3D 场景 ======================= */
const stage = $('stage'), cv = $('c');
let renderer = null;
try {
  renderer = new TH.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
} catch (e) { renderer = null; }
const V3 = (x, y, z) => new TH.Vector3(x, y, z);
const scene = new TH.Scene();
scene.background = new TH.Color(0x120e0c);
scene.fog = new TH.Fog(0x120e0c, 4.5, 10);
const camera = new TH.PerspectiveCamera(40, 1, .05, 30);
const IS_TOUCH = matchMedia('(hover:none), (pointer:coarse)').matches;
if (renderer) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 2 : 1.75));
  renderer.outputColorSpace = TH.SRGBColorSpace;
  renderer.toneMapping = TH.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = TH.PCFSoftShadowMap;
  const pm = new TH.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new TH.RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .62;
  pm.dispose();
}
// 灯光：暖色主光（带软阴影）+ 冷色轮廓光 + 天光
scene.add(new TH.HemisphereLight(0xfff1df, 0x1a1210, .45));
const key = new TH.SpotLight(0xffe7c8, 70, 0, .62, .65, 2);
key.position.set(1.1, 3.4, 1.7); key.target.position.set(0.05, .6, -.25);
key.castShadow = true; key.shadow.mapSize.set(IS_TOUCH ? 1024 : 2048, IS_TOUCH ? 1024 : 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02;
key.shadow.camera.near = 1; key.shadow.camera.far = 7;
scene.add(key, key.target);
const rim = new TH.SpotLight(0x9db8ff, 45, 0, .7, .8, 2); rim.position.set(-2.2, 2.6, -2.4); rim.target.position.set(0, .8, -.3); scene.add(rim, rim.target);
const fill = new TH.DirectionalLight(0xffd9b0, .55); fill.position.set(-.5, 2, 3); scene.add(fill);

// 材质
const M = {
  chrome: new TH.MeshStandardMaterial({ color: 0xf2f2f2, metalness: 1, roughness: .11 }),
  chromeDim: new TH.MeshStandardMaterial({ color: 0xd8d8d8, metalness: 1, roughness: .25 }),
  dark: new TH.MeshStandardMaterial({ color: 0x26262a, metalness: .7, roughness: .38 }),
  rubber: new TH.MeshStandardMaterial({ color: 0x0e0e0f, metalness: 0, roughness: .92 }),
  felt: new TH.MeshStandardMaterial({ color: 0x5d1219, metalness: 0, roughness: 1 }),
  reso: new TH.MeshStandardMaterial({ color: 0x1a1a1c, metalness: .1, roughness: .55 }),
  stick: new TH.MeshPhysicalMaterial({ color: 0xd9b27a, metalness: 0, roughness: .48, clearcoat: .6, clearcoatRoughness: .3 }),
};
const headMat = (wear, tint) => new TH.MeshStandardMaterial({ map: headTex(wear, tint), color: 0xdcd8ce, metalness: 0, roughness: .7 });
let finIdx = clamp(parseInt(LS('dk_fin', '0'), 10) || 0, 0, FINISHES.length - 1);
const wrapMat = new TH.MeshPhysicalMaterial({ map: wrapTex(FINISHES[finIdx]), metalness: .35, roughness: .32, clearcoat: 1, clearcoatRoughness: .05 });
function setFinish(i) {
  finIdx = (i + FINISHES.length) % FINISHES.length; const f = FINISHES[finIdx];
  if (wrapMat.map) wrapMat.map.dispose();
  wrapMat.map = wrapTex(f); wrapMat.metalness = f.wood ? 0 : .35; wrapMat.roughness = f.wood ? .42 : .32; wrapMat.needsUpdate = true;
  LSset('dk_fin', String(finIdx)); updHud(); needRender = true;
}
const CYM = { bright: cymTex('bright'), dark: cymTex('dark') };
const cymMat = k => new TH.MeshPhysicalMaterial({ color: 0xffffff, map: CYM[k].map, roughnessMap: CYM[k].rough, bumpMap: CYM[k].rough, bumpScale: .3,
  metalness: 1, roughness: 1, anisotropy: .7, side: TH.DoubleSide, envMapIntensity: 1.25 });

function mesh(geo, mat, shadow) { const m = new TH.Mesh(geo, mat); if (shadow !== false) { m.castShadow = true; m.receiveShadow = true; } return m; }
// 两点之间的圆管
function rod(a, b, r, mat) {
  const d = new TH.Vector3().subVectors(b, a), L = d.length();
  const m = mesh(new TH.CylinderGeometry(r, r, L, 12), mat || M.chrome);
  m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize());
  return m;
}
// 极坐标网格鼓皮（可做形变）
function headGeo(R, rings, segs) {
  const pos = [], uv = [], idx = [];
  pos.push(0, 0, 0); uv.push(.5, .5);
  for (let i = 1; i <= rings; i++) for (let j = 0; j < segs; j++) {
    const a = j / segs * PI * 2, r = R * i / rings, x = Math.cos(a) * r, z = -Math.sin(a) * r;
    pos.push(x, 0, z); uv.push(.5 + x / (2 * R), .5 + z / (2 * R));
  }
  const id = (i, j) => i === 0 ? 0 : 1 + (i - 1) * segs + (j % segs);
  for (let j = 0; j < segs; j++) idx.push(0, id(1, j), id(1, j + 1));
  for (let i = 1; i < rings; i++) for (let j = 0; j < segs; j++) { const a = id(i, j), b = id(i, j + 1), c = id(i + 1, j), d = id(i + 1, j + 1); idx.push(a, c, d, a, d, b); }
  const g = new TH.BufferGeometry();
  g.setAttribute('position', new TH.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new TH.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  g.computeVertexNormals(); g.userData.base = Float32Array.from(pos); g.userData.R = R;
  return g;
}
// 鼓：本地 +y 为打击面法线，原点在鼓皮中心
function makeDrum(o) {
  const g = new TH.Group(), r = o.r, D = o.depth;
  const shell = mesh(new TH.CylinderGeometry(r, r, D - .01, 80, 1, true), wrapMat); shell.position.y = -D / 2; g.add(shell);
  const hg = headGeo(r * .99, 14, 64), head = mesh(hg, o.headMat); head.position.y = .0045; head.castShadow = false; g.add(head);
  const bot = mesh(new TH.CircleGeometry(r * .99, 48), o.kick ? M.reso : M.reso); bot.rotation.x = PI / 2; bot.position.y = -D - .004; g.add(bot);
  const hoopMat = o.kick ? wrapMat : M.chrome;
  for (const [y, s] of [[.006, 1], [-D - .006, -1]]) {
    const band = mesh(new TH.CylinderGeometry(r + .008, r + .008, o.kick ? .032 : .022, 80, 1, true), hoopMat); band.position.y = y - s * (o.kick ? .012 : .006); g.add(band);
    const lip = mesh(new TH.TorusGeometry(r + .006, o.kick ? .008 : .005, 10, 80), o.kick ? M.chrome : M.chrome); lip.rotation.x = PI / 2; lip.position.y = y; g.add(lip);
  }
  // 鼓耳 + 张力螺杆
  const n = o.lugs, lugGeo = new TH.CapsuleGeometry(.0085, o.lugLen || Math.min(.05, D * .25), 4, 10), rodGeo = new TH.CylinderGeometry(.0026, .0026, 1, 8), clawGeo = new TH.BoxGeometry(.012, .016, .01);
  for (let i = 0; i < n; i++) {
    const a = (i + .5) / n * PI * 2, cx = Math.cos(a), cz = Math.sin(a), R1 = r + .013;
    for (const s of o.single ? [1] : [1, -1]) {
      const yl = s > 0 ? -D * .22 : -D * .78; const ly = o.single ? -D / 2 : yl;
      const lug = mesh(lugGeo, M.chrome); lug.position.set(cx * R1, ly, cz * R1); g.add(lug);
      const top = s > 0 ? .012 : -D - .012, bottom = ly + s * ((o.lugLen || Math.min(.05, D * .25)) / 2 + .004);
      const rd = mesh(rodGeo, M.chrome, false); rd.scale.y = Math.abs(top - bottom); rd.position.set(cx * (r + .012), (top + bottom) / 2, cz * (r + .012)); g.add(rd);
      const claw = mesh(clawGeo, M.chrome, false); claw.position.set(cx * (r + .012), top - s * .004, cz * (r + .012)); claw.rotation.y = -a; g.add(claw);
    }
  }
  if (o.snare) { // 响弦开关
    const sw = mesh(new TH.BoxGeometry(.022, .05, .03), M.chrome); sw.position.set(0, -D / 2, r + .02); g.add(sw);
    const lev = mesh(new TH.BoxGeometry(.008, .04, .01), M.dark); lev.position.set(.0, -D / 2 + .01, r + .04); lev.rotation.x = -.4; g.add(lev);
  }
  g.userData = { head, hg, r, depth: D, dents: [], bob: 0, bobV: 0 };
  return g;
}
// 镲片轮廓：中心碗 + 弓形
function cymGeo(R, bell, bow) {
  const pts = [], rb = R * bell, N = 40;
  for (let i = 0; i <= N; i++) {
    const r = .007 + (R - .007) * Math.pow(i / N, 1.15);
    let y;
    if (r < rb) y = bow + R * .085 * Math.pow(Math.cos(PI / 2 * r / rb), .7);
    else y = bow * Math.pow(1 - (r - rb) / (R - rb), 1.35);
    pts.push(new TH.Vector2(r, y));
  }
  return new TH.LatheGeometry(pts, 96);
}
function makeCymbal(R, kind, o) {
  o = o || {};
  const outer = new TH.Group(), inner = new TH.Group(); outer.add(inner);
  const c = mesh(cymGeo(R, o.bell || .2, o.bow || R * .07), cymMat(kind)); inner.add(c);
  if (!o.noNut) {
    const f1 = mesh(new TH.CylinderGeometry(.02, .02, .012, 16), M.felt); f1.position.y = (o.bow || R * .07) + R * .085 + .006; outer.add(f1);
    const nut = mesh(new TH.CylinderGeometry(.007, .012, .012, 6), M.chrome); nut.position.y = f1.position.y + .011; outer.add(nut);
    const w1 = mesh(new TH.BoxGeometry(.034, .012, .004), M.chrome); w1.position.y = nut.position.y + .006; outer.add(w1);
    const f2 = mesh(new TH.CylinderGeometry(.02, .02, .012, 16), M.felt); f2.position.y = -.008; outer.add(f2);
    const sl = mesh(new TH.CylinderGeometry(.005, .005, .09, 8), M.chromeDim); sl.position.y = .01; outer.add(sl);
  }
  outer.userData = { inner, R, wx: 0, wz: 0, vx: 0, vz: 0, spin: 0, f: o.f || 2.2, damp: o.damp || 1.4 };
  return outer;
}
// 三脚架 + 立管
function tripod(x, z, h, legR) {
  const g = new TH.Group(), y0 = .26, rr = legR || .27;
  g.add(rod(V3(x, .04, z), V3(x, h, z), .011, M.chrome));
  g.add(rod(V3(x, y0 - .02, z), V3(x, y0 + .04, z), .016, M.dark));
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * PI * 2 + .5, fx = x + Math.cos(a) * rr, fz = z + Math.sin(a) * rr;
    g.add(rod(V3(x, y0, z), V3(fx, .012, fz), .008, M.chrome));
    const ft = mesh(new TH.SphereGeometry(.014, 10, 8), M.rubber); ft.position.set(fx, .012, fz); ft.scale.y = .6; g.add(ft);
  }
  return g;
}
const kit = new TH.Group(); scene.add(kit);
// 地板 + 地毯
const floor = mesh(new TH.PlaneGeometry(16, 16), new TH.MeshStandardMaterial({ map: floorTex(), roughness: .7, metalness: 0 }));
floor.material.map.repeat.set(5, 5); floor.rotation.x = -PI / 2; floor.castShadow = false; scene.add(floor);
const rug = mesh(new TH.PlaneGeometry(2.7, 2.3), new TH.MeshStandardMaterial({ map: rugTex(), roughness: 1, metalness: 0 }));
rug.rotation.x = -PI / 2; rug.position.set(.08, .003, -.18); rug.castShadow = false; scene.add(rug);

const P = {};   // 可敲击部件
// 底鼓（鼓皮朝向鼓手 +z）
const kick = makeDrum({ r: .305, depth: .42, lugs: 10, kick: true, headMat: headMat(0, '#ece8dc'), lugLen: .05 });
kick.rotation.x = PI / 2; kick.position.set(.06, .325, -.2); kit.add(kick);
for (const s of [-1, 1]) kit.add(rod(V3(.06 + s * .27, .2, -.52), V3(.06 + s * .42, .01, -.42), .009, M.chrome));
// 底鼓踏板
const pedalG = new TH.Group(); pedalG.position.set(.06, 0, -.12); kit.add(pedalG);
pedalG.add(mesh(new TH.BoxGeometry(.11, .012, .3), M.dark));
pedalG.children[0].position.set(0, .03, .12); pedalG.children[0].rotation.x = -.18;
pedalG.add(rod(V3(-.06, .01, -.04), V3(-.06, .2, -.06), .008, M.chrome)); pedalG.add(rod(V3(.06, .01, -.04), V3(.06, .2, -.06), .008, M.chrome));
const beater = new TH.Group(); beater.position.set(0, .19, -.05); pedalG.add(beater);
beater.add(rod(V3(0, 0, 0), V3(0, .2, .02), .004, M.chrome));
const bh = mesh(new TH.CylinderGeometry(.03, .03, .04, 16), M.felt); bh.rotation.z = PI / 2; bh.position.set(0, .2, .02); beater.add(bh);
beater.rotation.x = .5;
P.kick = { id: 'kick', obj: kick, R: .305, type: 'drum', snd: 'kick', key: 'Space' };

// 军鼓
const snare = makeDrum({ r: .178, depth: .14, lugs: 10, snare: true, headMat: headMat(1), lugLen: .032 });
snare.position.set(-.1, .66, .03); snare.rotation.set(.1, 0, -.03); kit.add(snare);
kit.add(tripod(-.1, .05, .5, .25));
for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + .3; kit.add(rod(V3(-.1, .5, .05), V3(-.1 + Math.cos(a) * .17, .53, .05 + Math.sin(a) * .17), .006, M.chrome)); }
P.snare = { id: 'snare', obj: snare, R: .178, type: 'drum', snd: 'snare', key: 'S' };

// 通通鼓
const t1 = makeDrum({ r: .152, depth: .2, lugs: 6, headMat: headMat(.3), lugLen: .03 });
t1.position.set(-.16, .9, -.37); t1.rotation.set(.3, 0, -.13); kit.add(t1);
const t2 = makeDrum({ r: .166, depth: .22, lugs: 6, headMat: headMat(.3), lugLen: .03 });
t2.position.set(.2, .905, -.39); t2.rotation.set(.3, 0, .13); kit.add(t2);
// 嗵鼓支架（从底鼓上方伸出）
kit.add(rod(V3(.03, .62, -.36), V3(.03, .76, -.44), .012, M.chrome));
kit.add(rod(V3(.03, .76, -.44), V3(-.1, .74, -.46), .009, M.chrome));
kit.add(rod(V3(.03, .76, -.44), V3(.13, .74, -.48), .009, M.chrome));
const t3 = makeDrum({ r: .203, depth: .38, lugs: 8, headMat: headMat(.2), lugLen: .045 });
t3.position.set(.47, .6, .02); t3.rotation.set(.05, 0, .06); kit.add(t3);
for (let i = 0; i < 3; i++) { const a = i / 3 * PI * 2 + 1.1; const x = .47 + Math.cos(a) * .225, z = .02 + Math.sin(a) * .225; kit.add(rod(V3(x, .4, z), V3(x + Math.cos(a) * .05, .01, z + Math.sin(a) * .05), .008, M.chrome)); }
P.t1 = { id: 't1', obj: t1, R: .152, type: 'drum', snd: 't1', key: 'D' };
P.t2 = { id: 't2', obj: t2, R: .166, type: 'drum', snd: 't2', key: 'F' };
P.t3 = { id: 't3', obj: t3, R: .203, type: 'drum', snd: 't3', key: 'J' };

// 踩镲
const HH = { x: -.53, z: -.02, y: .9 };
kit.add(tripod(HH.x, HH.z, HH.y - .02, .26));
kit.add(rod(V3(HH.x, HH.y - .02, HH.z), V3(HH.x, HH.y + .12, HH.z), .004, M.chromeDim));
const hhBot = makeCymbal(.178, 'bright', { bow: .012, bell: .22, noNut: true, f: 4, damp: 3 });
hhBot.position.set(HH.x, HH.y, HH.z); hhBot.rotation.x = .05; kit.add(hhBot);
const hhTop = makeCymbal(.178, 'bright', { bow: .012, bell: .22, noNut: true, f: 3.5, damp: 2.4 });
hhTop.userData.inner.rotation.x = PI;   // 上片碗口朝下
const hhTopHolder = new TH.Group(); hhTopHolder.position.set(HH.x, HH.y + .036, HH.z); hhTopHolder.rotation.x = .05; hhTopHolder.add(hhTop); kit.add(hhTopHolder);
const clutch = mesh(new TH.CylinderGeometry(.012, .012, .03, 10), M.chrome); clutch.position.y = .015; hhTopHolder.add(clutch);
// 踩镲踏板
const hhPedal = mesh(new TH.BoxGeometry(.1, .012, .28), M.dark); hhPedal.position.set(HH.x + .05, .035, HH.z + .2); hhPedal.rotation.x = -.18; kit.add(hhPedal);
P.hihat = { id: 'hihat', obj: hhTopHolder, R: .178, type: 'hat', key: 'A' };

// 镲片 + 吊镲架
function boomCymbal(R, kind, pos, rx, rz, standXZ, o) {
  const c = makeCymbal(R, kind, o); c.position.copy(pos); c.rotation.set(rx, 0, rz); kit.add(c);
  const [sx, sz] = standXZ, top = pos.y - .28;
  kit.add(tripod(sx, sz, top, .3));
  const below = pos.clone().add(V3(0, -.02, 0));
  kit.add(rod(V3(sx, top, sz), below, .009, M.chrome));
  const tl = mesh(new TH.SphereGeometry(.016, 12, 10), M.dark); tl.position.copy(below); kit.add(tl);
  return c;
}
const crash = boomCymbal(.216, 'bright', V3(-.6, 1.17, -.44), .34, -.24, [-.85, -.55], { f: 2.1, damp: 1.1 });
const crash2 = boomCymbal(.205, 'bright', V3(.3, 1.24, -.76), .4, .1, [.55, -.95], { f: 2.3, damp: 1.2 });
const ride = boomCymbal(.267, 'dark', V3(.78, 1.0, -.3), .2, .2, [1.05, -.42], { f: 1.5, damp: 1.6, bell: .2 });
P.crash = { id: 'crash', obj: crash, R: .216, type: 'cym', snd: 'crash', key: 'Q' };
P.crash2 = { id: 'crash2', obj: crash2, R: .205, type: 'cym', snd: 'crash2', key: 'I' };
P.ride = { id: 'ride', obj: ride, R: .267, type: 'cym', snd: 'ride', key: 'K' };
const PIECES = Object.values(P);
for (const p of PIECES) p.pan = 0;
kit.updateMatrixWorld(true);
for (const p of PIECES) { const w = new TH.Vector3(); p.obj.getWorldPosition(w); p.pan = clamp(w.x / 1.0, -.7, .7); }

// 鼓棒
function makeStick() {
  const pts = [], L = .405;
  pts.push(new TH.Vector2(0, -L));
  pts.push(new TH.Vector2(.0072, -L + .003));
  pts.push(new TH.Vector2(.0072, -.13));
  pts.push(new TH.Vector2(.0052, -.05));
  pts.push(new TH.Vector2(.0033, -.016));
  pts.push(new TH.Vector2(.0046, -.009));
  pts.push(new TH.Vector2(.004, -.002));
  pts.push(new TH.Vector2(0, 0));
  const g = new TH.Group(); const m = mesh(new TH.LatheGeometry(pts, 16), M.stick); g.add(m);
  scene.add(g); return { g, L, tip: new TH.Vector3(), hitT: -9, target: new TH.Vector3(), rest: new TH.Vector3(), hand: new TH.Vector3() };
}
const sticks = [makeStick(), makeStick()];
// 闪光
const glowMat = new TH.SpriteMaterial({ map: glowTex(), blending: TH.AdditiveBlending, depthWrite: false, transparent: true });
const flashes = [];
for (let i = 0; i < 8; i++) { const s = new TH.Sprite(glowMat.clone()); s.visible = false; scene.add(s); flashes.push({ s, t: 9, k: 1 }); }
let flashI = 0;
function flash(p, v) { const f = flashes[flashI++ % flashes.length]; f.s.position.copy(p); f.t = 0; f.k = .05 + .07 * v; f.s.visible = true; }

/* ======================= 敲击 ======================= */
let hits = 0, hhOpen = false, needRender = true, animUntil = 0, lastHit = {};
const pending = [];   // 节奏型的定时画面事件
const _o = new TH.Vector3(), _n = new TH.Vector3(), _c = new TH.Vector3(), _p = new TH.Vector3(), _q = new TH.Quaternion();
function surf(p) { // 世界坐标的打击面中心和法线
  p.obj.getWorldPosition(_c); p.obj.getWorldQuaternion(_q); _n.set(0, 1, 0).applyQuaternion(_q);
  return { c: _c.clone(), n: _n.clone() };
}
function localPoint(p, rn, ang) { // 打击面上的一点（本地 → 世界）
  const v = V3(Math.cos(ang) * rn * p.R, .006, Math.sin(ang) * rn * p.R); return p.obj.localToWorld(v);
}
function addDent(drum, lx, lz, v) {
  const u = drum.userData; u.dents.push({ x: lx, z: lz, a: (.006 + .012 * v) * (u.r / .18), t: 0 }); if (u.dents.length > 5) u.dents.shift();
  u.bobV -= .25 * v;
}
function kickWobble(c, lx, lz, v, scale) {
  const u = c.userData, k = 2.6 * v * (scale || 1);
  u.vx += k * (lz / u.R) * .9 + rand(-.2, .2) * k * .3; u.vz += -k * (lx / u.R) * .9 + rand(-.2, .2) * k * .3; u.spin += rand(.4, 1.2) * v * (Math.random() < .5 ? -1 : 1);
}
// 统一入口：id 部件；v 力度 0~1；o: {lx,lz 本地打击点, rim, bell, when, auto}
function strike(id, v, o) {
  o = o || {};
  const p = P[id]; if (!p) return;
  const when = o.when || 0;
  let snd = p.snd;
  if (id === 'snare') snd = o.rim ? 'rim' : o.xstick ? 'xstick' : 'snare';
  if (id === 'ride' && o.bell) snd = 'bell';
  if (id === 'hihat') {
    const open = o.open !== undefined ? o.open : hhOpen;
    snd = open ? 'hho' : 'hhc';
    if (!open) choke('hho', when);
  }
  play(snd, v * (o.auto ? .8 : 1), when, p.pan);
  const vis = () => visualHit(p, v, o);
  if (when && AC && when > AC.currentTime + .005) pending.push({ t: when, fn: vis }); else vis();
  if (!o.auto) {
    hits++; updScore();
    if (hits === 100 || hits === 500 || hits % 1000 === 0) toast(tr('toast', { s: hits }));
    vib(IS_TOUCH ? 8 : 0);
  }
}
function visualHit(p, v, o) {
  const lx = o.lx !== undefined ? o.lx : rand(-.15, .15) * p.R, lz = o.lz !== undefined ? o.lz : rand(-.1, .2) * p.R;
  if (p.type === 'drum') addDent(p.obj, lx, lz, v);
  else if (p.type === 'cym') kickWobble(p.obj, lx, lz, v, p.id === 'ride' ? .55 : 1);
  else if (p.type === 'hat') { const open = o.open !== undefined ? o.open : hhOpen; kickWobble(hhTop, lx, lz, v, open ? .7 : .18); kickWobble(hhBot, lx, lz, v, open ? .15 : .12); }
  if (p.id === 'kick') { beaterT = 0; }
  const wp = p.id === 'kick' ? p.obj.localToWorld(V3(lx, .01, lz)) : p.obj.localToWorld(V3(lx, p.type === 'drum' ? .008 : .03, lz));
  if (p.id !== 'kick') { stickTo(wp, p); flash(wp, v); } else flash(wp, v * .6);
  animUntil = performance.now() + 3200; needRender = true;
}
// 鼓棒选择：左边的用左手，右边的用右手；连打时换手
function stickTo(wp, p) {
  let i = wp.x < -.02 ? 0 : 1; const now = performance.now();
  if (p.id === 'snare') i = sticks[0].hitT > sticks[1].hitT ? 1 : 0;
  if (now - sticks[i].hitT < 90) i = 1 - i;
  sticks[i].hitT = now; sticks[i].target.copy(wp);
}
let beaterT = 9;

/* --------- 指针：射线和每个打击面求交 --------- */
const raycaster = new TH.Raycaster(), ndc = new TH.Vector2();
function pick(px, py) {
  const W = stage.clientWidth, H = stage.clientHeight;
  ndc.set(px / W * 2 - 1, -(py / H) * 2 + 1); raycaster.setFromCamera(ndc, camera);
  const ray = raycaster.ray; let best = null, near = null;
  for (const p of PIECES) {
    const { c, n } = surf(p), den = n.dot(ray.direction);
    if (Math.abs(den) < 1e-4) continue;
    const t = _o.subVectors(c, ray.origin).dot(n) / den; if (t <= 0) continue;
    _p.copy(ray.origin).addScaledVector(ray.direction, t);
    const loc = p.obj.worldToLocal(_p.clone()), rn = Math.hypot(loc.x, loc.z) / p.R;
    const cand = { p, t, rn, lx: loc.x, lz: loc.z };
    if (rn <= 1.0 && (!best || t < best.t)) best = cand;
    const lim = p.type === 'drum' ? 1.16 : 1.1;
    if (rn <= lim && (!near || rn < near.rn)) near = cand;
  }
  return best || near;
}
function tapAt(px, py, pressure) {
  const h = pick(px, py); if (!h) return false;
  const { p, rn } = h; let v, o = { lx: h.lx, lz: h.lz };
  const now = performance.now(), dt = now - (lastHit[p.id] || 0); lastHit[p.id] = now;
  if (p.type === 'drum') {
    v = 1 - .42 * smooth(.3, .88, rn);
    if (p.id === 'snare' && rn > .86) { o.rim = true; v = .95; }
  } else if (p.id === 'ride') { if (rn < .21) { o.bell = true; v = .95; } else v = .62 + .3 * smooth(.3, .95, rn); }
  else if (p.type === 'hat') v = .55 + .45 * smooth(.25, .9, rn);
  else v = .62 + .38 * smooth(.25, .85, rn);
  if (dt < 110) v *= .86;                       // 快速连打会稍轻
  if (pressure > 0 && pressure < 1 && pressure !== .5) v *= .55 + pressure * .6;
  strike(p.id, clamp(v + rand(-.05, .03), .1, 1), o);
  return true;
}
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); initAudio();
  const r = cv.getBoundingClientRect();
  tapAt(e.clientX - r.left, e.clientY - r.top, e.pointerType === 'pen' ? e.pressure : 0);
  if (e.pointerType === 'mouse') try { cv.setPointerCapture(e.pointerId); } catch (err) {}
}, { passive: false });
cv.addEventListener('contextmenu', e => e.preventDefault());

/* --------- 踏板 --------- */
function hatPedal(state) {
  const was = hhOpen; hhOpen = state === undefined ? !hhOpen : state;
  if (was && !hhOpen) { choke('hho'); play('hhp', .9, 0, P.hihat.pan); kickWobble(hhTop, 0, 0, .3, .1); }
  else if (!was && hhOpen) kickWobble(hhTop, 0, .05, .3, .2);
  hhPedalT = 0; updPedals(); animUntil = performance.now() + 1500; needRender = true;
}
let hhPedalT = 9;
function pressFx(el) { el.classList.remove('down'); void el.offsetWidth; el.classList.add('down'); setTimeout(() => el.classList.remove('down'), 120); }
$('pKick').addEventListener('pointerdown', e => { e.preventDefault(); initAudio(); pressFx($('pKick')); strike('kick', clamp(.92 + rand(-.06, .06), 0, 1), { lx: 0, lz: 0 }); });
$('pHH').addEventListener('pointerdown', e => { e.preventDefault(); initAudio(); pressFx($('pHH')); hatPedal(); });
function updPedals() { $('hhState').textContent = tr(hhOpen ? 'hh.open' : 'hh.closed'); $('pHH').classList.toggle('open', hhOpen); }

/* --------- 键盘 --------- */
const KEYMAP = { Space: 'kick', KeyB: 'kick', KeyV: 'kick', KeyS: 'snare', KeyX: 'rim', KeyC: 'xstick', KeyA: 'hihat', KeyZ: 'hhped',
  KeyD: 't1', KeyF: 't2', KeyJ: 't3', KeyQ: 'crash', KeyI: 'crash2', KeyO: 'crash2', KeyK: 'ride', KeyL: 'bell', KeyH: 'snare', KeyG: 'rim' };
document.addEventListener('keydown', e => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  const tg = e.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'SELECT' || tg.tagName === 'TEXTAREA')) return;
  const a = KEYMAP[e.code]; if (!a) return;
  e.preventDefault(); initAudio();
  const v = clamp((e.shiftKey ? 1 : .86) + rand(-.06, .04), .1, 1);
  if (a === 'hhped') { pressFx($('pHH')); hatPedal(); return; }
  if (a === 'kick') { pressFx($('pKick')); strike('kick', v, { lx: 0, lz: 0 }); return; }
  if (a === 'rim') return strike('snare', .95, { rim: true, lx: P.snare.R * .9, lz: P.snare.R * .2 });
  if (a === 'xstick') return strike('snare', .8, { xstick: true, lx: -P.snare.R * .7, lz: P.snare.R * .5 });
  if (a === 'bell') return strike('ride', .95, { bell: true, lx: .02, lz: .02 });
  const p = P[a]; strike(a, v, { lx: rand(-.2, .2) * p.R, lz: rand(-.05, .3) * p.R });
});

/* --------- 节奏伴奏（lookahead 调度） --------- */
const BEATS = [
  null,
  { k: 'beat.rock', bpm: 100, hh: 'x.o.x.o.x.o.x.o.', sn: '....x.......x...', kk: 'x.......x.x.....' },
  { k: 'beat.funk', bpm: 96, hh: 'xoooxoooxoooxooo', sn: '....x..g.g..x..g', kk: 'x.x...x...x..x..' },
  { k: 'beat.disco', bpm: 118, hh: 'x.O.x.O.x.O.x.O.', sn: '....x.......x...', kk: 'x...x...x...x...' },
  { k: 'beat.hiphop', bpm: 88, hh: 'x.o.x.o.x.o.x.o.', sn: '....x.......x...', kk: 'x.....x..x......', swing: .6 },
];
let beatIdx = 0, beatStep = 0, beatNext = 0, beatTimer = 0;
const VEL = { x: 1, o: .7, O: .8, g: .28 };
function schedule() {
  if (!AC || !BEATS[beatIdx]) return;
  const B = BEATS[beatIdx], s16 = 60 / B.bpm / 4;
  while (beatNext < AC.currentTime + .12) {
    const i = beatStep % 16, sw = B.swing && i % 2 === 1 ? (B.swing - .5) * 2 * s16 : 0, t = beatNext + sw;
    const h = B.hh[i], s = B.sn[i], k = B.kk[i];
    if (h !== '.') strike('hihat', VEL[h] * (i % 4 === 0 ? 1 : .85), { when: t, auto: true, open: h === 'O' });
    if (s !== '.') strike('snare', VEL[s], { when: t, auto: true });
    if (k !== '.') strike('kick', VEL[k], { when: t, auto: true, lx: 0, lz: 0 });
    beatNext += s16; beatStep++;
  }
}
function setBeat(i) {
  beatIdx = (i + BEATS.length) % BEATS.length; clearInterval(beatTimer);
  if (BEATS[beatIdx]) { initAudio(); beatStep = 0; beatNext = (AC ? AC.currentTime : 0) + .08; beatTimer = setInterval(schedule, 25); schedule(); }
  updHud();
}
$('btnBeat').addEventListener('click', () => setBeat(beatIdx + 1));
$('btnFin').addEventListener('click', () => setFinish(finIdx + 1));

/* --------- 键位标签 --------- */
const KEYLBL = { kick: 'Space', snare: 'S', hihat: 'A', t1: 'D', t2: 'F', t3: 'J', crash: 'Q', crash2: 'I', ride: 'K' };
let keysOn = LS('dk_keys', IS_TOUCH ? '0' : '1') === '1';
const keyEls = {};
for (const id in KEYLBL) { const d = document.createElement('div'); d.className = 'kl'; d.textContent = KEYLBL[id]; $('keys').appendChild(d); keyEls[id] = d; }
function placeKeys() {
  $('keys').hidden = !keysOn; $('btnKeys').classList.toggle('off', !keysOn);
  if (!keysOn) return;
  const W = stage.clientWidth, H = stage.clientHeight;
  for (const id in keyEls) {
    const p = P[id]; let w;
    if (id === 'kick') w = p.obj.localToWorld(V3(0, .01, -.2)); else w = p.obj.localToWorld(V3(0, .05, p.R * .55));
    w.project(camera);
    keyEls[id].style.left = ((w.x + 1) / 2 * W) + 'px'; keyEls[id].style.top = ((1 - w.y) / 2 * H) + 'px';
  }
}
$('btnKeys').addEventListener('click', () => { keysOn = !keysOn; LSset('dk_keys', keysOn ? '1' : '0'); placeKeys(); });

/* --------- HUD --------- */
function updScore() { $('score').innerHTML = tr('score', { s: '<b>' + hits + '</b>' }); }
function updHud() {
  const B = BEATS[beatIdx];
  $('lvl').textContent = tr(FINISHES[finIdx].k) + (B ? ' · ' + tr(B.k) + ' ' + B.bpm + ' BPM' : '');
  $('beatLbl').textContent = B ? tr(B.k) : tr('beat.off');
  $('btnBeat').classList.toggle('on', !!B);
  updScore(); updPedals();
}

/* ======================= 相机自适应 ======================= */
const fitPts = [];
function collectFit(cymK) {
  fitPts.length = 0; kit.updateMatrixWorld(true);
  for (const p of PIECES) {
    const N = 16;
    for (let i = 0; i < N; i++) {
      const a = i / N * PI * 2;
      if (p.id === 'kick') { if (Math.sin(a) > -.3) continue; }   // 底鼓只取上半圈
      const k = (p.type === 'cym' ? cymK : 1) * 1.04;
      fitPts.push(p.obj.localToWorld(V3(Math.cos(a) * p.R * k, 0, Math.sin(a) * p.R * k)));
    }
  }
}
function insets() {
  const sr = stage.getBoundingClientRect(), tp = $('top').getBoundingClientRect();
  const r = { t: tp.bottom - sr.top + 2, b: 40, l: 8, r: 8 };
  if (stage.classList.contains('side')) r.t = $('sbtns').getBoundingClientRect().bottom - sr.top + 4;
  const pd = $('pedals').getBoundingClientRect();
  if (stage.classList.contains('side')) {
    const a = $('pHH').getBoundingClientRect(), b = $('pKick').getBoundingClientRect();
    if (a.width) { r.l = a.right - sr.left + 4; r.r = sr.right - b.left + 4; } r.b = 40;
  } else r.b = sr.bottom - pd.top + 4;
  if (!pd.height || !$('pKick').getBoundingClientRect().width) r.b = 8;
  if (!tp.height) r.t = 8;
  return r;
}
function fitCamera() {
  const W = stage.clientWidth, H = stage.clientHeight; if (W < 10 || H < 10) return;
  const asp = W / H;
  stage.classList.toggle('side', H < 520 && asp > 1.3);
  stage.classList.toggle('portrait', asp < .8);
  const I = insets();
  collectFit(asp < .8 ? .5 : 1);
  const el = asp < .8 ? .78 : asp < 1.2 ? .88 : .8;
  camera.fov = asp < .8 ? 44 : 38; camera.aspect = asp; camera.clearViewOffset(); camera.updateProjectionMatrix();
  const T = V3(.1, .72, -.22), dir = V3(0, Math.sin(el), Math.cos(el));
  const bbox = d => {
    camera.position.copy(T).addScaledVector(dir, d); camera.lookAt(T); camera.updateMatrixWorld(true);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const q of fitPts) { const s = q.clone().project(camera); const X = (s.x + 1) / 2 * W, Y = (1 - s.y) / 2 * H; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
    return { x0, x1, y0, y1 };
  };
  const aw = W - I.l - I.r, ah = H - I.t - I.b;
  let lo = .6, hi = 12;
  for (let k = 0; k < 28; k++) { const m = (lo + hi) / 2, b = bbox(m); if (b.x1 - b.x0 <= aw && b.y1 - b.y0 <= ah) hi = m; else lo = m; }
  const b = bbox(hi);
  const sx = (I.l + W - I.r) / 2 - (b.x0 + b.x1) / 2, sy = (I.t + H - I.b) / 2 - (b.y0 + b.y1) / 2;
  camera.setViewOffset(W, H, -sx, -sy, W, H); camera.updateProjectionMatrix();
  // 鼓棒握点：相机下方两侧，画面外
  const snC = P.snare.obj.localToWorld(V3(0, 0, 0));
  sticks[0].hand.set(-.34, 1.0, .5); sticks[1].hand.set(.26, 1.0, .55);
  sticks[0].rest.copy(snC).add(V3(-.07, .15, .1)); sticks[1].rest.copy(snC).add(V3(.09, .17, .08));
  placeKeys(); needRender = true;
}
function resize() {
  const W = stage.clientWidth, H = stage.clientHeight; if (!renderer || W < 10) return;
  renderer.setSize(W, H, false); fitCamera();
}

/* ======================= 动画 ======================= */
const HHGAP = { closed: .036, open: .058 };
let hhY = HHGAP.closed;
function updDrum(d, dt) {
  const u = d.userData; let act = false;
  // 整鼓微弹
  u.bobV += (-u.bob * 900 - u.bobV * 28) * dt; u.bob += u.bobV * dt;
  if (Math.abs(u.bob) > 1e-5 || Math.abs(u.bobV) > 1e-4) act = true;
  u.head.position.y = .0045; d.children[0].position.y = -u.depth / 2;
  const off = u.bob * .004; d.position.y += off - (u.lastOff || 0); u.lastOff = off;
  if (!u.dents.length) return act;
  const g = u.hg, pos = g.attributes.position.array, base = g.userData.base, R = g.userData.R;
  for (const dn of u.dents) dn.t += dt;
  u.dents = u.dents.filter(dn => dn.t < .55);
  for (let i = 0; i < pos.length; i += 3) {
    const x = base[i], z = base[i + 2], rn2 = (x * x + z * z) / (R * R);
    let y = 0;
    for (const dn of u.dents) {
      const env = Math.exp(-dn.t * 9) * Math.cos(dn.t * 2 * PI * 11);
      const dx = x - dn.x, dz = z - dn.z, sig = R * .32;
      y -= dn.a * env * (1 - rn2) * (.6 * Math.exp(-(dx * dx + dz * dz) / (2 * sig * sig)) + .4);
    }
    pos[i + 1] = y;
  }
  g.attributes.position.needsUpdate = true; g.computeVertexNormals();
  if (!u.dents.length) { for (let i = 1; i < pos.length; i += 3) pos[i] = 0; g.attributes.position.needsUpdate = true; g.computeVertexNormals(); }
  return true;
}
function updCym(c, dt) {
  const u = c.userData, K = (2 * PI * u.f) ** 2;
  u.vx += (-K * u.wx - u.damp * 2 * u.vx) * dt; u.vz += (-K * u.wz - u.damp * 2 * u.vz) * dt;
  u.wx = clamp(u.wx + u.vx * dt, -.4, .4); u.wz = clamp(u.wz + u.vz * dt, -.4, .4);
  u.spin *= Math.exp(-dt * .6);
  const flip = c === hhTop ? PI : 0;
  u.inner.rotation.set(flip + u.wx, u.inner.rotation.y + u.spin * dt, u.wz);
  return Math.abs(u.wx) + Math.abs(u.wz) + Math.abs(u.vx) + Math.abs(u.vz) > 2e-4 || Math.abs(u.spin) > .01;
}
const _t = new TH.Vector3(), _d = new TH.Vector3(), UPV = new TH.Vector3(0, 1, 0), DOWN = new TH.Vector3(0, -1, 0);
function updStick(s, now) {
  const dt = (now - s.hitT) / 1000;
  if (dt < .016) _t.copy(s.target);
  else if (dt < .15) { const k = (dt - .016) / .134; _t.copy(s.target).addScaledVector(UPV, .12 * (1 - (1 - k) * (1 - k))).add(_d.set(0, 0, .03 * k)); }
  else if (dt < .5) { const k = smooth(.15, .5, dt); const a = s.target.clone().addScaledVector(UPV, .12).add(_d.set(0, 0, .03)); _t.lerpVectors(a, s.rest, k); }
  else _t.copy(s.rest);
  s.g.position.copy(_t);
  _d.subVectors(s.hand, _t).normalize();
  s.g.quaternion.setFromUnitVectors(DOWN, _d);
  return dt < .55;
}
let last = performance.now();
function frame(now) {
  const dt = Math.min(.04, (now - last) / 1000); last = now;
  if (AC && pending.length) { const ct = AC.currentTime; for (let i = pending.length - 1; i >= 0; i--) if (pending[i].t <= ct) { pending[i].fn(); pending.splice(i, 1); } }
  let act = false;
  for (const d of [kick, snare, t1, t2, t3]) act = updDrum(d, dt) || act;
  for (const c of [crash, crash2, ride, hhTop, hhBot]) act = updCym(c, dt) || act;
  for (const s of sticks) act = updStick(s, now) || act;
  const ty = hhOpen ? HHGAP.open : HHGAP.closed; if (Math.abs(hhY - ty) > 1e-4) { hhY += (ty - hhY) * Math.min(1, dt * 22); act = true; }
  hhTopHolder.position.y = HH.y + hhY;
  hhPedal.rotation.x = hhOpen ? -.26 : -.12;
  beaterT += dt; const bk = beaterT < .05 ? beaterT / .05 : beaterT < .25 ? 1 - (beaterT - .05) / .2 : 0; beater.rotation.x = .5 - bk * .75;
  pedalG.children[0].rotation.x = -.18 + bk * .1; if (beaterT < .3) act = true;
  for (const f of flashes) { if (!f.s.visible) continue; f.t += dt; const k = f.t / .14; if (k >= 1) { f.s.visible = false; continue; } f.s.material.opacity = (1 - k) * .9; f.s.scale.setScalar(f.k * (1 + k * 1.6)); act = true; }
  if (renderer && (act || needRender || now < animUntil || stage.classList.contains('rec-on'))) { renderer.render(scene, camera); needRender = false; }
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => { last = performance.now(); });

/* ======================= 录像 ======================= */
const rec = window.TOBRec ? TOBRec.create({
  stage, canvas: cv, t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: out }; }, file: 'drum-kit',
  overlay: (x, W, H, txt) => { txt($('lvl').textContent, 12, 12, 15, '#ffffff'); txt($('score').textContent, 12, 34, 20, '#ffd28a'); },
}) : { ok: false };

/* ======================= 启动 ======================= */
['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, initAudio, { capture: true, passive: true }));
window.PK_I18N.onChange(() => { updHud(); const h = $('hint'); if (h.dataset.k) h.textContent = tr(h.dataset.k, h.dataset.v ? JSON.parse(h.dataset.v) : undefined); });
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage); else window.addEventListener('resize', resize);
resize();
updHud();
loadSamples();
initAudio();   // 先建好（挂起的）AudioContext，提前解码；第一次触摸时 resume
if (!renderer) hint('hint.nogl', 0);
else if (IS_TOUCH && stage.clientWidth < stage.clientHeight * .8 && stage.clientWidth < 600) { $('rot').classList.add('show'); setTimeout(() => $('rot').classList.remove('show'), 5200); }
for (const s of sticks) s.g.position.copy(s.rest);
window.__drum = { fit: () => fitCamera(), proj: (id, rn, ang) => { const p = P[id]; const w = p.obj.localToWorld(V3(Math.cos(ang || 0) * (rn || 0) * p.R, id === 'kick' ? .01 : .01, Math.sin(ang || 0) * (rn || 0) * p.R)); w.project(camera); return { x: (w.x + 1) / 2 * stage.clientWidth, y: (1 - w.y) / 2 * stage.clientHeight }; }, voices, get ac() { return AC && AC.state; }, strike, P, hatPedal, setBeat, setFinish, get hits() { return hits; }, get loaded() { return loaded; }, total, BUF, camera, pick, tapAt };
requestAnimationFrame(t => { last = t; frame(t); });
})();
