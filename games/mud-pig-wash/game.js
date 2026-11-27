/* 洗猪 —— Canvas 小游戏。音效全部用 Web Audio 合成；录像用共享 rec.js；音频在第一次触摸/点击/按键时解锁。 */
(() => {
'use strict';
const tr = window.PK_I18N.t;
const $ = id => document.getElementById(id);
const cv = $('fx'), ctx = cv.getContext('2d');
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

/* ---------- 洗猪（真 3D）：按住用水枪冲泥巴；水柱打到的地方皮肤会凹下去再弹回来；小猪说谢谢 ----------
   模型：用有符号距离场（椭球 + 圆角胶囊平滑拼合）在加载时自己生成网格，没有外部模型文件。
   渲染：three.js（本地打包，games/mud-pig-wash/three.min.js，MIT）+ 自写皮肤/泥巴着色器。
   泥巴：每个顶点一个泥量；着色器里用 3D 噪声把泥量变成不规则的泥块边缘。
   弹性：着色器里最多 12 个“撞击点”，每个都是衰减弹簧 e^{-5t}cos(24t) 的高斯凹陷，另有整体晃动弹簧。 */
const TH = window.THREE;
const wc = $('c');
const NAMES = ['mp.n1', 'mp.n2', 'mp.n3', 'mp.n4', 'mp.n5'];
const SKINS = [[.97, .70, .66], [.95, .65, .63], [.98, .73, .67], [.94, .67, .68], [.97, .71, .60]];
const YAW0 = -.62;                       // 默认 3/4 视角
const NI = 12;
let renderer = null, scene = null, camera = null, wob = null, pig = null, skinMesh = null, tailMesh = null, eyes = [], blinkT = 2, pigMat = null, tailMat = null;
let NV = 0, NS = 0, posA = null, nrmA = null, mudA = null, wetA = null, texA = null, mudAttrs = [], wetAttrs = [];
let ready = false, failed = false, phase = 'play', washNo = 0, clock = 0, t0 = 0, tDone = 0, resShown = false;
let init0 = 1, rem = 1, spray = false, T = { x: 0, y: 0 }, NZ = { x: 0, y: 0 }, oinkCd = 0, idleT = 0, hinted = false, flipHinted = false, lastHit = null;
let yaw = YAW0, yawT = YAW0, yawV = 0, rotating = null, hop = { y: 0, v: 0 }, W = { x: 0, z: 0, vx: 0, vz: 0, y: 0, vy: 0 };
let mist = [], drops = [], stars = [], impacts = [], impI = 0, impClock = 0, impCd = 0, SEED = 1;
let impFirst = true, jetG = null, hitG = null, prQ = 2, frameN = 0, frameAcc = 0, bodyRect = { x: 0, y: 0, w: 0, h: 0 }, wetSum = 0;
const invM = new TH.Matrix4(), tmpV = new TH.Vector3(), tmpO = new TH.Vector3(), tmpD = new TH.Vector3();
const impU = [], impT = new Array(NI).fill(0); for (let i = 0; i < NI; i++) impU.push(new TH.Vector4(0, 0, 0, 0));
const G = {
  get progress() { return progress(); }, get side() { return Math.cos(yaw - YAW0) >= 0 ? 0 : 1; }, get phase() { return phase; }, get ready() { return ready; },
  get washNo() { return washNo; }, get rem() { return [rem]; }, get init() { return [init0]; }, get yaw() { return yaw; }, get failed() { return failed; },
  get hits() { return impacts.length; }, get pr() { return prQ; },
  clean: () => { if (!ready) return; mudA.fill(0); rem = 0; uploadMud(); checkDone(); },
  rect: () => ({ x: bodyRect.x, y: bodyRect.y, w: bodyRect.w, h: bodyRect.h }),
  aim: (x, y) => { T.x = x; T.y = y; }, spray: v => { spray = !!v; }, turn: () => doTurn(),
  pick: (x, y) => { const h = pick(x, y); return h ? { x: h.p[0], y: h.p[1], z: h.p[2] } : null; },
};
window.__game.G = G;

/* ---------- 噪声 ---------- */
const hash3 = (x, y, z) => { let h = (x * 374761393 + y * 668265263 + z * 2147483647 + SEED * 1442695041) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
function vnoise3(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z), fx = x - ix, fy = y - iy, fz = z - iz, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy), w = fz * fz * (3 - 2 * fz);
  const a = (i, j, k) => hash3(ix + i, iy + j, iz + k);
  return lerp(lerp(lerp(a(0, 0, 0), a(1, 0, 0), u), lerp(a(0, 1, 0), a(1, 1, 0), u), v), lerp(lerp(a(0, 0, 1), a(1, 0, 1), u), lerp(a(0, 1, 1), a(1, 1, 1), u), v), w);
}
const fbm3 = (x, y, z) => vnoise3(x, y, z) * .55 + vnoise3(x * 2.1, y * 2.1, z * 2.1) * .3 + vnoise3(x * 4.3, y * 4.3, z * 4.3) * .15;

/* ---------- 小猪的形状：有符号距离场 ---------- */
function ell(x, y, z, cx, cy, cz, rx, ry, rz) {
  x = (x - cx) / rx; y = (y - cy) / ry; z = (z - cz) / rz;
  const k0 = Math.sqrt(x * x + y * y + z * z); if (k0 < 1e-5) return -Math.min(rx, ry, rz);
  const k1 = Math.sqrt(x * x / (rx * rx) + y * y / (ry * ry) + z * z / (rz * rz));
  return k0 * (k0 - 1) / k1;
}
function ellR(x, y, z, c, r, m) {          // 带旋转的椭球；m 是世界→局部的 3x3（按行）
  const dx = x - c[0], dy = y - c[1], dz = z - c[2];
  return ell(m[0] * dx + m[1] * dy + m[2] * dz, m[3] * dx + m[4] * dy + m[5] * dz, m[6] * dx + m[7] * dy + m[8] * dz, 0, 0, 0, r[0], r[1], r[2]);
}
function rotM(ax, ay, az) {                // 欧拉角 XYZ → 世界→局部矩阵
  const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
  const Rx = [1, 0, 0, 0, cx, -sx, 0, sx, cx], Ry = [cy, 0, sy, 0, 1, 0, -sy, 0, cy], Rz = [cz, -sz, 0, sz, cz, 0, 0, 0, 1];
  const mul = (A, B) => [A[0] * B[0] + A[1] * B[3] + A[2] * B[6], A[0] * B[1] + A[1] * B[4] + A[2] * B[7], A[0] * B[2] + A[1] * B[5] + A[2] * B[8], A[3] * B[0] + A[4] * B[3] + A[5] * B[6], A[3] * B[1] + A[4] * B[4] + A[5] * B[7], A[3] * B[2] + A[4] * B[5] + A[5] * B[8], A[6] * B[0] + A[7] * B[3] + A[8] * B[6], A[6] * B[1] + A[7] * B[4] + A[8] * B[7], A[6] * B[2] + A[7] * B[5] + A[8] * B[8]];
  const R = mul(mul(Rz, Ry), Rx); return [R[0], R[3], R[6], R[1], R[4], R[7], R[2], R[5], R[8]];   // 转置 = 逆
}
function cap(x, y, z, ax, ay, az, bx, by, bz, ra, rb) {
  const px = x - ax, py = y - ay, pz = z - az, bax = bx - ax, bay = by - ay, baz = bz - az;
  const h = clamp((px * bax + py * bay + pz * baz) / (bax * bax + bay * bay + baz * baz), 0, 1);
  return Math.hypot(px - bax * h, py - bay * h, pz - baz * h) - lerp(ra, rb, h);
}
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const EARM = [rotM(.35, -.5, -.95), rotM(-.35, .5, -.95)];
function sdf(x, y, z) {
  const az = Math.abs(z), sz = z < 0 ? -1 : 1;
  let d = ell(x, y, z, 0, .80, 0, .93, .66, .63);                       // 身体
  d = smin(d, ell(x, y, z, .52, .76, 0, .55, .62, .58), .28);           // 胸
  d = smin(d, ell(x, y, z, 1.13, .93, 0, .43, .41, .43), .24);          // 头
  d = smin(d, ell(x, y, az, 1.10, .76, .20, .30, .24, .22), .2);        // 腮帮
  d = smin(d, ell(x, y, z, 1.56, .81, 0, .15, .185, .20), .14);         // 鼻子（前端扁一点）
  d = smin(d, cap(x, y, az, .64, .52, .31, .67, .10, .30, .19, .115), .22);   // 前腿
  d = smin(d, cap(x, y, az, -.60, .54, .34, -.62, .10, .31, .22, .125), .24); // 后腿
  const e = sz > 0 ? 0 : 1;
  d = smin(d, ellR(x, y, z, [1.03, 1.32, sz * .30], [.21, .055, .185], EARM[e]), .06);   // 耳朵（向前耷拉）
  return d;
}
const SPH = [];                           // 尾巴碎成一串小球，用来做射线检测
function tailCurve() {
  const pts = [[-.88, .98, 0], [-1.06, 1.06, 0], [-1.2, 1.2, 0], [-1.16, 1.36, 0], [-1.02, 1.38, 0], [-.98, 1.27, 0], [-1.06, 1.2, 0]];
  return new TH.CatmullRomCurve3(pts.map(p => new TH.Vector3(p[0], p[1], p[2])));
}
function buildSkin() {
  const h = .03, ox = -1.42, oy = -.04, oz = -.8, nx = Math.ceil(3.3 / h) + 1, ny = Math.ceil(1.62 / h) + 1, nz = Math.ceil(1.6 / h) + 1;
  const F = new Float32Array(nx * ny * nz);
  const cx = (nx >> 1) + 2, cy = (ny >> 1) + 2, cz = (nz >> 1) + 2, C = new Float32Array(cx * cy * cz);
  for (let k = 0; k < cz; k++) for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) C[i + j * cx + k * cx * cy] = sdf(ox + i * 2 * h, oy + j * 2 * h, oz + k * 2 * h);
  const th = h * 3.6;
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const i0 = i >> 1, j0 = j >> 1, k0 = k >> 1; let mn = 1e9, mid = 0;
    for (let c = 0; c < 8; c++) { const v = C[(i0 + (c & 1)) + (j0 + ((c >> 1) & 1)) * cx + (k0 + ((c >> 2) & 1)) * cx * cy]; if (Math.abs(v) < mn) { mn = Math.abs(v); mid = v; } }
    F[i + j * nx + k * nx * ny] = mn < th ? sdf(ox + i * h, oy + j * h, oz + k * h) : (mid < 0 ? -th : th);
  }
  // —— 表面网（surface nets）——
  const cxn = nx - 1, cyn = ny - 1, czn = nz - 1, cell = new Int32Array(cxn * cyn * czn).fill(-1), P = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], vals = new Float32Array(8);
  for (let k = 0; k < czn; k++) for (let j = 0; j < cyn; j++) for (let i = 0; i < cxn; i++) {
    let mask = 0;
    for (let c = 0; c < 8; c++) { const v = F[(i + (c & 1)) + (j + ((c >> 1) & 1)) * nx + (k + ((c >> 2) & 1)) * nx * ny]; vals[c] = v; if (v < 0) mask |= 1 << c; }
    if (mask === 0 || mask === 255) continue;
    let sx = 0, sy = 0, sz = 0, n = 0;
    for (const [a, b] of E) {
      const va = vals[a], vb = vals[b]; if ((va < 0) === (vb < 0)) continue;
      const t = va / (va - vb); sx += (a & 1) + t * ((b & 1) - (a & 1)); sy += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1)); sz += ((a >> 2) & 1) + t * (((b >> 2) & 1) - ((a >> 2) & 1)); n++;
    }
    cell[i + j * cxn + k * cxn * cyn] = P.length / 3; P.push(ox + (i + sx / n) * h, oy + (j + sy / n) * h, oz + (k + sz / n) * h);
  }
  const idx = [], ci = (i, j, k) => cell[i + j * cxn + k * cxn * cyn];
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const v0 = F[i + j * nx + k * nx * ny] < 0;
    if (i < nx - 1 && v0 !== (F[(i + 1) + j * nx + k * nx * ny] < 0)) { const a = ci(i, j - 1, k - 1), b = ci(i, j, k - 1), c = ci(i, j, k), d = ci(i, j - 1, k); if (v0) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c); }
    if (j < ny - 1 && v0 !== (F[i + (j + 1) * nx + k * nx * ny] < 0)) { const a = ci(i - 1, j, k - 1), b = ci(i, j, k - 1), c = ci(i, j, k), d = ci(i - 1, j, k); if (v0) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); }
    if (k < nz - 1 && v0 !== (F[i + j * nx + (k + 1) * nx * ny] < 0)) { const a = ci(i - 1, j - 1, k), b = ci(i, j - 1, k), c = ci(i, j, k), d = ci(i - 1, j, k); if (v0) idx.push(a, b, c, a, c, d); else idx.push(a, c, b, a, d, c); }
  }
  // 轻轻平滑一遍（把网格“台阶感”抹掉），再贴回曲面
  const nv = P.length / 3, nb = new Array(nv); for (let i = 0; i < nv; i++) nb[i] = [];
  for (let t = 0; t < idx.length; t += 3) for (let q = 0; q < 3; q++) { const a = idx[t + q], b = idx[t + (q + 1) % 3]; nb[a].push(b); nb[b].push(a); }
  for (let it = 0; it < 2; it++) {
    const Q = P.slice();
    for (let i = 0; i < nv; i++) { const l = nb[i]; if (!l.length) continue; let sx = 0, sy = 0, sz = 0; for (const j of l) { sx += P[j * 3]; sy += P[j * 3 + 1]; sz += P[j * 3 + 2]; } Q[i * 3] = lerp(P[i * 3], sx / l.length, .5); Q[i * 3 + 1] = lerp(P[i * 3 + 1], sy / l.length, .5); Q[i * 3 + 2] = lerp(P[i * 3 + 2], sz / l.length, .5); }
    for (let i = 0; i < P.length; i++) P[i] = Q[i];
  }
  for (let i = 0; i < nv; i++) {            // 沿梯度回到 SDF=0
    let x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2];
    { const d = sdf(x, y, z), gx = sdf(x + .004, y, z) - d, gy = sdf(x, y + .004, z) - d, gz = sdf(x, y, z + .004) - d, gl = Math.hypot(gx, gy, gz) || 1; x -= gx / gl * d; y -= gy / gl * d; z -= gz / gl * d; }
    P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z;
  }
  const g = new TH.BufferGeometry(); g.setAttribute('position', new TH.BufferAttribute(new Float32Array(P), 3)); g.setIndex(new TH.BufferAttribute(new Uint32Array(idx), 1)); g.computeVertexNormals();
  return g;
}
function gradN(x, y, z) { const e = .01, gx = sdf(x + e, y, z) - sdf(x - e, y, z), gy = sdf(x, y + e, z) - sdf(x, y - e, z), gz = sdf(x, y, z + e) - sdf(x, y, z - e), l = Math.hypot(gx, gy, gz) || 1; return [gx / l, gy / l, gz / l]; }
function toSurface(p) { let [x, y, z] = p; for (let s = 0; s < 6; s++) { const d = sdf(x, y, z), n = gradN(x, y, z); x -= n[0] * d; y -= n[1] * d; z -= n[2] * d; } return [x, y, z]; }

