/* 砍柴 Chop Wood —— three.js 3D 场景 + 真实录音（Freesound CC0，见 assets/CREDITS.txt）
 * 斧子挥下 → 木屑飞溅、原木逐渐开裂 → 劈成两半飞落 → 自动码到旁边的柴堆。中心劈得快，偏了会擦边。
 */
(() => {
'use strict';
const TH = window.THREE;
const tr = window.PK_I18N.t;
const $ = id => document.getElementById(id);
const BASE = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*(\?.*)?$/, '');
const MANIFEST = {"chop":["chop_1","chop_2","chop_3","chop_4","chop_5","chop_6","chop_7","chop_8","chop_9","chop_10","chop_11","chop_12","chop_13","chop_14","chop_15"],"thunk":["thunk_1","thunk_2","thunk_3","thunk_4"],"split":["split_1","split_2","split_3","split_4","split_5","split_6","split_7","split_8"],"crack":["crack_1","crack_2","crack_3"],"fall":["fall_1","fall_2","fall_3","fall_4","fall_5","fall_6","fall_7","fall_8","fall_9","fall_10"],"glance":["glance_1","glance_2"],"whoosh":["whoosh_1","whoosh_2","whoosh_3"]};
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const PI = Math.PI;
const LS = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } };
const LSset = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

/* ======================= 音频 ======================= */
let AC = null, out = null, bus = null, wet = null, ambG = null, ambSrc = null;
let sndOn = LS('cw_snd', '1') !== '0', vibOn = LS('cw_vib', '1') !== '0', ambOn = LS('cw_amb', '1') !== '0';
const RAW = {}, BUF = {}, OFS = {}, LAST = {};
let loaded = 0, total = 0, decodeStarted = false;   // 林间环境声（forest）最后下载，不计入加载进度
for (const k in MANIFEST) total += MANIFEST[k].length;
function makeIR(ctx) { // 户外：短、稀疏的反射（树林里的回声），不是房间混响
  const sr = ctx.sampleRate, len = Math.floor(sr * .9), ir = ctx.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch); let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr; if (t < .012) { d[i] = 0; continue; }
      lp += (Math.random() * 2 - 1 - lp) * clamp(.5 - t * .4, .06, .5);
      d[i] = lp * Math.exp(-t * 6.5) * (Math.random() < .004 ? 4 : 1);
    }
  }
  return ir;
}
function initAudio() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
      out = AC.createGain(); out.gain.value = sndOn ? 1 : 0;
      const comp = AC.createDynamicsCompressor();
      comp.threshold.value = -9; comp.knee.value = 6; comp.ratio.value = 4; comp.attack.value = .002; comp.release.value = .18;
      bus = AC.createGain(); bus.gain.value = .92;
      wet = AC.createGain(); wet.gain.value = .13;
      const conv = AC.createConvolver(); conv.buffer = makeIR(AC);
      ambG = AC.createGain(); ambG.gain.value = 0;
      bus.connect(comp); wet.connect(conv); conv.connect(comp); comp.connect(out); ambG.connect(out); out.connect(AC.destination);
      decodeAll();
    } catch (e) { AC = null; }
  }
  if (AC && AC.state === 'suspended') AC.resume().catch(() => {});
  startAmb();
}
function decodeOne(f) {
  if (BUF[f] || !RAW[f] || !AC) return;
  const ab = RAW[f]; RAW[f] = null;
  const done = b => {
    BUF[f] = b;
    if (f !== 'forest') { // 跳过 mp3 编码器前面的静音，挥下去立刻出声
      const d = b.getChannelData(0); let pk = 0; for (let i = 0; i < Math.min(d.length, 9000); i++) pk = Math.max(pk, Math.abs(d[i]));
      let i0 = 0; const th = pk * .05; while (i0 < d.length && Math.abs(d[i0]) < th) i0++;
      OFS[f] = Math.max(0, i0 - 30) / b.sampleRate;
    }
    if (f === 'forest') startAmb(); else { loaded++; progress(); }
  };
  try { const p = AC.decodeAudioData(ab, done, () => { loaded++; progress(); }); if (p && p.catch) p.catch(() => {}); } catch (e) { loaded++; progress(); }
}
function decodeAll() { decodeStarted = true; for (const f in RAW) decodeOne(f); }
function loadSamples() {
  // 先下劈砍 / 落地的音效，219KB 的林间环境声最后下（它只是背景，不影响第一下的声音）
  const all = []; for (const k in MANIFEST) all.push(...MANIFEST[k]);
  const fetchOne = f => fetch(BASE + 'assets/' + f + '.mp3', { priority: f === 'forest' ? 'low' : 'auto' }).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(ab => { RAW[f] = ab; if (AC) decodeOne(f); })
    .catch(() => { if (f !== 'forest') { loaded++; progress(); } });
  Promise.all(all.map(fetchOne)).then(() => fetchOne('forest'));
}
// 播放一类声音：轮换（不连续用同一条）+ 轻微变调
function play(kind, gain, rate, pan, delay) {
  if (!AC || !MANIFEST[kind]) return;
  const list = MANIFEST[kind].filter(f => BUF[f]); if (!list.length) return;
  let f = pickOne(list); if (list.length > 2) { let n = 0; while (f === LAST[kind] && n++ < 6) f = pickOne(list); }
  LAST[kind] = f;
  const t = AC.currentTime + (delay || 0);
  const src = AC.createBufferSource(); src.buffer = BUF[f];
  src.playbackRate.value = (rate || 1) * (1 + rand(-.04, .04));
  const g = AC.createGain(); g.gain.value = gain;
  src.connect(g); let node = g;
  if (AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = clamp(pan || 0, -.8, .8); g.connect(p); node = p; }
  node.connect(bus); node.connect(wet);
  src.start(t, OFS[f] || 0);
}
function startAmb() {
  if (!AC || ambSrc || !BUF.forest || !ambOn) return;
  ambSrc = AC.createBufferSource(); ambSrc.buffer = BUF.forest; ambSrc.loop = true; ambSrc.connect(ambG); ambSrc.start();
  ambG.gain.cancelScheduledValues(AC.currentTime); ambG.gain.setTargetAtTime(.16, AC.currentTime, 1.2);
}
function stopAmb() {
  if (!ambSrc) return; const s = ambSrc; ambSrc = null;
  ambG.gain.setTargetAtTime(0, AC.currentTime, .3); try { s.stop(AC.currentTime + 1.5); } catch (e) {}
}
function vib(ms) { if (vibOn && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
function syncBtns() {
  $('btnSnd').classList.toggle('off', !sndOn); $('btnSnd').textContent = sndOn ? '🔊' : '🔇'; $('btnVib').classList.toggle('off', !vibOn);
  $('btnAmb').classList.toggle('on', ambOn); $('btnAmb').classList.toggle('off', !ambOn);
}
$('btnSnd').addEventListener('click', () => { sndOn = !sndOn; LSset('cw_snd', sndOn ? '1' : '0'); initAudio(); if (out) out.gain.value = sndOn ? 1 : 0; syncBtns(); });
$('btnVib').addEventListener('click', () => { vibOn = !vibOn; LSset('cw_vib', vibOn ? '1' : '0'); if (vibOn) vib(20); syncBtns(); });
$('btnAmb').addEventListener('click', () => { ambOn = !ambOn; LSset('cw_amb', ambOn ? '1' : '0'); initAudio(); if (ambOn) startAmb(); else stopAmb(); syncBtns(); });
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
    if (loadShown || !playHinted) { playHinted = true; hint(matchMedia('(hover:hover) and (pointer:fine)').matches ? 'hint.keys' : 'hint.play', 6500); }
  } else if (decodeStarted && loaded < total) { loadShown = true; hint('hint.load', 0, { p }); }
}

