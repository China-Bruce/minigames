/*
 * rec.js —— 游戏录像共享模块（关脑小游戏）。
 *   canvas.captureStream(30) + Web Audio MediaStreamDestination（音效同时进扬声器和录像）→ MediaRecorder。
 *   录制画布 = 游戏画布 + 游戏自己画的 HUD（overlay 回调）+ 右下角水印 turnoffbrain.com。
 *   自动插入「⏺ 录像」按钮（#recBar，放在 stage 里，位置用游戏自己的 CSS 覆盖 #recBar）和预览弹窗（#recOv）。
 *   不支持 MediaRecorder / captureStream 的浏览器什么都不显示。
 *
 *   const rec = TOBRec.create({
 *     stage, canvas,                    // 游戏舞台元素、主画布
 *     t: (k) => '…',                   // 可选：游戏字典（rec.title / rec.text 等可覆盖内置文案）
 *     lang: () => 'zh', onLang: fn => {},
 *     audio: () => ({ ctx, node }),     // 录像开始时调用：AudioContext 和总音量节点（已连到扬声器）
 *     overlay: (x, W, H, txt) => {},    // 在录制帧上画 HUD；坐标是 CSS 像素；txt(文字, x, y, 字号, 颜色[, 对齐])
 *     file: 'pop-pop-nose',             // 下载文件名中段
 *     maxSec: 60,
 *   });
 *   rec.ok / rec.start() / rec.stop() / rec.get() / rec.close()
 */