/* ---------- 着色器 ---------- */
const VERT = `
#define NI ${NI}
attribute float aMud; attribute float aWet;
uniform vec4 uImp[NI]; uniform float uImpT[NI]; uniform vec3 uOff; uniform float uSig;
varying vec3 vN; varying vec3 vW; varying vec3 vO; varying float vMud; varying float vWet; varying float vAO;
void main(){
  vec3 P = position + uOff; vec3 n = normal; float dep = 0.; vec3 g = vec3(0.); float s2 = uSig*uSig;
  for (int i = 0; i < NI; i++) {
    float a = uImp[i].w;
    if (a > 0.) {
      vec3 dv = P - uImp[i].xyz; float r2 = dot(dv, dv);
      if (r2 < s2*9.) {
        float t = uImpT[i]; float env = smoothstep(0., .03, t);
        float h = a * exp(-r2/s2) * exp(-4.6*t) * cos(23.*t) * env;
        dep += h; g += -2.*h*dv/s2;
      }
    }
  }
  vec3 tg = g - n*dot(g, n);
  vec3 nn = normalize(n + tg*2.4);
  vec3 pp = position - n*dep;
  vec4 wp = modelMatrix * vec4(pp, 1.);
  vW = wp.xyz; vN = normalize(mat3(modelMatrix) * nn); vO = P; vMud = aMud; vWet = aWet;
  vAO = (0.62 + 0.38*smoothstep(0., .5, P.y)) * (1. - .3*smoothstep(0., -.9, n.y)) * (1. - clamp(dep*3.2, 0., .35));
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FRAG = `
varying vec3 vN; varying vec3 vW; varying vec3 vO; varying float vMud; varying float vWet; varying float vAO;
uniform vec3 uSkin; uniform vec3 uL; uniform vec3 uCam; uniform vec3 uNos[2];
float hash(vec3 p){ p = fract(p*.3183099+.1); p *= 17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x), mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x), f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x), mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x), f.y), f.z); }
float fbm(vec3 p){ return vn(p)*.55 + vn(p*2.1)*.3 + vn(p*4.4)*.15; }
void main(){
  vec3 N = normalize(vN); vec3 V = normalize(uCam - vW); vec3 L = normalize(uL);
  // —— 皮肤 ——
  float pores = vn(vO*46.)*.5 + vn(vO*110.)*.5;
  vec3 col = uSkin * (.93 + .13*pores);
  col = mix(col, col*vec3(1.02,.92,.93), smoothstep(.1, .85, abs(vO.z)) * .0);
  float sn = smoothstep(1.34, 1.58, vO.x); col = mix(col, vec3(.99,.60,.63), sn*.5);
  col = mix(col, vec3(.99,.56,.60), smoothstep(1.12, 1.0, vO.y) * smoothstep(.9,1.2,vO.x) * .0);
  float ear = smoothstep(.2, .3, abs(vO.z)) * smoothstep(1.18, 1.3, vO.y); col = mix(col, vec3(1.,.66,.68), ear*.55);
  float hoof = smoothstep(.115, .07, vO.y); col = mix(col, vec3(.40,.27,.27), hoof);
  float noseHole = 0.; float noseRim = 0.;
  for (int i = 0; i < 2; i++) { vec3 q = vO - uNos[i]; float d = length(vec2(q.y*1.05, q.z*1.9)); noseRim = max(noseRim, smoothstep(.074, .05, d)); noseHole = max(noseHole, smoothstep(.046, .03, d)); }
  noseRim *= step(1.5, vO.x); noseHole *= step(1.5, vO.x);
  col = mix(col, vec3(.84,.40,.46), noseRim*.8); col = mix(col, vec3(.2,.06,.09), noseHole);
  // —— 泥巴 ——
  float nz = fbm(vO*7.+3.), nz2 = vn(vO*34.), nz3 = vn(vO*80.);
  float e = vMud*(.55 + .9*nz) + (nz2-.5)*.07*smoothstep(0., .15, vMud);
  float cov = smoothstep(.05, .17, e); cov *= 1. - max(noseHole, 0.) ;
  float thick = clamp(vMud/1.1, 0., 1.);
  float hh = cov*(.7*nz + .25*nz2 + .05*nz3);
  vec3 dpx = dFdx(vW), dpy = dFdy(vW); float dhx = dFdx(hh), dhy = dFdy(hh);
  vec3 r1 = cross(dpy, N), r2 = cross(N, dpx); float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dhx*r1 + dhy*r2);
  vec3 Nm = normalize(abs(det)*N - .09*grad);
  vec3 Nf = normalize(mix(N, Nm, cov));
  float wet = vWet;
  vec3 mDry = vec3(.58,.42,.27), mWet = vec3(.25,.15,.09);
  vec3 mc = mix(mDry, mWet, clamp(wet*1.25 + .22, 0., 1.)); mc *= (.8 + .4*nz) * (1. - thick*.2) * (.92 + .16*nz3);
  mc = mix(mc, mc*1.35 + .05, smoothstep(.62, .85, nz) * (1.-wet) * .5);
  vec3 base = mix(col*(1. - .14*wet), mc, cov);
  // —— 光照 ——
  float ndl = dot(Nf, L);
  float wrap = clamp((ndl + .35)/1.35, 0., 1.);
  vec3 sky = mix(vec3(.50,.46,.40), vec3(.82,.90,1.), Nf.y*.5 + .5);
  vec3 lit = base * (sky*.62 + vec3(1.,.96,.9)*wrap*.9) * vAO;
  float rim = pow(1. - clamp(dot(N, V), 0., 1.), 2.6);
  lit += uSkin*vec3(1.,.38,.3) * rim * .32 * (1. - cov) * smoothstep(-.4, .6, ndl);
  vec3 H = normalize(L + V); float nh = max(dot(Nf, H), 0.);
  float specS = pow(nh, mix(30., 170., wet)) * mix(.1, .85, wet) * (1. - cov);
  float specM = pow(nh, 46.) * wet * .55 * cov;
  float fres = pow(1. - max(dot(Nf, V), 0.), 4.);
  lit += vec3(1.,.98,.95) * (specS + specM) + vec3(.8,.9,1.) * fres * wet * .28 * (1.-cov*.5);
  gl_FragColor = vec4(lit, 1.);
}`;
function mkMat(skin, off) {
  return new TH.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG,
    uniforms: { uImp: { value: impU }, uImpT: { value: impT }, uOff: { value: new TH.Vector3(off[0], off[1], off[2]) }, uSig: { value: .25 }, uSkin: { value: new TH.Vector3(skin[0], skin[1], skin[2]) }, uL: { value: new TH.Vector3(.5, .85, .55) }, uCam: { value: new TH.Vector3() }, uNos: { value: [new TH.Vector3(), new TH.Vector3()] } },
  });
}

/* ---------- 场景 ---------- */
function canvasTex(w, h, fn, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new TH.CanvasTexture(c); t.colorSpace = TH.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = TH.RepeatWrapping; t.repeat.set(rep, rep); } return t;
}
function buildScene() {
  scene = new TH.Scene(); scene.fog = new TH.Fog(0xdcefe6, 16, 46);
  camera = new TH.PerspectiveCamera(32, 1, .5, 120);
  scene.add(new TH.HemisphereLight(0xdff0ff, 0x6f8f55, 1.15));
  const sun = new TH.DirectionalLight(0xfff1d6, 1.8); sun.position.set(3, 6, 4); scene.add(sun);
  // 草地
  const grass = canvasTex(512, 512, (x, w, h) => {
    x.fillStyle = '#86b866'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { x.strokeStyle = Math.random() < .5 ? 'rgba(255,255,210,.12)' : 'rgba(20,70,20,.16)'; x.lineWidth = 1.2; const gx = Math.random() * w, gy = Math.random() * h; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + rand(-2, 2), gy - rand(3, 9)); x.stroke(); }
    for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(60,110,40,.10)'; x.beginPath(); x.arc(Math.random() * w, Math.random() * h, rand(18, 50), 0, PI * 2); x.fill(); }
  }, 22);
  const ground = new TH.Mesh(new TH.PlaneGeometry(90, 90), new TH.MeshBasicMaterial({ map: grass })); ground.rotation.x = -PI / 2; scene.add(ground);
  // 泥坑 + 影子
  const puddle = canvasTex(256, 256, (x, w, h) => {
    const g = x.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(70,45,24,1)'); g.addColorStop(.72, 'rgba(92,62,36,.96)'); g.addColorStop(.9, 'rgba(100,70,42,.55)'); g.addColorStop(1, 'rgba(100,70,42,0)');
    x.fillStyle = g; x.beginPath(); for (let a = 0; a <= 64; a++) { const t = a / 64 * PI * 2, r = w / 2 * (.9 + .08 * Math.sin(t * 3 + 1) + .05 * Math.sin(t * 5)); x.lineTo(w / 2 + Math.cos(t) * r, h / 2 + Math.sin(t) * r); } x.fill();
    x.fillStyle = 'rgba(255,230,200,.10)'; for (let i = 0; i < 70; i++) { x.beginPath(); x.ellipse(rand(50, 206), rand(60, 196), rand(3, 11), rand(1, 4), 0, 0, PI * 2); x.fill(); }
  });
  const pm = new TH.Mesh(new TH.PlaneGeometry(4.6, 3.2), new TH.MeshBasicMaterial({ map: puddle, transparent: true, depthWrite: false })); pm.rotation.x = -PI / 2; pm.position.set(0, .004, .05); scene.add(pm);
  const shadow = canvasTex(128, 128, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2); g.addColorStop(0, 'rgba(20,10,0,.55)'); g.addColorStop(.6, 'rgba(20,10,0,.28)'); g.addColorStop(1, 'rgba(20,10,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  const sm = new TH.Mesh(new TH.PlaneGeometry(3.4, 1.9), new TH.MeshBasicMaterial({ map: shadow, transparent: true, depthWrite: false })); sm.rotation.x = -PI / 2; sm.position.set(.05, .008, 0); scene.add(sm);
  // 木栅栏
  const wood = canvasTex(128, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, '#d8b88a'); g.addColorStop(1, '#b8946a'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { x.strokeStyle = 'rgba(90,60,30,.18)'; x.lineWidth = rand(.6, 1.6); x.beginPath(); const gx = rand(0, w); x.moveTo(gx, 0); x.bezierCurveTo(gx + rand(-8, 8), h * .3, gx + rand(-8, 8), h * .7, gx + rand(-6, 6), h); x.stroke(); } });
  const wm = new TH.MeshLambertMaterial({ map: wood }), rail = new TH.MeshLambertMaterial({ color: 0xb08a5c });
  for (let i = -9; i <= 9; i++) { const p = new TH.Mesh(new TH.BoxGeometry(.5, 1.5 + (i % 3) * .04, .12), wm); p.position.set(i * .78, .75, -5.2); scene.add(p); }
  for (const y of [.45, 1.0]) { const r = new TH.Mesh(new TH.BoxGeometry(16, .16, .09), rail); r.position.set(0, y, -5.08); scene.add(r); }
  // 小花
  const fl = canvasTex(32, 32, (x) => { x.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { const a = i * PI * 2 / 5; x.beginPath(); x.arc(16 + Math.cos(a) * 7, 16 + Math.sin(a) * 7, 5, 0, PI * 2); x.fill(); } x.fillStyle = '#ffd34d'; x.beginPath(); x.arc(16, 16, 4.5, 0, PI * 2); x.fill(); });
  const fm = new TH.MeshBasicMaterial({ map: fl, transparent: true, alphaTest: .2 }); SEED = 11;
  for (let i = 0; i < 26; i++) { const f = new TH.Mesh(new TH.PlaneGeometry(.22, .22), fm); const a = hash3(i, 1, 2) * 2 - 1, b = hash3(i, 3, 4); let x = a * 7, z = -4.6 + b * 7.5; if (Math.abs(x) < 2.6 && z > -1.8 && z < 1.8) x += 3.4 * Math.sign(x || 1); f.position.set(x, .01, z); f.rotation.x = -PI / 2; scene.add(f); }
  // 小猪
  wob = new TH.Group(); pig = new TH.Group(); wob.add(pig); scene.add(wob);
  const skin = SKINS[0];
  pigMat = mkMat(skin, [0, 0, 0]);
  const g = buildSkin(); NS = g.attributes.position.count;
  const tc = tailCurve(), tg = new TH.TubeGeometry(tc, 36, .036, 8, false), tp = tg.attributes.position; const tv = tp.count;
  // 尾巴：以尾根为轴心，平移到局部原点
  const pivot = [-.88, .98, 0]; for (let i = 0; i < tv; i++) { tp.setXYZ(i, tp.getX(i) - pivot[0], tp.getY(i) - pivot[1], tp.getZ(i) - pivot[2]); }
  NV = NS + tv; posA = new Float32Array(NV * 3); nrmA = new Float32Array(NV * 3);
  posA.set(g.attributes.position.array, 0); nrmA.set(g.attributes.normal.array, 0);
  for (let i = 0; i < tv; i++) { posA[(NS + i) * 3] = tp.getX(i) + pivot[0]; posA[(NS + i) * 3 + 1] = tp.getY(i) + pivot[1]; posA[(NS + i) * 3 + 2] = tp.getZ(i) + pivot[2]; nrmA[(NS + i) * 3] = tg.attributes.normal.getX(i); nrmA[(NS + i) * 3 + 1] = tg.attributes.normal.getY(i); nrmA[(NS + i) * 3 + 2] = tg.attributes.normal.getZ(i); }
  mudA = new Float32Array(NV); wetA = new Float32Array(NV); texA = new Float32Array(NV); for (let i = 0; i < NV; i++) texA[i] = Math.random();
  const attach = (geo, a, b) => { const m = new TH.BufferAttribute(mudA.subarray(a, b), 1), w = new TH.BufferAttribute(wetA.subarray(a, b), 1); m.setUsage(35048); w.setUsage(35048); geo.setAttribute('aMud', m); geo.setAttribute('aWet', w); mudAttrs.push(m); wetAttrs.push(w); };
  attach(g, 0, NS); attach(tg, NS, NV);
  skinMesh = new TH.Mesh(g, pigMat); skinMesh.frustumCulled = false; pig.add(skinMesh);
  tailMat = mkMat(skin, [pivot[0], pivot[1], pivot[2]]); tailMesh = new TH.Mesh(tg, tailMat); tailMesh.position.set(pivot[0], pivot[1], pivot[2]); tailMesh.frustumCulled = false; pig.add(tailMesh);
  // 尾巴碎球（射线检测用）
  SPH.length = 0; for (let i = 0; i <= 14; i++) { const p = tc.getPoint(i / 14); SPH.push([p.x, p.y, p.z, .055]); }
  // 鼻孔 / 眼睛：先贴回曲面
  const nl = toSurface([1.72, .80, .075]), nr = toSurface([1.72, .80, -.075]);
  for (const m of [pigMat, tailMat]) { m.uniforms.uNos.value[0].set(nl[0], nl[1], nl[2]); m.uniforms.uNos.value[1].set(nr[0], nr[1], nr[2]); }
  const eyeMat = new TH.MeshStandardMaterial({ color: 0x1a0f10, roughness: .1, metalness: 0 }), hlMat = new TH.MeshBasicMaterial({ color: 0xffffff });
  eyes = [];
  for (const sz of [1, -1]) {
    const s = toSurface([1.34, 1.05, sz * .30]), n = gradN(s[0], s[1], s[2]);
    const e = new TH.Group(); e.position.set(s[0] - n[0] * .012, s[1] - n[1] * .012, s[2] - n[2] * .012);
    const ball = new TH.Mesh(new TH.SphereGeometry(.058, 20, 14), eyeMat); e.add(ball);
    const hl = new TH.Mesh(new TH.SphereGeometry(.015, 8, 6), hlMat); hl.position.set(n[0] * .05 + .018, n[1] * .05 + .022, n[2] * .05 + .005); e.add(hl);
    const hl2 = new TH.Mesh(new TH.SphereGeometry(.008, 8, 6), hlMat); hl2.position.set(n[0] * .052 - .02, n[1] * .052 - .018, n[2] * .052); e.add(hl2);
    e.userData.n = n; pig.add(e); eyes.push(e);
  }
  g.userData = {};
}
function layoutCamera() {
  const asp = CW / CH; camera.aspect = asp; camera.fov = 32; const tH = Math.tan(16 * PI / 180);
  const halfW = 1.62; let dist = halfW / (tH * asp) / .98; dist = clamp(dist, 6.2, 17);
  const el = 22 * PI / 180, ty = .76 - dist * tH * 2 * .035;
  camera.position.set(.08, ty + dist * Math.sin(el), dist * Math.cos(el)); camera.lookAt(.08, ty, 0); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  for (const m of [pigMat, tailMat]) if (m) m.uniforms.uCam.value.copy(camera.position);
  NZ = { x: CW * .66, y: CH - 128 };
}
function makeSky() {
  const hz = (() => { const v = new TH.Vector3(0, 0, -200).project(camera); return clamp((1 - v.y) / 2 * CH, CH * .15, CH * .8); })();
  const c = document.createElement('canvas'); c.width = 8; c.height = 512; const x = c.getContext('2d');
  const y0 = hz / CH * 512, g = x.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, '#8ec9ee'); g.addColorStop(1, '#e6f5ee'); x.fillStyle = g; x.fillRect(0, 0, 8, 512);
  x.fillStyle = '#dcefe6'; x.fillRect(0, y0, 8, 512 - y0);
  const t = new TH.CanvasTexture(c); t.colorSpace = TH.SRGBColorSpace; scene.background = t;
}

/* ---------- 射线：对 SDF 做球追踪 ---------- */
function pick(sx, sy) {
  if (!ready) return null;
  pig.updateWorldMatrix(true, false); invM.copy(pig.matrixWorld).invert();
  tmpV.set(sx / CW * 2 - 1, -(sy / CH * 2 - 1), .5).unproject(camera); tmpD.copy(tmpV).sub(camera.position).normalize();
  tmpO.copy(camera.position).applyMatrix4(invM); tmpD.transformDirection(invM);
  const o = [tmpO.x, tmpO.y, tmpO.z], d = [tmpD.x, tmpD.y, tmpD.z];
  let t0b = 0, t1b = 40; const lo = [-1.5, -.1, -.9], hi = [1.9, 1.65, .9];
  for (let a = 0; a < 3; a++) { if (Math.abs(d[a]) < 1e-6) { if (o[a] < lo[a] || o[a] > hi[a]) return null; continue; } let u = (lo[a] - o[a]) / d[a], v = (hi[a] - o[a]) / d[a]; if (u > v) [u, v] = [v, u]; t0b = Math.max(t0b, u); t1b = Math.min(t1b, v); if (t0b > t1b) return null; }
  let best = 1e9, bp = null, bn = null, t = t0b;
  for (let i = 0; i < 72 && t < t1b; i++) { const x = o[0] + d[0] * t, y = o[1] + d[1] * t, z = o[2] + d[2] * t, s = sdf(x, y, z); if (s < .0025) { bp = [x, y, z]; best = t; bn = gradN(x, y, z); break; } t += Math.max(s * .92, .004); }
  for (const s of SPH) { const ox = o[0] - s[0], oy = o[1] - s[1], oz = o[2] - s[2], b = ox * d[0] + oy * d[1] + oz * d[2], c = ox * ox + oy * oy + oz * oz - s[3] * s[3], disc = b * b - c; if (disc > 0) { const tt = -b - Math.sqrt(disc); if (tt > 0 && tt < best) { best = tt; bp = [o[0] + d[0] * tt, o[1] + d[1] * tt, o[2] + d[2] * tt]; bn = [(bp[0] - s[0]) / s[3], (bp[1] - s[1]) / s[3], (bp[2] - s[2]) / s[3]]; } } }
  return bp ? { p: bp, n: bn } : null;
}

/* ---------- 泥巴 ---------- */
function newPig() {
  washNo++; SEED = 7 + washNo * 131; phase = 'play'; resShown = false; t0 = clock; drops = []; mist = []; stars = []; impacts = []; for (let i = 0; i < NI; i++) impU[i].w = 0;
  $('result').classList.remove('show');
  const sk = SKINS[(washNo - 1) % SKINS.length]; for (const m of [pigMat, tailMat]) m.uniforms.uSkin.value.set(sk[0], sk[1], sk[2]);
  const ep = eyes.map(e => e.position);
  let n = 0;
  for (let i = 0; i < NV; i++) {
    const x = posA[i * 3], y = posA[i * 3 + 1], z = posA[i * 3 + 2], ny = nrmA[i * 3 + 1];
    let m = .2 + .6 * (1 - smooth(.12, 1.15, y)) + (fbm3(x * 2.2 + 5, y * 2.2, z * 2.2) - .5) * 1.9;
    m -= .8 * smooth(.95, 1.38, x) * smooth(.55, .95, y + .0);                 // 脸少一点泥
    m += .45 * (1 - smooth(.08, .3, y));                                        // 蹄子上泥厚
    m *= smooth(-.85, -.2, ny);                                                  // 肚子底下够不到：少泥
    for (const p of ep) if (Math.hypot(x - p.x, y - p.y, z - p.z) < .2) m = 0;   // 眼睛周围留干净
    if (i >= NS) m = m * .8 + .25;
    mudA[i] = m > .09 ? clamp(m, 0, 1.5) : 0; if (mudA[i] > 0) n++;
    wetA[i] = 0;
  }
  init0 = Math.max(1, n); rem = n; wetSum = 0; uploadMud(); uploadWet();
  yaw = yawT = YAW0; yawV = 0; hop.y = hop.v = 0;
  $('lvl').textContent = tr('lvl', { n: washNo, name: tr(NAMES[(washNo - 1) % NAMES.length]) }); hud();
  $('btnFlip').classList.add('pulse'); flipHinted = false;
  dirty = true;
}
const progress = () => ready ? 1 - rem / init0 : 0;
function hud() { $('score').innerHTML = tr('score', { s: '<b>' + Math.floor(Math.min(100, progress() * 100 + (phase === 'done' ? 100 : 0))) + '</b>' }); }
function uploadMud() { for (const a of mudAttrs) a.needsUpdate = true; }
function uploadWet() { for (const a of wetAttrs) a.needsUpdate = true; }

/* ---------- 冲洗 ---------- */
function washAt(h, dt) {
  const R = .3, R2 = R * R, [hx, hy, hz] = h.p, [nx, ny, nz] = h.n;
  let removed = 0, any = false;
  for (let i = 0; i < NV; i++) {
    const dx = posA[i * 3] - hx, dy = posA[i * 3 + 1] - hy, dz = posA[i * 3 + 2] - hz, d2 = dx * dx + dy * dy + dz * dz; if (d2 > R2) continue;
    if (nrmA[i * 3] * nx + nrmA[i * 3 + 1] * ny + nrmA[i * 3 + 2] * nz < -.15) continue;
    any = true; const f = 1 - Math.sqrt(d2) / R, ff = .45 + .55 * f;
    wetA[i] = Math.min(1, wetA[i] + dt * 7 * f);
    const before = mudA[i];
    if (before > 0) {
      const rate = 6 / (1 + before * .7); let v = before - rate * dt * ff * (.7 + .6 * texA[i]);
      if (v <= .08) { v = 0; rem--; } removed += before - v; mudA[i] = v;
    }
  }
  if (any) { uploadWet(); if (removed > 0) uploadMud(); wetSum = 1; }
  return { hit: any, removed };
}
function checkDone() {
  if (phase !== 'play' || progress() < .97) return;
  phase = 'done'; tDone = clock; mudA.fill(0); rem = 0; uploadMud(); spray = false; setJet(0, 0);
  hud(); toast(tr('mp.thanks'));
  squeal(.8, 1.1); setTimeout(() => oink(1.3), 380);
  [1047, 1319, 1568, 2093].forEach((f, i) => tone('sine', f, f * 1.003, .6, .12, .15 + i * .1));
  const r = bodyRect; for (let i = 0; i < 40; i++) stars.push({ x: r.x + rand(-.1, 1.1) * r.w, y: r.y + rand(-.3, 1.3) * r.h, t: -rand(0, 1.4), s: rand(5, 11) });
  hop.v = 3.2; W.vy = 2.2; vib([20, 40, 20]);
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
const boing = () => { tone('sine', 300, 120, .22, .08); };

/* ---------- 输入：单指/左键 = 喷水；双指拖动 / 右键拖动 = 转动小猪；底部大按钮 = 翻到另一面 ---------- */
function target(p, touch) { T.x = p.x; T.y = p.y - (touch ? 46 : 0); }
const ptrs = new Map(); let rotLast = 0;
wc.addEventListener('pointerdown', e => {
  e.preventDefault(); initAudio(); ptrs.set(e.pointerId, { x: e.clientX, type: e.pointerType });
  if (e.pointerType === 'mouse' && e.button === 2) { rotating = e.pointerId; rotLast = e.clientX; spray = false; setJet(0, 0); return; }
  if (ptrs.size >= 2) { rotating = 'multi'; spray = false; setJet(0, 0); rotLast = [...ptrs.values()].reduce((s, q) => s + q.x, 0) / ptrs.size; return; }
  if (phase !== 'play' || !ready) return;
  try { wc.setPointerCapture(e.pointerId); } catch (er) {}
  spray = true; impFirst = true; impCd = 0; target(ptr(e), e.pointerType !== 'mouse'); hint(''); hinted = true; idleT = 0; dirty = true;
});
wc.addEventListener('pointermove', e => {
  const q = ptrs.get(e.pointerId); if (q) q.x = e.clientX;
  if (rotating) { const cx = rotating === 'multi' ? [...ptrs.values()].reduce((s, a) => s + a.x, 0) / Math.max(1, ptrs.size) : e.clientX; yaw += (cx - rotLast) * .011; yawT = yaw; yawV = 0; rotLast = cx; dirty = true; return; }
  const p = ptr(e); if (spray || e.pointerType === 'mouse') target(p, e.pointerType !== 'mouse'); dirty = true;
});
const upH = e => { ptrs.delete(e.pointerId); if (!ptrs.size) { spray = false; rotating = null; setJet(0, 0); } else if (rotating === 'multi' && ptrs.size < 2) { rotating = null; spray = false; } else if (rotating === e.pointerId) rotating = null; };
wc.addEventListener('pointerup', upH); wc.addEventListener('pointercancel', upH);
wc.addEventListener('contextmenu', e => e.preventDefault());
function doTurn() {
  if (phase !== 'play') return; spray = false; setJet(0, 0);
  const k = Math.round((yawT - YAW0) / PI) + 1; yawT = YAW0 + k * PI; hop.v = 1.1;
  $('btnFlip').classList.remove('pulse'); tone('sine', 380, 520, .12, .12); noise(.12, .12, 'bandpass', 1200, 2400, 1);
}
$('btnFlip').addEventListener('click', () => { initAudio(); doTurn(); });
$('btnAgain').addEventListener('click', () => { initAudio(); newPig(); });
$('btnShare2').addEventListener('click', () => { if (window.Site) Site.share({ title: tr('name'), text: tr('share.score', { s: 100 }), url: Site.shareUrlFor('games/mud-pig-wash/') }); });

function onResize() {
  if (!renderer) return;
  renderer.setPixelRatio(prQ); renderer.setSize(CW, CH, false); layoutCamera(); makeSky(); projectRect(); dirty = true;
}
function onLang() { if (washNo) $('lvl').textContent = tr('lvl', { n: washNo, name: tr(NAMES[(washNo - 1) % NAMES.length]) }); hud(); const h = $('hint'); if (h.dataset.k) h.textContent = tr(h.dataset.k); if (resShown) { $('resT').textContent = tr('mp.done'); $('resTxt').innerHTML = tr('mp.res', { s: '<b>' + (G.sec || 1) + '</b>' }); } }
function projectRect() {
  if (!camera || !pig) return; pig.updateWorldMatrix(true, false);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const sx of [-.8, .8]) for (const sy of [.45, 1.0]) for (const sz of [-.45, .45]) { tmpV.set(sx, sy, sz).applyMatrix4(pig.matrixWorld).project(camera); const px = (tmpV.x + 1) / 2 * CW, py = (1 - tmpV.y) / 2 * CH; x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
  bodyRect = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

/* ---------- 更新 ---------- */
function addImpact(h, a) {
  const u = impU[impI]; u.set(h.p[0], h.p[1], h.p[2], a); impT[impI] = 0; impacts[impI] = clock; impI = (impI + 1) % NI;
}
function update(dt) {
  clock += dt; if (!ready) return false;
  // 撞击弹簧的“时间”
  for (let i = 0; i < NI; i++) if (impU[i].w > 0) { impT[i] += dt; if (impT[i] > 1.6) impU[i].w = 0; }
  // 转身：弹簧
  if (!rotating) { yawV += ((yawT - yaw) * 95 - yawV * 13.5) * dt; yaw += yawV * dt; }
  const turning = Math.abs(yawT - yaw) > .18 || Math.abs(yawV) > 1.2;
  pig.rotation.y = yaw;
  // 整体晃动：弹簧
  W.vx += (-W.x * 80 - W.vx * 5.2) * dt; W.x += W.vx * dt; W.vz += (-W.z * 80 - W.vz * 5.2) * dt; W.z += W.vz * dt;
  W.vy += (-W.y * 120 - W.vy * 6) * dt; W.y += W.vy * dt;
  hop.v -= 18 * dt; hop.y += hop.v * dt; if (hop.y < 0) { hop.y = 0; hop.v = hop.v < -.6 ? -hop.v * .35 : 0; }
  const br = Math.sin(clock * 2.1) * .006;
  wob.rotation.z = -W.x * .22; wob.rotation.x = W.z * .22; wob.position.y = hop.y * .16 + W.y * .03;
  wob.scale.set(1 + br * .4 - W.y * .05, 1 + br + W.y * .06, 1 + br * .4 - W.y * .05);
  tailMesh.rotation.z = Math.sin(clock * 5.2) * .18 + W.x * .5; tailMesh.rotation.x = Math.sin(clock * 3.3) * .08;
  blinkT -= dt; const bl = blinkT < 0 ? clamp(1 - Math.abs(blinkT + .08) / .08, 0, 1) : 0; if (blinkT < -.16) blinkT = rand(2, 5);
  for (const e of eyes) e.scale.y = 1 - bl * .9;
  // 水枪
  let act = true;
  if (spray && phase === 'play' && !turning) {
    idleT = 0; const h = pick(T.x, T.y); lastHit = h;
    if (h) {
      const r = washAt(h, dt);
      impCd -= dt; if (impCd <= 0) { impCd = .055; addImpact(h, impFirst ? .14 : .09); impFirst = false; }
      // 整体被推一下（沿法线反方向）
      tmpV.set(h.n[0], h.n[1], h.n[2]).transformDirection(pig.matrixWorld);
      W.vx -= tmpV.x * dt * 2.6; W.vz -= tmpV.z * dt * 2.6; W.vy -= dt * .9;
      setJet(1, 1);
      if (r.removed > 0) { if (Math.random() < .5) drops.push({ x: T.x + rand(-10, 10), y: T.y, vy: rand(20, 80), t: 0, r: rand(1.5, 3.5) }); }
      for (let i = 0; i < 3; i++) { const a = rand(-PI, 0) + rand(-.4, .4), v = rand(90, 260); mist.push({ x: T.x + rand(-6, 6), y: T.y + rand(-4, 4), vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, t: 0, r: rand(1.2, 3.2), mud: r.removed > 0 && Math.random() < .55 }); }
      oinkCd -= dt; if (oinkCd <= 0) { oinkCd = rand(1.2, 2.2); if (h.p[0] > .95 && h.p[1] > .6) squeal(.8, rand(.9, 1.15)); else oink(rand(.9, 1.2)); }
      if (r.removed > 0 && progress() > .9) for (let i = 0; i < NV; i++) if (mudA[i] > 0) { mudA[i] -= dt * .6; if (mudA[i] <= .08) { mudA[i] = 0; rem--; } }
      hud(); checkDone();
      const sideNow = G.side; // 一面快洗完就提示翻面
      if (!flipHinted && progress() > .35 && progress() < .8 && !$('btnFlip').dataset.used && rem < init0 * .6) { flipHinted = true; hint('mp.flip.hint', 5000); }
      void sideNow;
    } else { setJet(1, .3); for (let i = 0; i < 2; i++) { const a = rand(-PI, 0), v = rand(60, 160); mist.push({ x: T.x + rand(-6, 6), y: T.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, r: rand(1.2, 2.6), mud: false }); } }
  } else if (spray && turning) { setJet(0, 0); }
  // 残余的小泥点自己冲掉
  if (phase === 'play' && !spray && progress() > .93) { for (let i = 0; i < NV; i++) if (mudA[i] > 0) { mudA[i] -= dt * .5; if (mudA[i] <= .08) { mudA[i] = 0; rem--; } } uploadMud(); hud(); checkDone(); }
  // 湿度慢慢干
  if (!spray && wetSum > 0) { let any = 0; for (let i = 0; i < NV; i++) if (wetA[i] > 0) { wetA[i] = Math.max(0, wetA[i] - dt * .04); any = 1; } wetSum = any; uploadWet(); }
  for (const q of mist) { q.t += dt * 1.8; q.vy += 700 * dt; q.x += q.vx * dt; q.y += q.vy * dt; } mist = mist.filter(q => q.t < 1);
  for (const d of drops) { d.t += dt * .9; d.vy += 900 * dt; d.y += d.vy * dt; } drops = drops.filter(d => d.t < 1 && d.y < CH);
  for (const s of stars) s.t += dt; stars = stars.filter(s => s.t < 1.4);
  if (phase === 'done' && !resShown && clock - tDone > 2.2) showResult();
  if (phase === 'play' && !spray && idleT >= 0) { idleT += dt; if (idleT > 4 && !$('hint').classList.contains('show')) { hint('mp.hint', 4000); idleT = -8; } } else if (idleT < 0 && !spray) idleT += dt;
  // 自适应分辨率：帧太慢就降一点像素比
  frameN++; frameAcc += dt; if (frameN >= 50) { const avg = frameAcc / frameN; frameN = 0; frameAcc = 0; if (avg > .03 && prQ > .75) { prQ = Math.max(.75, prQ - .25); renderer.setPixelRatio(prQ); renderer.setSize(CW, CH, false); } }
  projectRect();
  return act;
}

/* ---------- 绘制：3D 画布 + 上层 2D 特效（水枪 / 水柱 / 水雾 / 星星） ---------- */
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawNozzle() {
  const ang = Math.atan2(T.y - NZ.y, T.x - NZ.x), a = spray ? ang : Math.atan2(-1, -.3);
  const tx = NZ.x, ty = NZ.y;
  ctx.save(); ctx.lineCap = 'round';
  const hx = tx + 90, hy = ty + 70; ctx.strokeStyle = '#1f6b3c'; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(tx - Math.cos(a) * 44, ty - Math.sin(a) * 44 + 4); ctx.bezierCurveTo(hx - 40, ty + 20, hx, hy - 30, hx + 30, CH + 30); ctx.stroke();
  ctx.strokeStyle = '#3bb06a'; ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.translate(tx, ty); ctx.rotate(a);
  const bg = ctx.createLinearGradient(0, -12, 0, 12); bg.addColorStop(0, '#6fd48e'); bg.addColorStop(.5, '#2f9a58'); bg.addColorStop(1, '#1d6b3b');
  ctx.fillStyle = bg; rr(-58, -11, 46, 22, 9); ctx.fill();
  const mg = ctx.createLinearGradient(0, -9, 0, 9); mg.addColorStop(0, '#f6e7a8'); mg.addColorStop(.5, '#d6a93a'); mg.addColorStop(1, '#8c6a14');
  ctx.fillStyle = mg; ctx.beginPath(); ctx.moveTo(-14, -9); ctx.lineTo(-2, -5); ctx.lineTo(-2, 5); ctx.lineTo(-14, 9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#b8bec4'; rr(-4, -6, 8, 12, 3); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.4)'; rr(-52, -9, 34, 3, 1.5); ctx.fill();
  ctx.restore();
}
function drawStream() {
  const sx = NZ.x, sy = NZ.y, ex = T.x, ey = T.y, d = hyp(ex - sx, ey - sy), cx = (sx + ex) / 2, cy = Math.min(sy, ey) - d * .18 - 12;
  const pts = []; for (let i = 0; i <= 28; i++) { const u = i / 28, wob2 = Math.sin(clock * 40 + i * .7) * 1.2 * u; pts.push([(1 - u) * (1 - u) * sx + 2 * u * (1 - u) * cx + u * u * ex + wob2, (1 - u) * (1 - u) * sy + 2 * u * (1 - u) * cy + u * u * ey]); }
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts) ctx.lineTo(p[0], p[1]); };
  path(); ctx.strokeStyle = 'rgba(150,210,250,.28)'; ctx.lineWidth = 14; ctx.stroke();
  path(); ctx.strokeStyle = 'rgba(190,230,255,.55)'; ctx.lineWidth = 8; ctx.stroke();
  path(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3.2; ctx.setLineDash([14, 9]); ctx.lineDashOffset = -clock * 260; ctx.stroke();
  ctx.restore();
  const g = ctx.createRadialGradient(ex, ey, 2, ex, ey, 34); g.addColorStop(0, 'rgba(255,255,255,.65)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, 34, 0, PI * 2); ctx.fill();
}
function drawStar(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = '#fffbe0'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .25 : s; const an = i * PI / 4; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.closePath(); ctx.fill(); ctx.shadowColor = '#ffe38a'; ctx.shadowBlur = 8; ctx.fill(); ctx.restore(); }
function render() {
  if (!CW || !renderer) return;
  if (ready) { for (const m of [pigMat, tailMat]) { const u = m.uniforms; u.uImpT.value = impT; } renderer.render(scene, camera); }
  ctx.clearRect(0, 0, CW, CH); if (!ready) return;
  for (const q of mist) { ctx.globalAlpha = (1 - q.t) * .8; ctx.fillStyle = q.mud ? '#6a4a2c' : '#e8f6ff'; ctx.beginPath(); ctx.arc(q.x, q.y, q.r * (1 - q.t * .4), 0, PI * 2); ctx.fill(); }
  for (const d of drops) { ctx.globalAlpha = (1 - d.t) * .85; ctx.fillStyle = 'rgba(110,80,50,.8)'; ctx.beginPath(); ctx.ellipse(d.x, d.y, d.r * .7, d.r * 1.5, 0, 0, PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
  if (spray && phase === 'play') drawStream();
  drawNozzle();
  for (const s of stars) if (s.t > 0) drawStar(s.x, s.y, s.s * Math.sin(s.t / 1.4 * PI), 1);
  ctx.globalAlpha = 1;
}
function recExtra(x, W2, H2) { x.drawImage($('fx'), 0, 0, W2, H2); }

function boot() {
  hud();
  try {
    renderer = new TH.WebGLRenderer({ canvas: wc, antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    prQ = Math.min(window.devicePixelRatio || 1, matchMedia('(pointer:coarse)').matches ? 1.75 : 2);
    renderer.setPixelRatio(prQ); renderer.setSize(CW, CH, false);
    buildScene(); layoutCamera(); makeSky();
  } catch (e) { failed = true; toast('WebGL ✗'); console.warn(e); return; }
  setTimeout(() => { ready = true; onResize(); newPig(); hint('mp.hint', 7000); dirty = true; }, 30);
}


/* ---------- 录像（共享 rec.js） ---------- */
const rec = window.TOBRec ? TOBRec.create({
  stage: $('stage'), canvas: $('c'), t: tr, lang: () => window.PK_I18N.lang(), onLang: f => window.PK_I18N.onChange(f),
  audio: () => { initAudio(); return { ctx: AC, node: master }; }, file: 'mud-pig-wash',
  overlay: (x, W, H, txt) => {
    if (typeof recExtra === 'function') recExtra(x, W, H);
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