/* ======================= 程序化贴图 ======================= */
function cvs(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
let maxAniso = 4;
function texOf(c, srgb, rep) {
  const t = new TH.CanvasTexture(c); if (srgb) t.colorSpace = TH.SRGBColorSpace;
  t.anisotropy = maxAniso;
  if (rep) { t.wrapS = t.wrapT = TH.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
// 简易值噪声（贴图用）
function noise2(seed) {
  const N = 64, g = new Float32Array(N * N); let s = seed * 9301 + 49297;
  for (let i = 0; i < g.length; i++) { s = (s * 9301 + 49297) % 233280; g[i] = s / 233280; }
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const at = (a, b) => g[((b % N + N) % N) * N + ((a % N + N) % N)];
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
  };
}
function speckle(x, w, h, n, cols, smin, smax, alpha) {
  for (let i = 0; i < n; i++) { x.globalAlpha = alpha * rand(.4, 1); x.fillStyle = pickOne(cols); const s = rand(smin, smax); x.fillRect(rand(0, w), rand(0, h), s, s * rand(.5, 1.6)); }
  x.globalAlpha = 1;
}
// 树皮：u 绕一圈，v 沿高度。返回 { map, bump }
const BARK = {
  oak: { base: '#5b4636', dark: '#241a13', light: '#857059', kind: 'fissure' },
  pine: { base: '#7b4d34', dark: '#2e1a10', light: '#a87556', kind: 'plate' },
  birch: { base: '#e7e2d6', dark: '#1d1a17', light: '#fbf9f2', kind: 'birch' },
  elm: { base: '#6b5a49', dark: '#2a2119', light: '#94826c', kind: 'fissure' },
  stump: { base: '#4b3a2d', dark: '#1d1510', light: '#776350', kind: 'fissure', moss: true },
};
function barkTex(type) {
  const B = BARK[type], W = 512, H = 512, c = cvs(W, H), x = c.getContext('2d'), bc = cvs(W, H), bx = bc.getContext('2d');
  x.fillStyle = B.base; x.fillRect(0, 0, W, H); bx.fillStyle = '#888'; bx.fillRect(0, 0, W, H);
  const nz = noise2(Math.random() * 1000 | 0);
  if (B.kind === 'birch') {
    const im = x.getImageData(0, 0, W, H), d = im.data;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = (j * W + i) * 4, n = nz(i / 40, j / 90) * 26 - 13 + rand(-6, 6); d[k] += n; d[k + 1] += n; d[k + 2] += n * .9; }
    x.putImageData(im, 0, 0);
    // 横向皮孔
    for (let i = 0; i < 260; i++) {
      const y = rand(0, H), x0 = rand(0, W), len = rand(6, 60), th = rand(1, 3.5);
      x.fillStyle = Math.random() < .8 ? '#3a332c' : '#7a6a58'; x.globalAlpha = rand(.5, .95);
      x.beginPath(); x.ellipse(x0, y, len / 2, th / 2, 0, 0, PI * 2); x.fill();
      bx.fillStyle = '#555'; bx.beginPath(); bx.ellipse(x0, y, len / 2, th / 2, 0, 0, PI * 2); bx.fill();
    }
    // 黑色疤块
    for (let i = 0; i < 10; i++) {
      const cx = rand(0, W), cy = rand(0, H); x.globalAlpha = rand(.7, 1); x.fillStyle = '#16120f';
      x.beginPath(); x.moveTo(cx - rand(10, 30), cy); x.quadraticCurveTo(cx, cy - rand(8, 22), cx + rand(10, 30), cy); x.quadraticCurveTo(cx, cy + rand(8, 22), cx - rand(10, 30), cy); x.fill();
    }
    x.globalAlpha = 1;
  } else if (B.kind === 'plate_old') {
    // 松树：不规则鳞片 + 深色缝隙
    x.fillStyle = B.dark; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 230; i++) {
      const cx = rand(-20, W + 20), cy = rand(-20, H + 20), w = rand(18, 46), h = rand(30, 90);
      const g = x.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
      const l = rand(-.12, .12);
      g.addColorStop(0, shade(B.base, l - .12)); g.addColorStop(.5, shade(B.light, l)); g.addColorStop(1, shade(B.base, l - .18));
      x.fillStyle = g; x.beginPath();
      const pts = 7; for (let k = 0; k < pts; k++) { const a = k / pts * PI * 2; const r = (.82 + Math.random() * .3); x.lineTo(cx + Math.cos(a) * w / 2 * r, cy + Math.sin(a) * h / 2 * r); }
      x.closePath(); x.fill();
      bx.fillStyle = '#b8b8b8'; bx.beginPath(); for (let k = 0; k < pts; k++) { const a = k / pts * PI * 2; bx.lineTo(cx + Math.cos(a) * w / 2 * .9, cy + Math.sin(a) * h / 2 * .9); } bx.closePath(); bx.fill();
    }
    bx.globalCompositeOperation = 'multiply'; bx.fillStyle = '#666'; bx.globalAlpha = .0; bx.globalCompositeOperation = 'source-over';
  } else {
    // 橡树 / 榆树 / 树桩：竖向拉长的噪声 → 深沟 + 突起的脊（颜色和凹凸用同一份）
    const nzA = noise2(Math.random() * 1000 | 0), nzB = noise2(Math.random() * 1000 | 0);
    const im = x.getImageData(0, 0, W, H), d = im.data, bim = bx.getImageData(0, 0, W, H), bd = bim.data;
    const cD = hexRGB(B.dark), cB = hexRGB(B.base), cL = hexRGB(B.light);
    const PL = B.kind === 'plate', P = PL ? 28 : 64;   // 噪声周期（让左右能无缝接上）；松树：更宽的鳞片
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const u = i / W * P;
      let v = PL ? (() => { const f = Math.abs(nzA(u, j / 30) * 2 - 1) + (nzB(u * 3, j / 10) - .5) * .12, g2 = Math.abs(nzB(u * 1.7 + 7, j / 18) * 2 - 1); return Math.min(smooth(.03, .16, f), smooth(.02, .1, g2) * .5 + .5) * (.62 + nzB(u * .6, j / 40) * .38); })() : nzA(u, j / 58) * .55 + nzB(u * 2, j / 24) * .3 + nzA(u * 4, j / 9 + 50) * .15;
      v = PL ? v : clamp((v - .28) / .5, 0, 1);
      const k = (j * W + i) * 4;
      let c0, c1, t;
      if (v < .35) { c0 = cD; c1 = cB; t = smooth(.05, .35, v); } else { c0 = cB; c1 = cL; t = smooth(.45, 1, v); }
      const n = rand(-10, 10);
      d[k] = lerp(c0[0], c1[0], t) + n; d[k + 1] = lerp(c0[1], c1[1], t) + n; d[k + 2] = lerp(c0[2], c1[2], t) + n * .8;
      const bv = 30 + v * 200; bd[k] = bd[k + 1] = bd[k + 2] = bv;
    }
    x.putImageData(im, 0, 0); bx.putImageData(bim, 0, 0);
    // 少量更深的裂缝
    for (let i = 0; i < 18; i++) {
      let px = rand(0, W), py = rand(-40, H * .6); const wdt = rand(1.5, 3.5);
      x.strokeStyle = B.dark; x.lineWidth = wdt; x.globalAlpha = rand(.4, .8); x.lineCap = 'round';
      x.beginPath(); x.moveTo(px, py); const L = rand(60, 260);
      for (let yy = 0; yy < L; yy += 14) { px += rand(-4, 4); py += 14; x.lineTo(px, py); }
      x.stroke();
    }
    x.globalAlpha = 1;
    if (B.moss) {
      for (let i = 0; i < 40; i++) {
        const cx = rand(0, W), cy = rand(H * .62, H + 20), r = rand(10, 40);
        const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(84,104,44,.5)'); g.addColorStop(1, 'rgba(70,96,36,0)');
        x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, PI * 2); x.fill();
      }
    }
  }
  // 整体噪声明暗
  speckle(x, W, H, 1800, [B.dark, B.light], 1, 3, .25);
  const map = texOf(c, true), bump = texOf(bc, false);
  map.wrapS = bump.wrapS = TH.RepeatWrapping;
  return { map, bump };
}
function hexRGB(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
function shade(hex, k) { // k: -1..1
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
  if (k < 0) { r *= 1 + k; g *= 1 + k; b *= 1 + k; } else { r += (255 - r) * k; g += (255 - g) * k; b += (255 - b) * k; }
  return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
}
// 端面（年轮）：返回 canvas，可以再往上画裂纹
const WOOD = {
  oak: { sap: '#e2c493', heart: '#b98a55', ring: '#8a6236', bark: '#3a2a1e' },
  pine: { sap: '#f0d7a4', heart: '#d8a76a', ring: '#a46b38', bark: '#4b2a19' },
  birch: { sap: '#f1e2c4', heart: '#e2c99d', ring: '#b49466', bark: '#d8d2c4' },
  elm: { sap: '#dcc092', heart: '#a77c4c', ring: '#7a5530', bark: '#3b3026' },
  stump: { sap: '#c9ae84', heart: '#a88760', ring: '#6f5536', bark: '#33271d' },
};
function endGrain(type, rings, opts) {
  const S = 512, c = cvs(S, S), x = c.getContext('2d'), W = WOOD[type], C = S / 2, R = S / 2 - 2;
  const nz = noise2(Math.random() * 1000 | 0), ox = rand(-.08, .08) * R, oy = rand(-.08, .08) * R; // 髓心略偏
  // 底色：心材 → 边材
  const g = x.createRadialGradient(C + ox, C + oy, 0, C, C, R);
  g.addColorStop(0, shade(W.heart, -.08)); g.addColorStop(.55, W.heart); g.addColorStop(.7, W.sap); g.addColorStop(.93, W.sap); g.addColorStop(.95, shade(W.bark, .1)); g.addColorStop(1, W.bark);
  x.fillStyle = g; x.fillRect(0, 0, S, S);
  // 年轮：带抖动的同心圈
  for (let i = 1; i <= rings; i++) {
    const rr = R * .93 * Math.pow(i / rings, .92);
    x.strokeStyle = W.ring; x.globalAlpha = rand(.18, .5); x.lineWidth = rand(.8, 2.6) * (S / 512);
    x.beginPath();
    for (let k = 0; k <= 96; k++) {
      const a = k / 96 * PI * 2, wob = 1 + (nz(Math.cos(a) * 2 + i * .3, Math.sin(a) * 2) - .5) * .07;
      const f = rr / R, px = C + ox * (1 - f) + Math.cos(a) * rr * wob, py = C + oy * (1 - f) + Math.sin(a) * rr * wob;
      k ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.stroke();
  }
  x.globalAlpha = 1;
  // 髓心
  x.fillStyle = shade(W.ring, -.3); x.beginPath(); x.arc(C + ox, C + oy, 2.5, 0, PI * 2); x.fill();
  // 放射状干裂
  const checks = opts && opts.checks != null ? opts.checks : 3;
  for (let i = 0; i < checks; i++) {
    const a = rand(0, PI * 2), r0 = rand(.05, .35) * R, r1 = rand(.45, .9) * R;
    x.strokeStyle = 'rgba(30,18,10,.7)'; x.lineWidth = rand(1, 2.4); x.beginPath();
    for (let r = r0; r < r1; r += 6) { const aa = a + rand(-.03, .03); x.lineTo(C + ox + Math.cos(aa) * r, C + oy + Math.sin(aa) * r); }
    x.stroke();
  }
  // 锯痕：平行弧线
  x.globalAlpha = .08; x.strokeStyle = '#000'; x.lineWidth = 1;
  const sa = rand(0, PI), sx = C + Math.cos(sa) * S * 1.4, sy = C + Math.sin(sa) * S * 1.4;
  for (let r = S * 1.0; r < S * 1.9; r += rand(4, 9)) { x.beginPath(); x.arc(sx, sy, r, 0, PI * 2); x.stroke(); }
  x.globalAlpha = 1;
  // 斧痕（树桩上）
  if (opts && opts.cuts) {
    for (let i = 0; i < opts.cuts; i++) {
      const a = rand(-.5, .5) + (Math.random() < .5 ? 0 : PI / 2), cx = C + rand(-.6, .6) * R, cy = C + rand(-.6, .6) * R, L = rand(.15, .45) * R;
      x.save(); x.translate(cx, cy); x.rotate(a);
      x.fillStyle = 'rgba(25,15,8,.75)'; x.fillRect(-L / 2, -1.5, L, 3);
      x.fillStyle = 'rgba(255,240,210,.18)'; x.fillRect(-L / 2, 1.5, L, 2);
      x.restore();
    }
    // 风化：整体灰一点
    x.globalCompositeOperation = 'saturation'; x.fillStyle = 'rgba(128,128,128,.35)'; x.fillRect(0, 0, S, S); x.globalCompositeOperation = 'source-over';
    speckle(x, S, S, 900, ['#2a1c12', '#d9c39b'], 1, 3, .2);
  }
  speckle(x, S, S, 600, [shade(W.ring, -.2)], .6, 1.6, .25);
  return c;
}
// 劈开的里面：顺纹纤维（u 横跨直径，v 沿高度）
function splitFace(type, knot) {
  const W = 256, H = 512, c = cvs(W, H), x = c.getContext('2d'), Wd = WOOD[type];
  const g = x.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, shade(Wd.bark, .05)); g.addColorStop(.03, Wd.sap); g.addColorStop(.32, Wd.sap); g.addColorStop(.42, Wd.heart); g.addColorStop(.58, Wd.heart); g.addColorStop(.68, Wd.sap); g.addColorStop(.97, Wd.sap); g.addColorStop(1, shade(Wd.bark, .05));
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // 顺纹：细长的波浪线（年轮被劈开后的纹路）
  for (let i = 0; i < 70; i++) {
    let px = rand(4, W - 4); x.strokeStyle = Math.random() < .7 ? Wd.ring : shade(Wd.sap, .25); x.globalAlpha = rand(.12, .45); x.lineWidth = rand(.6, 2.2);
    x.beginPath(); x.moveTo(px, 0);
    for (let y = 0; y <= H; y += 16) { px += rand(-1.4, 1.4); x.lineTo(px, y); }
    x.stroke();
  }
  // 撕裂的纤维：亮色长条 + 暗色缝
  for (let i = 0; i < 40; i++) { const px = rand(0, W), py = rand(0, H), L = rand(20, 120); x.globalAlpha = rand(.15, .4); x.fillStyle = Math.random() < .5 ? '#fff4dc' : 'rgba(60,35,15,1)'; x.fillRect(px, py, rand(1, 3), L); }
  x.globalAlpha = 1;
  if (knot) {
    const cx = W * rand(.38, .62), cy = H * rand(.3, .7);
    for (let r = 26; r > 2; r -= 3) { x.strokeStyle = r > 14 ? Wd.ring : '#3a2312'; x.globalAlpha = .5; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy, r * .55, r * 1.25, 0, 0, PI * 2); x.stroke(); }
    x.globalAlpha = 1; x.fillStyle = '#4a2c16'; x.beginPath(); x.ellipse(cx, cy, 6, 14, 0, 0, PI * 2); x.fill();
  }
  speckle(x, W, H, 500, ['#5b3a1e', '#fff1d0'], .6, 1.6, .25);
  return c;
}
function groundTex() {
  const S = 1024, c = cvs(S, S), x = c.getContext('2d'), nz = noise2(7), nz2 = noise2(19);
  const im = x.createImageData(S, S), d = im.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const n = nz(i / 60, j / 60) * .6 + nz2(i / 14, j / 14) * .4, k = (j * S + i) * 4, gr = nz(i / 150 + 9, j / 150);
    const r = 92 + n * 50, g = 76 + n * 40, b = 56 + n * 26; // 泥土
    const gg = smooth(.42, .85, gr) * (.75 + nz2(i / 40 + 3, j / 40) * .25); // 草
    d[k] = lerp(r, 70, gg) + rand(-8, 8); d[k + 1] = lerp(g, 92, gg) + rand(-8, 8); d[k + 2] = lerp(b, 40, gg) + rand(-6, 6); d[k + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  // 落叶
  for (let i = 0; i < 900; i++) { x.globalAlpha = rand(.25, .6); x.fillStyle = pickOne(['#8a5a2b', '#a87334', '#6b4a24', '#c59a4f', '#5c6b2c']); x.beginPath(); x.ellipse(rand(0, S), rand(0, S), rand(2, 5), rand(1, 2.5), rand(0, PI), 0, PI * 2); x.fill(); }
  // 碎木屑
  for (let i = 0; i < 260; i++) { x.globalAlpha = rand(.25, .55); x.fillStyle = pickOne(['#c9a877', '#b8955f', '#a8875a', '#9c7a4e']); x.save(); x.translate(rand(0, S), rand(0, S)); x.rotate(rand(0, PI)); x.fillRect(-rand(1, 5), -.8, rand(2, 9), rand(1, 2.2)); x.restore(); }
  // 小草
  for (let i = 0; i < 5000; i++) { const px = rand(0, S), py = rand(0, S); if (nz(px / 150 + 9, py / 150) < .5) continue; x.globalAlpha = rand(.4, .9); x.strokeStyle = pickOne(['#4f6b2a', '#6b8a36', '#3d5520']); x.lineWidth = rand(.6, 1.2); x.beginPath(); x.moveTo(px, py); x.lineTo(px + rand(-2, 2), py - rand(2, 6)); x.stroke(); }
  x.globalAlpha = 1;
  return texOf(c, true, [5, 5]);
}
function haftTex() { // 白蜡木斧柄：顺纹
  const W = 128, H = 1024, c = cvs(W, H), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#b88c55'); g.addColorStop(.5, '#d4ab70'); g.addColorStop(1, '#b88c55');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { let px = rand(0, W); x.strokeStyle = Math.random() < .7 ? '#8a5f30' : '#e9c992'; x.globalAlpha = rand(.15, .5); x.lineWidth = rand(.6, 2); x.beginPath(); x.moveTo(px, 0); for (let y = 0; y <= H; y += 24) { px += rand(-1.2, 1.2); x.lineTo(px, y); } x.stroke(); }
  // 握手处磨得发暗发亮
  const gg = x.createLinearGradient(0, H * .62, 0, H); gg.addColorStop(0, 'rgba(60,35,15,0)'); gg.addColorStop(.3, 'rgba(60,35,15,.25)'); gg.addColorStop(1, 'rgba(50,28,12,.45)');
  x.globalAlpha = 1; x.fillStyle = gg; x.fillRect(0, 0, W, H);
  speckle(x, W, H, 400, ['#6b4520'], .5, 1.4, .3);
  return texOf(c, true);
}
function steelTex() { // 斧头：锻打的黑色钢 + 磨亮的刃口斜面（u: 从斧背到刃口）
  const S = 512, c = cvs(S, S), x = c.getContext('2d'), rc = cvs(S, S), rx = rc.getContext('2d');
  x.fillStyle = '#3c3f43'; x.fillRect(0, 0, S, S); rx.fillStyle = 'rgb(0,150,0)'; rx.fillRect(0, 0, S, S);
  // 锻打斑驳
  for (let i = 0; i < 260; i++) { const r = rand(6, 30), cx = rand(0, S), cy = rand(0, S); const gg = x.createRadialGradient(cx, cy, 0, cx, cy, r); const dk = Math.random() < .5; gg.addColorStop(0, dk ? 'rgba(15,15,18,.45)' : 'rgba(110,112,118,.3)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gg; x.fillRect(cx - r, cy - r, r * 2, r * 2); }
  // 锈点
  for (let i = 0; i < 120; i++) { x.globalAlpha = rand(.2, .55); x.fillStyle = pickOne(['#6b3a1c', '#8a4a20', '#4a2a16']); x.beginPath(); x.arc(rand(0, S * .7), rand(0, S), rand(1, 4), 0, PI * 2); x.fill(); }
  x.globalAlpha = 1;
  // 刃口斜面：u > 0.74 磨亮，带顺着刃口的细划痕
  const e0 = S * .74, gb = x.createLinearGradient(e0 - 18, 0, S, 0);
  gb.addColorStop(0, 'rgba(160,165,172,0)'); gb.addColorStop(.12, 'rgba(178,183,190,.95)'); gb.addColorStop(.85, 'rgba(214,218,224,1)'); gb.addColorStop(1, 'rgba(240,242,246,1)');
  x.fillStyle = gb; x.fillRect(e0 - 18, 0, S - e0 + 18, S);
  for (let i = 0; i < 260; i++) { const yy = rand(0, S), xx = rand(e0, S); x.strokeStyle = Math.random() < .5 ? 'rgba(90,95,102,.45)' : 'rgba(255,255,255,.5)'; x.lineWidth = rand(.4, 1); x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx + rand(-6, 6), yy + rand(-30, 30)); x.stroke(); }
  // 粗糙度：机身粗糙、刃口光滑
  const gr = rx.createLinearGradient(e0 - 18, 0, S, 0); gr.addColorStop(0, 'rgb(0,150,0)'); gr.addColorStop(.15, 'rgb(0,60,0)'); gr.addColorStop(1, 'rgb(0,38,0)');
  rx.fillStyle = gr; rx.fillRect(e0 - 18, 0, S - e0 + 18, S);
  for (let i = 0; i < 400; i++) { rx.fillStyle = 'rgba(0,' + (Math.random() < .5 ? 210 : 90) + ',0,.35)'; rx.fillRect(rand(0, e0), rand(0, S), rand(2, 10), rand(2, 10)); }
  return { map: texOf(c, true), rough: texOf(rc, false) };
}
function skyTex() {
  const c = cvs(16, 512), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#8fb0c8'); g.addColorStop(.45, '#bccbc6'); g.addColorStop(.6, '#b2c0b2'); g.addColorStop(1, '#6f7e66');
  x.fillStyle = g; x.fillRect(0, 0, 16, 512); return texOf(c, true);
}

/* ======================= 场景 ======================= */
const stage = $('stage'), cv = $('c');
let renderer = null;
try { renderer = new TH.WebGLRenderer({ canvas: cv, antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); } catch (e) { renderer = null; }
const V3 = (x, y, z) => new TH.Vector3(x, y, z);
const IS_TOUCH = matchMedia('(hover:none), (pointer:coarse)').matches;
const scene = new TH.Scene();
scene.background = skyTex();
scene.fog = new TH.Fog(0xaebdb0, 3.2, 13);
const camera = new TH.PerspectiveCamera(40, 1, .05, 40);
if (renderer) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_TOUCH ? 2 : 1.75));
  renderer.outputColorSpace = TH.SRGBColorSpace;
  renderer.toneMapping = TH.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = TH.PCFSoftShadowMap;
  maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const pm = new TH.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new TH.RoomEnvironment(), .04).texture;
  scene.environmentIntensity = .55;
  pm.dispose();
}
// 灯光：清晨的斜阳（软阴影）+ 天光
scene.add(new TH.HemisphereLight(0xd6e4f2, 0x4a3a28, .9));
const sun = new TH.DirectionalLight(0xffe9cc, 2.7);
sun.position.set(-2.2, 4.2, 2.4); sun.target.position.set(-.2, .3, -.2);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -1.9, right: 1.9, top: 1.9, bottom: -1.9, near: .5, far: 12 });
sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.shadow.radius = 3;
scene.add(sun, sun.target);
const fillL = new TH.DirectionalLight(0xbcd2ff, .45); fillL.position.set(2.5, 1.6, 2); scene.add(fillL);