(() => {
  const L = {
    en: { btn: '⏺ Record', stop: 'Stop', title: 'Your clip 🎬', dl: '⬇ Download', share: '📤 Share', close: '✕ Close', fail: 'Recording isn’t available in this browser', text: 'turnoffbrain.com' },
    zh: { btn: '⏺ 录像', stop: '停止', title: '你的录像 🎬', dl: '⬇ 下载', share: '📤 分享', close: '✕ 关闭', fail: '这个浏览器暂不支持录像', text: 'turnoffbrain.com' },
    ja: { btn: '⏺ 録画', stop: '停止', title: 'あなたの録画 🎬', dl: '⬇ 保存', share: '📤 シェア', close: '✕ 閉じる', fail: 'このブラウザでは録画できません', text: 'turnoffbrain.com' },
  };
  const CSS = `#recBar{position:absolute;left:8px;bottom:158px;z-index:4;pointer-events:auto}
.recbtn{min-width:40px;height:34px;padding:0 10px;border-radius:12px;border:2px solid #fff;background:#fffc;font:inherit;font-weight:900;font-size:13px;cursor:pointer;color:#5a2d3a;box-shadow:0 2px 6px #0002;line-height:1;white-space:nowrap}
.recbtn:active{transform:translateY(1px)}
.recbtn.recon{display:flex;align-items:center;gap:5px;color:#c4002c;border-color:#ff9aa8;background:#fff}
.recbtn[hidden]{display:none}
.rdot{width:10px;height:10px;border-radius:50%;background:#e8002d;animation:rblink 1s infinite}
@keyframes rblink{50%{opacity:.25}}
.rec-on #recBar{z-index:7}
#recOv{position:fixed;inset:0;z-index:80;background:#000b;display:flex;align-items:center;justify-content:center;padding:16px}
#recOv[hidden]{display:none}
.recbox{background:#fff7f9;border-radius:20px;padding:14px;width:min(440px,100%);max-height:100%;display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 40px #0008;font-family:inherit}
.rech{font-weight:900;font-size:17px;color:#b81d55;text-align:center}
#recVid{width:100%;max-height:62vh;background:#000;border-radius:12px;display:block}
.recbtns{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.rb{font:inherit;font-size:14px;font-weight:800;color:#5a2d3a;text-decoration:none;background:#fff;border:2px solid #ffb3c6;border-radius:999px;padding:7px 16px;cursor:pointer}
.rb.main{background:linear-gradient(#ff8fb1,#ff5c8a);color:#fff;border-color:#ff5c8a}
@media (hover:hover){.rb:hover{filter:brightness(1.05)}.recbtn:hover{background:#fff;border-color:#ff8fb1}}`;
  // 只在真 H.264 时用 mp4（Safari / 带专有编解码的 Chrome）；否则 webm（Chromium 的 vp9-in-mp4 在 iOS 上放不了）
  const MIMES = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4;codecs=avc1', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
  const supported = !!(window.MediaRecorder && window.HTMLCanvasElement && HTMLCanvasElement.prototype.captureStream && window.MediaStream);
  const pickMime = () => { for (const m of MIMES) { try { if (MediaRecorder.isTypeSupported(m)) return m; } catch (e) {} } return ''; };
  const fmt = s => { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const FONT = '"PingFang SC","Hiragino Sans","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif';

  function create(o) {
    const R = { on: false, c: null, x: null, dest: null, destFor: null, mr: null, chunks: [], t0: 0, timer: 0, raf: 0, url: '', blob: null, file: null, ext: 'webm' };
    const api = { ok: supported, start, stop, get: () => R, close };
    if (!supported || !o || !o.stage || !o.canvas) { api.ok = false; return api; }
    const lang = () => { const l = o.lang ? o.lang() : 'en'; return L[l] ? l : 'en'; };
    const tx = k => { const v = o.t ? o.t('rec.' + k) : undefined; return v && v !== 'rec.' + k ? v : L[lang()][k]; };
    const maxSec = o.maxSec || 60;

    if (!document.getElementById('tob-rec-css')) {
      const st = document.createElement('style'); st.id = 'tob-rec-css'; st.textContent = CSS;
      document.head.prepend(st);   // 放最前：游戏自己的 #recBar 规则可以覆盖位置
    }
    const bar = document.createElement('div');
    bar.id = 'recBar';
    bar.innerHTML = '<button class="recbtn" id="btnRec" type="button"></button><button class="recbtn recon" id="btnRecStop" type="button" hidden><i class="rdot"></i><span id="recTime">0:00</span> <span id="recStopLbl"></span></button>';
    o.stage.appendChild(bar);
    const ov = document.createElement('div');
    ov.id = 'recOv'; ov.hidden = true;
    ov.innerHTML = '<div class="recbox" role="dialog" aria-modal="true" aria-labelledby="recH"><div class="rech" id="recH"></div><video id="recVid" controls playsinline loop></video><div class="recbtns"><a class="rb main" id="recDl" href="#" download></a><button class="rb" id="recShare" type="button" hidden></button><button class="rb" id="recClose" type="button"></button></div></div>';
    document.body.appendChild(ov);
    const $ = id => document.getElementById(id);
    function label() {
      $('btnRec').textContent = tx('btn'); $('recStopLbl').textContent = tx('stop'); $('recH').textContent = tx('title');
      $('recDl').textContent = tx('dl'); $('recShare').textContent = tx('share'); $('recClose').textContent = tx('close');
    }
    label();
    if (o.onLang) o.onLang(label);

    function draw() {
      const c = R.c, x = R.x; if (!c) return;
      const W = c.width, H = c.height, cw = o.canvas.clientWidth || W, ch = o.canvas.clientHeight || H, k = W / cw;
      x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.shadowBlur = 0;
      x.drawImage(o.canvas, 0, 0, W, H);
      x.save(); x.scale(k, k); x.textBaseline = 'top'; x.lineJoin = 'round';
      const txt = (t, X, Y, size, col, align) => {
        x.font = '900 ' + size + 'px ' + FONT; x.textAlign = align || 'left';
        x.lineWidth = 4; x.strokeStyle = 'rgba(255,255,255,.92)'; x.strokeText(t, X, Y); x.fillStyle = col; x.fillText(t, X, Y);
        x.textAlign = 'left';
      };
      try { if (o.overlay) o.overlay(x, cw, ch, txt); } catch (e) {}
      x.globalAlpha = 1;
      x.font = '800 13px ' + FONT; x.textAlign = 'right'; x.textBaseline = 'bottom'; x.fillStyle = 'rgba(255,255,255,.85)';
      x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 4;
      x.fillText('turnoffbrain.com', cw - 10, ch - 8);
      x.restore();
    }
    function loop() { if (!R.on) return; draw(); R.raf = requestAnimationFrame(loop); }
    function ui() { $('btnRec').hidden = R.on; $('btnRecStop').hidden = !R.on; o.stage.classList.toggle('rec-on', R.on); }

    function start() {
      if (R.on) return;
      const cw = o.canvas.clientWidth, ch = o.canvas.clientHeight;
      const dpr = Math.max(window.devicePixelRatio || 1, 1);
      const sc = Math.min(dpr, 1280 / Math.max(cw, ch));
      const c = document.createElement('canvas');
      c.width = Math.round(cw * sc / 2) * 2; c.height = Math.round(ch * sc / 2) * 2;
      R.c = c; R.x = c.getContext('2d'); draw();
      const tracks = [...c.captureStream(30).getVideoTracks()];
      try {
        const a = o.audio && o.audio();
        if (a && a.ctx && a.node && a.ctx.createMediaStreamDestination) {
          if (!R.dest || R.destFor !== a.node) { R.dest = a.ctx.createMediaStreamDestination(); a.node.connect(R.dest); R.destFor = a.node; }
          tracks.push(...R.dest.stream.getAudioTracks());
        }
      } catch (e) {}
      const ms = new MediaStream(tracks), mime = pickMime();
      let mr;
      try { mr = new MediaRecorder(ms, mime ? { mimeType: mime, videoBitsPerSecond: 5e6, audioBitsPerSecond: 128e3 } : undefined); }
      catch (e) { try { mr = new MediaRecorder(ms); } catch (e2) { alert(tx('fail')); R.c = R.x = null; return; } }
      R.chunks = []; R.mr = mr;
      mr.ondataavailable = e => { if (e.data && e.data.size) R.chunks.push(e.data); };
      mr.onstop = () => {
        ms.getVideoTracks().forEach(t => t.stop());
        const type = (mr.mimeType || mime || 'video/webm').split(';')[0];
        R.ext = type.includes('mp4') ? 'mp4' : 'webm';
        R.blob = new Blob(R.chunks, { type }); R.c = R.x = null;
        preview();
      };
      mr.start(250); R.on = true; R.t0 = performance.now(); $('recTime').textContent = '0:00'; ui(); loop();
      R.timer = setInterval(() => { const s = (performance.now() - R.t0) / 1000; $('recTime').textContent = fmt(s); if (s >= maxSec) stop(); }, 250);
    }
    function stop() {
      if (!R.on) return;
      R.on = false; clearInterval(R.timer); cancelAnimationFrame(R.raf); ui();
      try { R.mr.requestData(); R.mr.stop(); } catch (e) {}
    }
    function preview() {
      if (!R.blob || !R.blob.size) return;
      if (R.url) URL.revokeObjectURL(R.url);
      R.url = URL.createObjectURL(R.blob);
      const d = new Date(), p = n => String(n).padStart(2, '0');
      const name = 'turnoffbrain-' + (o.file || 'game') + '-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) + '.' + R.ext;
      R.file = null; try { R.file = new File([R.blob], name, { type: R.blob.type }); } catch (e) {}
      const v = $('recVid'); v.src = R.url;
      const dl = $('recDl'); dl.href = R.url; dl.download = name;
      $('recShare').hidden = !(R.file && navigator.canShare && navigator.canShare({ files: [R.file] }));
      label(); ov.hidden = false; v.play().catch(() => {});
    }
    function close() { ov.hidden = true; $('recVid').pause(); }

    $('btnRec').addEventListener('click', e => { e.stopPropagation(); start(); });
    $('btnRecStop').addEventListener('click', e => { e.stopPropagation(); stop(); });
    ['pointerdown', 'touchstart', 'mousedown'].forEach(ev => bar.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
    $('recClose').addEventListener('click', close);
    ov.addEventListener('click', e => { if (e.target === ov) close(); });
    $('recShare').addEventListener('click', async () => {
      try { await navigator.share({ files: [R.file], title: (o.t && o.t('name')) || document.title, text: tx('text') }); } catch (e) {}
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !ov.hidden) close(); });
    return api;
  }
  window.TOBRec = { create, supported };
})();