function mesh(geo, mat, cast, recv) { const m = new TH.Mesh(geo, mat); m.castShadow = cast !== false; m.receiveShadow = recv !== false; return m; }
// 地面
const ground = mesh(new TH.PlaneGeometry(30, 30), new TH.MeshStandardMaterial({ map: groundTex(), roughness: .95, metalness: 0 }), false, true);
ground.rotation.x = -PI / 2; scene.add(ground);
// 远处的树（雾里渐隐）+ 灌木
const treeBark = barkTex('oak'); treeBark.map.repeat.set(1, 5); treeBark.bump.repeat.set(1, 5); treeBark.map.wrapT = treeBark.bump.wrapT = TH.RepeatWrapping;
const treeMat = new TH.MeshStandardMaterial({ map: treeBark.map, bumpMap: treeBark.bump, bumpScale: 1.2, roughness: 1, color: 0xb8b0a4 });
for (let i = 0; i < 30; i++) {
  const a = rand(-PI * .95, PI * .45) - PI / 2, d = rand(3.2, 10), r = rand(.12, .34);
  const t = mesh(new TH.CylinderGeometry(r * .85, r * 1.15, 9, 12), treeMat, false, false);
  t.position.set(Math.cos(a) * d - .4, 4.5, Math.sin(a) * d - 1); t.rotation.z = rand(-.03, .03); scene.add(t);
}
/* ---------- 树桩 ---------- */
const RS = .3, HS = .42;
const stumpBark = barkTex('stump'); stumpBark.map.repeat.set(4, 1); stumpBark.bump.repeat.set(4, 1);
const stumpTop = texOf(endGrain('stump', 46, { checks: 7, cuts: 26 }), true);
const stumpGeo = new TH.CylinderGeometry(RS, RS * 1.12, HS, 40, 4);
{ // 树桩不规则：底部外扩、侧面起伏
  const p = stumpGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), rr = Math.hypot(x, z); if (rr < 1e-4) continue;
    const a = Math.atan2(x, z), k = 1 + .045 * Math.sin(3 * a + 1) + .03 * Math.sin(7 * a) + (y < -HS / 2 + .02 ? .06 * Math.max(0, Math.sin(4 * a)) : 0);
    p.setX(i, x * k); p.setZ(i, z * k);
  }
  stumpGeo.translate(0, HS / 2, 0); stumpGeo.computeVertexNormals();
}
const stumpMats = [
  new TH.MeshStandardMaterial({ map: stumpBark.map, bumpMap: stumpBark.bump, bumpScale: 1.5, roughness: 1 }),
  new TH.MeshStandardMaterial({ map: stumpTop, bumpMap: stumpTop, bumpScale: .6, roughness: .9 }),
  new TH.MeshStandardMaterial({ color: 0x3a2c20, roughness: 1 }),
];
const stump = mesh(stumpGeo, stumpMats); scene.add(stump);

/* ---------- 斧子 ---------- */
const LH = .775, HEADY = .74;           // 斧柄长、斧头中心高度（斧子局部坐标，原点在柄尾）
const EDGE = V3(0, HEADY, -.149);        // 刃口中点（局部）
const axe = new TH.Group(); scene.add(axe);
{
  const hg = new TH.CylinderGeometry(.0152, .0182, LH, 20, 60); hg.translate(0, LH / 2, 0);
  const p = hg.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), t = y / LH; let x = p.getX(i), z = p.getZ(i);
    let k = 1; if (y < .06) k += Math.pow(1 - y / .06, 2) * .45;  // 柄尾的鼓包
    if (t > .86) k *= .9;
    x *= .66 * k; z *= 1.05 * k;                                     // 椭圆截面：长轴顺着刃口方向
    z += -.018 * Math.sin(PI * t) + .008 * Math.sin(2 * PI * t);      // 微微 S 形
    p.setX(i, x); p.setZ(i, z);
  }
  hg.computeVertexNormals();
  const haft = mesh(hg, new TH.MeshStandardMaterial({ map: haftTex(), roughness: .48, metalness: 0 }));
  axe.add(haft);
  // 斧头：侧面轮廓挤出，再把刃口那一侧压薄
  const sh = new TH.Shape();
  sh.moveTo(-.056, .029); sh.lineTo(-.02, .034); sh.lineTo(.03, .031);
  sh.quadraticCurveTo(.085, .034, .136, .076);
  sh.quadraticCurveTo(.163, 0, .134, -.073);
  sh.quadraticCurveTo(.08, -.036, .03, -.031); sh.lineTo(-.02, -.034); sh.lineTo(-.056, -.029);
  sh.quadraticCurveTo(-.06, 0, -.056, .029);
  const T = .036;
  const eg = new TH.ExtrudeGeometry(sh, { depth: T, bevelEnabled: true, bevelThickness: .003, bevelSize: .0025, bevelSegments: 2, curveSegments: 20, steps: 1 });
  eg.translate(0, 0, -T / 2);
  const q = eg.attributes.position, uv = eg.attributes.uv;
  for (let i = 0; i < q.count; i++) {
    const x = q.getX(i); let z = q.getZ(i);
    const t = clamp((x - .018) / .135, 0, 1);
    z *= lerp(1, .05, Math.pow(t, .85));             // 刃口变薄
    if (x < -.04) z *= 1.08;                          // 斧背略厚
    q.setZ(i, z);
    uv.setXY(i, (x + .062) / .23, (q.getY(i) + .08) / .16);
  }
  eg.computeVertexNormals();
  const st = steelTex();
  const head = mesh(eg, new TH.MeshPhysicalMaterial({ map: st.map, roughnessMap: st.rough, roughness: 1, metalness: 1, color: 0xffffff }));
  head.rotation.y = PI / 2; head.position.y = HEADY; axe.add(head);
  // 楔子：柄头露出斧头一点点
  const wedge = mesh(new TH.BoxGeometry(.003, .006, .03), new TH.MeshStandardMaterial({ color: 0x2a2a2a, metalness: .8, roughness: .4 }));
  wedge.position.set(0, LH + .002, 0); axe.add(wedge);
}

/* ---------- 原木 ---------- */
const TYPES = ['oak', 'pine', 'birch', 'elm'];
const TYPE_W = [.34, .26, .24, .16];
const HP_K = { oak: 1.12, pine: .95, birch: .85, elm: 1.3 };
let log = null, logN = 0;
function radialK(a) { return 1 + .035 * Math.sin(3 * a) + .02 * Math.sin(5 * a) + .012 * Math.sin(2 * a); }
function makeLog() {
  let r0 = Math.random(), type = TYPES[0];
  for (let i = 0; i < TYPES.length; i++) { if ((r0 -= TYPE_W[i]) < 0) { type = TYPES[i]; break; } }
  if (logN === 0) type = 'oak';
  const knot = logN > 0 && Math.random() < .3;
  const r = rand(.11, .175), h = rand(.3, .42);
  const L = { type, knot, r, h, hpMax: (.85 + (r - .11) * 8) * HP_K[type] + (knot ? 1.5 : 0), state: 'drop', dropT: 0, open: 0, jolt: 0, joltV: 0, hits: 0 };
  if (logN === 0) L.hpMax = 1.05;
  L.hp = L.hpMax;
  const bark = barkTex(type), brx = Math.max(1, Math.round(PI * r / h * 1.2)); bark.map.repeat.set(brx, 1); bark.bump.repeat.set(brx, 1);
  L.capC = endGrain(type, Math.round(r * 150 + rand(-4, 4)), { checks: Math.random() < .6 ? 2 : 0 });
  L.capBase = cvs(512, 512); L.capBase.getContext('2d').drawImage(L.capC, 0, 0);
  L.capTex = texOf(L.capC, true);
  // 裂纹路径：沿劈开方向（端面贴图中间的横线）
  L.crack = []; for (let u = -1; u <= 1.001; u += .05) L.crack.push([u, rand(-.012, .012) + (Math.abs(u) > .5 ? rand(-.02, .02) : 0)]);
  L.branches = Array.from({ length: 4 }, () => ({ u: rand(-.7, .7), a: rand(-.9, .9), l: rand(.08, .22) }));
  const faceTex = texOf(splitFace(type, knot), true);
  const mats = {
    bark: new TH.MeshStandardMaterial({ map: bark.map, bumpMap: bark.bump, bumpScale: type === 'birch' ? .5 : 1.4, roughness: .95 }),
    cap: new TH.MeshStandardMaterial({ map: L.capTex, bumpMap: L.capTex, bumpScale: .5, roughness: .85 }),
    face: new TH.MeshStandardMaterial({ map: faceTex, bumpMap: faceTex, bumpScale: .7, roughness: .82 }),
  };
  L.mats = mats; L.texs = [bark.map, bark.bump, L.capTex, faceTex];
  const knots = knot ? Array.from({ length: 1 + (Math.random() * 3 | 0) }, () => ({ a: rand(0, PI * 2), y: rand(-.3, .3) * h, s: rand(.018, .03) })) : [];
  L.halves = [1, -1].map(s => {
    const geo = new TH.CylinderGeometry(r, r, h, 28, 2, false, s > 0 ? 0 : PI, PI);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), rr = Math.hypot(x, z); if (rr < 1e-5) continue; const k = radialK(Math.atan2(x, z)); p.setX(i, x * k); p.setZ(i, z * k); }
    geo.computeVertexNormals();
    const inner = new TH.Group();
    const side = mesh(geo, [mats.bark, mats.cap, mats.cap]); inner.add(side);
    const face = mesh(new TH.PlaneGeometry(2 * r * .995, h * .995), mats.face); face.rotation.y = s > 0 ? -PI / 2 : PI / 2; face.position.x = s * .0006; inner.add(face);
    for (const kn of knots) {
      const a = ((kn.a % (2 * PI)) + 2 * PI) % (2 * PI); if ((s > 0) !== (a < PI)) continue;
      const k = mesh(new TH.SphereGeometry(1, 10, 8), mats.bark); const rr = r * radialK(a);
      k.scale.set(kn.s, kn.s * 1.4, kn.s * .6); k.position.set(Math.sin(a) * rr, kn.y, Math.cos(a) * rr); k.lookAt(Math.sin(a) * 9, kn.y, Math.cos(a) * 9); inner.add(k);
    }
    const com = s * 4 * r / (3 * PI);
    inner.position.x = -com;
    const g = new TH.Group(); g.add(inner); scene.add(g);
    // 刚体采样点（相对质心）
    const pts = [];
    for (let k = 0; k <= 6; k++) { const a = (s > 0 ? 0 : PI) + k / 6 * PI; for (const y of [-h / 2, h / 2]) pts.push(V3(Math.sin(a) * r - com, y, Math.cos(a) * r)); }
    return { g, s, com, pts, r, L: null, p: V3(), v: V3(), q: new TH.Quaternion(), w: V3(), sleep: 0, state: 'log', hitSnd: 0, t: 0 };
  });
  L.halves.forEach(hf => { hf.L = L; });
  log = L; logN++;
  drawCrack(L);
  updLog(L, 0);
  updHud();
  if (knot && !LS('cw_knot', '')) { LSset('cw_knot', '1'); hint('hint.knot', 3500); }
  return L;
}
function drawCrack(L) {
  const x = L.capC.getContext('2d'), S = 512, C = S / 2, R = S / 2 - 2;
  x.drawImage(L.capBase, 0, 0);
  const pr = 1 - L.hp / L.hpMax; if (pr <= 0.001) { L.capTex.needsUpdate = true; return; }
  const ext = .25 + pr * .8;
  x.strokeStyle = 'rgba(28,16,8,.92)'; x.lineCap = 'round'; x.lineJoin = 'round';
  for (const dir of [-1, 1]) {
    x.lineWidth = 1.5 + pr * 7; x.beginPath(); x.moveTo(C, C);
    for (const [u, dv] of L.crack) { if (u * dir < 0 || Math.abs(u) > ext) continue; x.lineTo(C + u * R, C + dv * R); }
    x.stroke();
  }
  x.lineWidth = 1 + pr * 2;
  for (const b of L.branches) { if (Math.abs(b.u) > ext * .9 || pr < .35) continue; x.beginPath(); x.moveTo(C + b.u * R, C); x.lineTo(C + (b.u + Math.cos(b.a) * b.l * (b.u < 0 ? -1 : 1)) * R, C + Math.sin(b.a) * b.l * R); x.stroke(); }
  // 刚砍的新茬：亮色毛边
  x.strokeStyle = 'rgba(255,236,196,.55)'; x.lineWidth = 1.2;
  x.beginPath(); for (const [u, dv] of L.crack) { if (Math.abs(u) > ext) continue; x.lineTo(C + u * R, C + dv * R + 3 + pr * 3); } x.stroke();
  L.capTex.needsUpdate = true;
}
function disposeLog(L) {
  for (const hf of L.halves) { scene.remove(hf.g); hf.g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  for (const k in L.mats) L.mats[k].dispose();
  for (const t of L.texs) t.dispose();
}
const _q = new TH.Quaternion(), _v = new TH.Vector3(), _v2 = new TH.Vector3(), ZAX = V3(0, 0, 1), XAX = V3(1, 0, 0), YAX = V3(0, 1, 0);
// 立着的原木：两半绕底部中线微微张开（裂缝），被砍时整根轻轻一震
function updLog(L, dt) {
  if (!L) return false;
  let act = false;
  let baseY = HS;
  if (L.state === 'drop') {
    L.dropT += dt; const t = L.dropT, T0 = .32;
    if (t < T0) baseY = HS + .55 * (1 - (t / T0) * (t / T0)); else {
      const k = t - T0; baseY = HS + Math.abs(Math.sin(k * 22)) * .012 * Math.exp(-k * 14);
      if (!L.landed) { L.landed = true; play('thunk', .32, rand(.92, 1.02), 0); play('fall', .28, rand(.95, 1.05), 0); }
      if (k > .3) L.state = 'stand';
    }
    act = true;
  }
  if (L.state === 'drop' || L.state === 'stand') {
    for (let n = Math.ceil(dt / .004), h = dt / n, i = 0; i < n; i++) { L.joltV += (-L.jolt * 1600 - L.joltV * 30) * h; L.jolt += L.joltV * h; } // 小步长积分，低帧率也不会发散
    const target = (1 - L.hp / L.hpMax) * .05;
    L.open += (target - L.open) * Math.min(1, dt * 18);
    if (Math.abs(L.jolt) > 1e-5 || Math.abs(L.open - target) > 1e-4) act = true;
    for (const hf of L.halves) {
      const a = -hf.s * (L.open + L.jolt * .25);
      _q.setFromAxisAngle(ZAX, a);
      _v.set(hf.com, L.h / 2, 0).applyQuaternion(_q);
      hf.g.position.set(_v.x, baseY + _v.y - Math.abs(L.jolt) * .02, _v.z); hf.g.quaternion.copy(_q);
      hf.p.copy(hf.g.position); hf.q.copy(_q);
    }
  }
  return act;
}

/* ---------- 柴堆 ---------- */
const pile = [];           // 已码好的半块
{
  const rb = barkTex('elm'); rb.map.repeat.set(1, 4); rb.bump.repeat.set(1, 4); rb.map.wrapT = rb.bump.wrapT = TH.RepeatWrapping;
  const rm = new TH.MeshStandardMaterial({ map: rb.map, bumpMap: rb.bump, bumpScale: 1.2, roughness: 1 });
  for (const z of [-.47, -.73, -.97, -1.23]) {
    const g = new TH.CylinderGeometry(.035, .04, .98, 14); g.rotateZ(PI / 2);
    const m = mesh(g, rm); m.position.set(-.98 + rand(-.02, .02), .035, z + rand(-.02, .02)); m.rotation.y = rand(-.05, .05); scene.add(m);
  }
}
const PILE0 = V3(-.98, 0, -.6);
const PILE_MAX = 44;
function pileSlot(i, hf) { // 两垛，每垛 5/4/5/4/4 交错码放；偶数排劈面朝上，奇数排劈面朝下
  const per = 22, row = [5, 4, 5, 4, 4];
  const stack = Math.floor(i / per) % 2, j = i % per;
  let r = 0, c = j; while (r < row.length - 1 && c >= row[r]) { c -= row[r]; r++; }
  const n = row[r], up = r % 2 === 0;
  const R = hf.r, com = Math.abs(hf.com);
  const y = .072 + Math.floor(r / 2) * .29 + (up ? R - com : .15 + com) + .004;
  return { pos: V3(PILE0.x + (c - (n - 1) / 2) * .2 + rand(-.012, .012), y, PILE0.z - stack * .5 + rand(-.03, .03)), q: pileQuat(hf.s, up) };
}
function pileQuat(s, up) { // 半块横放：高度方向 → -z，劈面（法线 -s·x）朝下或朝上
  const q1 = new TH.Quaternion().setFromAxisAngle(XAX, -PI / 2);
  const q2 = new TH.Quaternion().setFromAxisAngle(ZAX, (up ? -1 : 1) * s * PI / 2);
  return q2.multiply(q1);
}

/* ---------- 木屑粒子 ---------- */
const NP = 320;
const pMat = new TH.MeshStandardMaterial({ roughness: .9, metalness: 0 });
const pMesh = new TH.InstancedMesh(new TH.BoxGeometry(1, 1, 1), pMat, NP);
pMesh.castShadow = true; pMesh.receiveShadow = false; pMesh.instanceMatrix.setUsage(TH.DynamicDrawUsage); pMesh.frustumCulled = false;
scene.add(pMesh);
const parts = []; let pI = 0;
const _m = new TH.Matrix4(), _e = new TH.Euler(), _s = new TH.Vector3(), _c = new TH.Color();
for (let i = 0; i < NP; i++) { parts.push({ on: false, p: V3(), v: V3(), r: V3(), w: V3(), s: V3(), life: 0, rest: false }); _m.makeScale(0, 0, 0); pMesh.setMatrixAt(i, _m); pMesh.setColorAt(i, _c.set(0xffffff)); }
function spawn(kind, at, dir, n, type) {
  const Wd = WOOD[type || 'oak'], Bk = BARK[type || 'oak'];
  for (let k = 0; k < n; k++) {
    const idx = pI, P = parts[idx]; pI = (pI + 1) % NP;
    P.on = true; P.rest = false; P.life = 0;
    P.p.copy(at).add(_v.set(rand(-.02, .02), rand(0, .015), rand(-.03, .03)));
    const sp = kind === 'splinter' ? rand(1.2, 2.6) : rand(.8, 2.4);
    P.v.set(dir.x * sp + rand(-.7, .7), rand(1.2, 3.0), dir.z * sp + rand(-.6, .6));
    P.r.set(rand(0, 6), rand(0, 6), rand(0, 6)); P.w.set(rand(-25, 25), rand(-25, 25), rand(-25, 25));
    let col;
    if (kind === 'chip') { P.s.set(rand(.01, .028), rand(.003, .007), rand(.008, .022)); col = Math.random() < .7 ? Wd.sap : Wd.heart; }
    else if (kind === 'bark') { P.s.set(rand(.012, .035), rand(.004, .009), rand(.01, .03)); col = Math.random() < .6 ? Bk.base : Bk.dark; }
    else { P.s.set(rand(.003, .006), rand(.003, .006), rand(.04, .09)); col = Wd.sap; }
    pMesh.setColorAt(idx, _c.set(col).multiplyScalar(kind === 'bark' ? 1 : rand(.62, .82)));
  }
  pMesh.instanceColor.needsUpdate = true;
}
function heightAt(x, z) { return Math.hypot(x, z) < RS * .98 ? HS : 0; }
function updParts(dt) {
  let act = false, any = false;
  for (let i = 0; i < NP; i++) {
    const P = parts[i]; if (!P.on) continue; any = true;
    P.life += dt;
    if (!P.rest) {
      act = true;
      P.v.y -= 9.8 * dt; P.v.multiplyScalar(1 - dt * .6);
      P.p.addScaledVector(P.v, dt); P.r.addScaledVector(P.w, dt);
      const hy = heightAt(P.p.x, P.p.z) + P.s.y * .5;
      if (P.p.y < hy && P.v.y < 0) {
        P.p.y = hy; P.v.y *= -.28; P.v.x *= .45; P.v.z *= .45; P.w.multiplyScalar(.4);
        if (Math.abs(P.v.y) < .25) { P.rest = true; P.r.x = Math.round(P.r.x / PI) * PI; P.r.z = Math.round(P.r.z / PI) * PI; }
      }
    }
    let sc = 1; const LIFE = 9;
    if (P.life > LIFE) { sc = 1 - (P.life - LIFE) / 1.2; act = true; if (sc <= 0) { P.on = false; sc = 0; } }
    _e.set(P.r.x, P.r.y, P.r.z); _q.setFromEuler(_e); _s.copy(P.s).multiplyScalar(sc);
    _m.compose(P.p, _q, _s); pMesh.setMatrixAt(i, _m);
  }
  if (any) pMesh.instanceMatrix.needsUpdate = true;
  return act;
}

/* ======================= 挥斧 ======================= */
const WIND = .3, AI = -1.42;
const EDGE_LEN = EDGE.length();
// 斧子姿态 = { piv: 柄尾位置, a: 绕 x 轴的角度 }；poseAt：让刃口落在 target 上
function poseAt(tx, ty, tz, a) { _v.copy(EDGE).applyAxisAngle(XAX, a); return { piv: V3(tx - _v.x, ty - _v.y, tz - _v.z), a }; }
const RESTP = () => poseAt(.1, HS - .022, .235, -1.3);    // 不砍的时候：斧子劈在树桩前沿上
const SW = { st: 'rest', t: 0, a: -1.3, from: null, to: null, hold: null, aim: 0, aimT: 0, piv: V3(), kind: 'log', y: 0, queued: null, dur: .2, after: 'rest', aStuck: AI };
let hits = 0, splits = 0, allTime = parseInt(LS('cw_total', '0'), 10) || 0, shake = 0, hoverAim = false;
const easeIn = k => k * k * k, easeOut = k => 1 - (1 - k) * (1 - k), easeIO = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
function logTop() { return log ? HS + log.h : HS; }
function contactY() { return log && log.state !== 'split' ? logTop() : HS; }
function pivotFor(aimX, y) { return poseAt(aimX, y, 0, AI).piv; }
function curPose() { return { piv: axe.position.clone(), a: SW.a }; }
function swing(aimX) {
  aimX = clamp(aimX, -RS * .85, RS * .85);
  if (!(SW.st === 'rest' || SW.st === 'reset')) { SW.queued = aimX; return; }
  if (log && log.state === 'drop') { SW.queued = aimX; return; }
  SW.aimT = aimX;
  let kind = 'stump', y = HS;
  if (log && log.state !== 'split') {
    const f = Math.abs(aimX) / log.r;
    kind = f <= .8 ? 'log' : f <= 1.05 ? 'glance' : 'stump';
    y = kind === 'stump' ? HS : logTop() - (kind === 'glance' ? .008 : 0);
    if (kind === 'stump' && Math.abs(aimX) < log.r * 1.25) { kind = 'glance'; y = logTop() - .01; }
  }
  SW.kind = kind; SW.y = y; SW.piv = pivotFor(aimX, y);
  const c = curPose();
  SW.from = c; SW.to = { piv: c.piv.clone().add(V3(0, .1, .06)), a: c.a + .32 };   // 先把斧子从木头里拔出来
  SW.st = 'lift'; SW.t = 0;
  aimLine.visible = false;
  if (SW.wasStuck) play('glance', .12, rand(.7, .8), 0);
}
function impact() {
  const at = V3(SW.aimT, SW.y, 0), side = Math.sign(SW.aimT) || (Math.random() < .5 ? -1 : 1);
  const pan = clamp(SW.aimT * 2, -.4, .4), type = log ? log.type : 'oak';
  hits++;
  if (SW.kind === 'log' && log) {
    const f = Math.abs(SW.aimT) / log.r;
    const dmg = (1.18 - f * .7) * rand(.92, 1.08);
    log.hp -= dmg; log.hits++;
    if (log.hp <= 0) { split(at, pan); return; }
    drawCrack(log);
    log.joltV -= 2.2;
    play('chop', .95, rand(.95, 1.05) * (log.knot ? 1.04 : 1), pan); play('thunk', .5, rand(.9, 1.0), pan);
    spawn('chip', at, V3(side * .4, 0, .5), 9 + (Math.random() * 6 | 0), type);
    spawn('chip', at, V3(-side * .4, 0, .4), 4, type);
    shake = Math.max(shake, .55); vib(18);
    SW.aStuck = AI - .03 / EDGE_LEN; SW.dur = .12; SW.after = 'rest';
  } else if (SW.kind === 'glance') {
    if (log) { log.hp -= .12; drawCrack(log); log.joltV -= .9; }
    play('glance', .8, rand(1.0, 1.12), pan); play('chop', .32, rand(1.08, 1.18), pan);
    spawn('bark', V3(side * (log ? log.r : RS * .8), SW.y - .03, 0), V3(side * 1.1, 0, .3), 7, type);
    spawn('chip', at, V3(side, 0, .2), 3, type);
    shake = Math.max(shake, .3); vib(10);
    SW.aStuck = AI + .1; SW.dur = .08; SW.after = 'reset';
    hint('hint.glance', 1800);
  } else {
    play('thunk', .85, rand(.82, .92), pan); play('chop', .55, rand(.8, .88), pan);
    spawn('chip', V3(SW.aimT, HS, 0), V3(side * .3, 0, .5), 6, 'stump');
    shake = Math.max(shake, .45); vib(14);
    SW.aStuck = AI - .02 / EDGE_LEN; SW.dur = .12; SW.after = 'rest';
  }
}
function split(at, pan) {
  const L = log; L.state = 'split'; splits++; allTime++; LSset('cw_total', String(allTime));
  L.hp = 0; drawCrack(L);
  play('split', 1.0, rand(.96, 1.04), pan); play('crack', .55, rand(.95, 1.08), pan, .012); play('thunk', .45, rand(.85, .95), pan);
  for (const hf of L.halves) {
    hf.state = 'fly'; hf.t = 0; hf.sleep = 0;
    hf.v.set(hf.s * rand(.85, 1.45), rand(.55, 1.15), rand(-.3, .25));
    hf.w.set(rand(-1.5, 1.5), rand(-1, 1), -hf.s * rand(5, 8.5));
    spawn('chip', V3(0, HS + L.h * rand(.3, 1), 0), V3(hf.s * .9, 0, .2), 8, L.type);
    spawn('splinter', V3(0, HS + L.h * rand(.4, 1), 0), V3(hf.s * .7, 0, .3), 3, L.type);
  }
  spawn('chip', at, V3(0, 0, .6), 10, L.type);
  shake = Math.max(shake, 1); vib(35);
  SW.aStuck = AI - (L.h - .012) / EDGE_LEN; SW.dur = .5; SW.after = 'reset';   // 斧子顺势劈到树桩上，停一下再拔出来放回树桩前沿
  updHud();
  if (splits === 10 || splits === 25 || splits === 50 || splits % 100 === 0) toast(tr('toast', { s: splits }));
  pendingLog = .95;
}
let pendingLog = 0;
function onStump(hf) { return (hf.state === 'fly' || hf.state === 'rest') && Math.hypot(hf.p.x, hf.p.z) < RS + .06 && hf.p.y > HS - .04; }
function updPending(dt) {
  if (pendingLog <= 0) return;
  pendingLog -= dt;
  if (pendingLog <= 0) { if (flying.some(onStump)) pendingLog = .05; else makeLog(); }
}
function updSwing(dt, now) {
  SW.t += dt;
  if (SW.st === 'rest') {
    SW.aim += (SW.aimT - SW.aim) * Math.min(1, dt * 14);
  } else if (SW.st === 'lift') {
    const k = Math.min(1, SW.t / .09), e = easeOut(k);
    axe.position.lerpVectors(SW.from.piv, SW.to.piv, e); SW.a = lerp(SW.from.a, SW.to.a, e);
    if (k >= 1) { SW.st = 'wind'; SW.t = 0; SW.from = curPose(); }
  } else if (SW.st === 'wind') {
    const k = Math.min(1, SW.t / .17), e = easeOut(k);
    SW.a = lerp(SW.from.a, WIND, e); axe.position.lerpVectors(SW.from.piv, SW.piv, e);
    if (k >= 1) { SW.st = 'down'; SW.t = 0; play('whoosh', .55, rand(.9, 1.1), clamp(SW.aimT * 2, -.4, .4)); }
  } else if (SW.st === 'down') {
    const k = Math.min(1, SW.t / .14); SW.a = lerp(WIND, AI, Math.pow(k, 2.3)); axe.position.copy(SW.piv);
    if (k >= 1) { SW.st = 'settle'; SW.t = 0; SW.a = AI; impact(); }
  } else if (SW.st === 'settle') {
    SW.a += (SW.aStuck - SW.a) * Math.min(1, dt * 40);
    if (SW.t > SW.dur) {
      if (SW.after === 'reset') { SW.st = 'reset'; SW.t = 0; SW.from = curPose(); SW.to = RESTP(); SW.wasStuck = false; }
      else { SW.st = 'rest'; SW.t = 0; SW.wasStuck = true; }
    }
  } else if (SW.st === 'reset') {
    const k = Math.min(1, SW.t / .5), e = easeIO(k);
    axe.position.lerpVectors(SW.from.piv, SW.to.piv, e); axe.position.y += Math.sin(PI * k) * .22;
    SW.a = lerp(SW.from.a, SW.to.a, e) + Math.sin(PI * k) * .5;
    if (k >= 1) { SW.st = 'rest'; SW.t = 0; SW.wasStuck = true; play('chop', .28, rand(.85, .95), .1); play('thunk', .22, rand(.95, 1.05), .1); spawn('chip', V3(.1, HS, .23), V3(.2, 0, .4), 3, 'stump'); }
  }
  if (SW.queued != null && (SW.st === 'rest' || SW.st === 'reset') && !(log && log.state === 'drop')) { const a = SW.queued; SW.queued = null; swing(a); }
  axe.quaternion.setFromAxisAngle(XAX, SW.a);
  if (SW.st === 'rest' && hoverAim && log && log.state === 'stand') {
    const x = SW.aim, r = log.r; aimLine.visible = Math.abs(x) < r * .99;
    aimLine.position.set(x, logTop() + .003, 0); aimLine.scale.set(1, 2 * Math.sqrt(Math.max(0, r * r - x * x)), 1);
    aimLine.material.color.set(Math.abs(x) / r <= .8 ? 0xffc46b : 0xff6b4a);
  } else aimLine.visible = false;
}
const aimLine = new TH.Mesh(new TH.PlaneGeometry(.006, 1), new TH.MeshBasicMaterial({ color: 0xffc46b, transparent: true, opacity: .75, depthWrite: false }));
aimLine.rotation.x = -PI / 2; aimLine.visible = false; scene.add(aimLine);

/* ======================= 劈开的两半：简单刚体 ======================= */
const _w = V3(), _r = V3(), _vc = V3(), _n = V3(0, 1, 0), _t2 = V3();
function stepHalf(hf, dt) {
  hf.v.y -= 9.8 * dt;
  hf.p.addScaledVector(hf.v, dt);
  // 角速度积分
  const wl = hf.w.length();
  if (wl > 1e-6) { _q.setFromAxisAngle(_w.copy(hf.w).divideScalar(wl), wl * dt); hf.q.premultiply(_q).normalize(); }
  // 接触：找最深的采样点
  let deep = 0, pt = null, wall = 0, wx = 0, wz = 0;
  for (const lp of hf.pts) {
    _v.copy(lp).applyQuaternion(hf.q).add(hf.p);
    const rr = Math.hypot(_v.x, _v.z);
    let d;
    if (rr < RS * .98 && _v.y < HS - .07) { // 树桩侧面：水平推出去，不往上弹
      const pen = RS * .98 - rr; if (pen > wall) { wall = pen; wx = _v.x / (rr || 1); wz = _v.z / (rr || 1); }
      d = -_v.y;
    } else d = heightAt(_v.x, _v.z) - _v.y;
    if (d > deep) { deep = d; pt = _v2.copy(_v); }
  }
  if (wall > 0) {
    hf.p.x += wx * wall; hf.p.z += wz * wall;
    const vn = hf.v.x * wx + hf.v.z * wz; if (vn < 0) { hf.v.x -= 1.3 * vn * wx; hf.v.z -= 1.3 * vn * wz; }
  }
  if (pt) {
    hf.p.y += deep;
    _r.subVectors(pt, hf.p);
    _vc.crossVectors(hf.w, _r).add(hf.v);
    if (_vc.y < 0) {
      const invI = 1 / (.3 * (hf.r * hf.r + hf.L.h * hf.L.h / 4));
      _t2.crossVectors(_r, _n); const j = -(1 + .22) * _vc.y / (1 + _t2.lengthSq() * invI);
      hf.v.y += j; hf.w.addScaledVector(_t2, j * invI);
      // 摩擦
      const fr = Math.min(1, 6 * dt * 10); hf.v.x *= 1 - fr * .35; hf.v.z *= 1 - fr * .35; hf.w.multiplyScalar(.9);
      if (_vc.y < -.9 && hf.hitSnd <= 0) {
        play('fall', clamp(-_vc.y / 4.5, .12, .75), rand(.92, 1.08) * (pt.y > .1 ? 1.06 : 1), clamp(hf.p.x, -.6, .6));
        hf.hitSnd = .14;
        spawn('chip', pt, V3(0, 0, 0), 2, hf.L.type);
      }
    }
  }
  hf.hitSnd -= dt;
}
function updHalves(dt) {
  let act = false;
  const list = log ? log.halves.slice() : [];
  for (const hf of flying) if (!list.includes(hf)) list.push(hf);
  for (const hf of list) {
    if (hf.state === 'fly') {
      act = true; hf.t += dt;
      const n = 4; for (let i = 0; i < n; i++) stepHalf(hf, dt / n);
      const vl = hf.v.length(), wl2 = hf.w.length();
      if ((vl < .1 && wl2 < .6) || (hf.t > 1.1 && vl < .6 && wl2 < 4)) hf.sleep += dt; else hf.sleep = 0;
      if (hf.sleep > .3 || hf.t > 2.6 || hf.p.y < -1) { hf.state = 'rest'; hf.t = 0; }
      hf.g.position.copy(hf.p); hf.g.quaternion.copy(hf.q);
      if (!flying.includes(hf)) flying.push(hf);
    } else if (hf.state === 'rest') {
      act = true; hf.t += dt;
      if (hf.t > (onStump(hf) ? .2 : .55)) {
        hf.state = 'topile'; hf.t = 0; hf.from = hf.p.clone(); hf.fq = hf.q.clone();
        if (pile.length >= PILE_MAX) clearPile();
        const sl = pileSlot(pileCount++, hf); hf.to = sl.pos; hf.tq = sl.q; pile.push(hf);
      }
    } else if (hf.state === 'topile') {
      act = true; hf.t += dt; const k = Math.min(1, hf.t / .62), e = easeIO(k);
      hf.g.position.lerpVectors(hf.from, hf.to, e); hf.g.position.y += Math.sin(PI * k) * .32;
      hf.g.quaternion.slerpQuaternions(hf.fq, hf.tq, e);
      if (k >= 1) { hf.state = 'pile'; play('fall', rand(.38, .55), rand(.98, 1.12), -.5); spawn('bark', hf.to, V3(0, 0, 0), 2, hf.L.type); const i = flying.indexOf(hf); if (i >= 0) flying.splice(i, 1); }
    }
  }
  return act;
}
const flying = []; let pileCount = 0;
function clearPile() {
  const logs = new Set(pile.map(h => h.L));
  for (const L of logs) if (L !== log) disposeLog(L);
  pile.length = 0; pileCount = 0;
}

/* ======================= 输入 ======================= */
const raycaster = new TH.Raycaster(), ndc = new TH.Vector2();
function aimFromScreen(px, py) {
  const r = cv.getBoundingClientRect();
  ndc.set((px - r.left) / r.width * 2 - 1, -(py - r.top) / r.height * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const o = raycaster.ray.origin, d = raycaster.ray.direction, y = contactY();
  if (Math.abs(d.y) < 1e-4) return 0;
  const t = (y - o.y) / d.y; if (t < 0) return 0;
  return o.x + d.x * t;
}
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); initAudio();
  const x = aimFromScreen(e.clientX, e.clientY);
  if (e.pointerType === 'mouse') hoverAim = true;
  swing(x);
});
cv.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; hoverAim = true; SW.aimT = clamp(aimFromScreen(e.clientX, e.clientY), -RS * .85, RS * .85); });
cv.addEventListener('pointerleave', () => { hoverAim = false; });
document.addEventListener('keydown', e => {
  if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyJ') { e.preventDefault(); initAudio(); swing(hoverAim ? SW.aimT : (log ? rand(-.25, .25) * log.r : 0)); }
  else if (e.code === 'ArrowLeft' || e.code === 'KeyA') { hoverAim = true; SW.aimT = clamp(SW.aimT - .02, -RS * .85, RS * .85); }
  else if (e.code === 'ArrowRight' || e.code === 'KeyD') { hoverAim = true; SW.aimT = clamp(SW.aimT + .02, -RS * .85, RS * .85); }
});

/* ======================= HUD ======================= */
function updHud() {
  if (log) $('lvl').textContent = tr('log.' + log.type) + (log.knot ? ' · ' + tr('knotty') : '');
  $('score').innerHTML = tr('score', { s: '<b>' + splits + '</b>' });
}

/* ======================= 相机 ======================= */
const fitPts = [];
function pushAxe(pose, m) {
  // 斧子关键点：柄尾、柄头、斧刃、斧背、两侧，再留一点边
  const loc = [V3(0, 0, 0), V3(0, LH + .02, 0), V3(0, HEADY + m, 0), V3(0, HEADY + .08, -.16 - m), V3(0, HEADY, -.16 - m), V3(0, HEADY, .1 + m * .4), V3(.06, HEADY, 0), V3(-.06, HEADY, 0)];
  for (const p of loc) fitPts.push(p.clone().applyAxisAngle(XAX, pose.a).add(pose.piv));
}
function collectFit(portrait) {
  fitPts.length = 0;
  for (let k = 0; k < 10; k++) { const a = k / 10 * PI * 2; fitPts.push(V3(Math.sin(a) * RS * 1.1, 0, Math.cos(a) * RS * 1.1)); fitPts.push(V3(Math.sin(a) * .17, HS + .42, Math.cos(a) * .17)); }
  pushAxe(RESTP(), .06);
  // 抡到最高点也要完整留在画面里（按最高的原木估），边留小一点以免镜头拉得太远
  const tall = HS + .42;
  pushAxe({ piv: pivotFor(0, tall), a: 0 }, .08);
  pushAxe({ piv: pivotFor(0, tall), a: WIND }, .08);
  const px = portrait ? -.62 : -1.22;
  for (const p of [[px, 0, -.4], [px, .45, -.6], [-.6, .45, -.9], [.62, 0, .2], [-.62, 0, .25]]) fitPts.push(V3(p[0], p[1], p[2]));
}
const camBase = V3(), camLook = V3();
function insets() {
  const sr = stage.getBoundingClientRect(), tp = $('top').getBoundingClientRect();
  return { t: tp.height ? tp.bottom - sr.top + 4 : 8, b: 46, l: 8, r: 8 };
}
function fitCamera() {
  const W = stage.clientWidth, H = stage.clientHeight; if (W < 10 || H < 10) return;
  const asp = W / H, portrait = asp < .8;
  stage.classList.toggle('portrait', portrait);
  collectFit(portrait);
  const I = insets();
  const wide = asp > 1.7; // 横屏手机：画面很矮
  // 略抬高机位、视线对着原木和举起的斧头之间，这样不用把镜头拉得很远也能把抡起的斧子框住，树桩自然落在画面偏下
  const el = portrait ? .58 : wide ? .58 : .56, az = portrait ? .08 : .12;
  camera.fov = portrait ? 46 : wide ? 42 : 38; camera.aspect = asp; camera.clearViewOffset(); camera.updateProjectionMatrix();
  const T = V3(-.18, .82, -.08), dir = V3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  const bbox = d => {
    camera.position.copy(T).addScaledVector(dir, d); camera.lookAt(T); camera.updateMatrixWorld(true);
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const q of fitPts) { const s = q.clone().project(camera); const X = (s.x + 1) / 2 * W, Y = (1 - s.y) / 2 * H; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
    return { x0, x1, y0, y1 };
  };
  const aw = W - I.l - I.r, ah = H - I.t - I.b;
  let lo = .5, hi = 14;
  for (let k = 0; k < 28; k++) { const m = (lo + hi) / 2, b = bbox(m); if (b.x1 - b.x0 <= aw && b.y1 - b.y0 <= ah) hi = m; else lo = m; }
  hi *= 1.02;
  const b = bbox(hi);
  const sx = (I.l + W - I.r) / 2 - (b.x0 + b.x1) / 2;
  // 多出来的竖向空间放到上方：树桩靠下，抡起的斧头上方仍留边
  const sy = (H - I.b - 16 - (b.y1 - b.y0) / 2) - (b.y0 + b.y1) / 2;
  camera.setViewOffset(W, H, -sx, -sy, W, H); camera.updateProjectionMatrix();
  camBase.copy(camera.position); camLook.copy(T);
}
function resize() {
  const W = stage.clientWidth, H = stage.clientHeight; if (!renderer || W < 10) return;
  renderer.setSize(W, H, false); fitCamera();
}

/* ======================= 主循环 ======================= */
let last = performance.now();
function frame(now) {
  const dt = Math.min(.04, (now - last) / 1000); last = now;
  updSwing(dt, now);
  updLog(log, dt);
  updHalves(dt); updPending(dt);
  updParts(dt);
  if (shake > .001) {
    shake *= Math.exp(-dt * 11);
    camera.position.copy(camBase).add(_v.set(rand(-1, 1), rand(-1, 1), rand(-1, 1)).multiplyScalar(shake * .012));
  } else camera.position.copy(camBase);
  if (renderer && !document.hidden) renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => { last = performance.now(); });

/* ======================= 录像 ======================= */
const rec = window.TOBRec ? TOBRec.create({
  stage, canvas: cv, t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: out }; }, file: 'chop-wood',
  overlay: (x, W, H, txt) => { txt($('lvl').textContent, 12, 12, 15, '#ffffff'); txt($('score').textContent, 12, 34, 20, '#ffd28a'); },
}) : { ok: false };

/* ======================= 启动 ======================= */
['pointerdown', 'touchend', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, initAudio, { capture: true, passive: true }));
window.PK_I18N.onChange(() => { updHud(); const h = $('hint'); if (h.dataset.k) h.textContent = tr(h.dataset.k, h.dataset.v ? JSON.parse(h.dataset.v) : undefined); });
makeLog(); log.state = 'stand'; log.landed = true; updLog(log, 0);
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage); else window.addEventListener('resize', resize);
resize();
updHud();
loadSamples();
initAudio();
if (!renderer) hint('hint.nogl', 0);
SW.aim = SW.aimT = 0; { const rp = RESTP(); axe.position.copy(rp.piv); SW.a = rp.a; axe.quaternion.setFromAxisAngle(XAX, rp.a); }
window.__chop = { swing, axe, get log() { return log; }, get splits() { return splits; }, get hits() { return hits; }, get loaded() { return loaded; }, total, BUF, camera, SW, pile, flying, fit: () => fitCamera(), get ac() { return AC && AC.state; },
  proj: (x, y, z) => { const w = V3(x, y, z); w.project(camera); return { x: (w.x + 1) / 2 * stage.clientWidth, y: (1 - w.y) / 2 * stage.clientHeight }; } };
requestAnimationFrame(t => { last = t; frame(t); });
})();
