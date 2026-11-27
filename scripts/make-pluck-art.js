// 拔拔鼻毛：用游戏自身的画面生成 thumb.webp（480×360，首页卡片）和 icon.png（512×512）。
// 一次性资源脚本（需要 Playwright + 本地 wrangler pages dev 在 8788）：node scripts/make-pluck-art.js —— 产物已提交。
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require(process.env.PLAYWRIGHT || '/workspace/pwtest/node_modules/playwright');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'games/pluck-pluck');
const BASE = process.env.BASE || 'http://127.0.0.1:8788';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(BASE + '/games/pluck-pluck/');
  await p.addStyleTag({ content: '#top,#bottom,#recBar,#hint,#combo,.ov{display:none!important}' });
  await p.evaluate(() => { Math.random = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7); window.__pk.start(1); });
  await p.waitForTimeout(300);
  // 先拔一根（出粒子），再夹住另一根拉到一半
  const pull = async (i, frac, steps, hold) => {
    const h = await p.evaluate(i => window.__pk.hairScreen(i), i);
    const ux = h.x - h.rx, uy = h.y - h.ry, ul = Math.hypot(ux, uy), d = h.D * h.S * frac;
    await p.mouse.move(h.x, h.y); await p.mouse.down();
    for (let k = 1; k <= steps; k++) { await p.mouse.move(h.x + ux / ul * d * k / steps, h.y + uy / ul * d * k / steps); await p.waitForTimeout(25); }
    await p.waitForTimeout(hold);
  };
  await pull(1, .6, 16, 1500); await p.mouse.up();
  await pull(4, .62, 16, 450);
  const st = await p.evaluate(() => { const r = document.getElementById('stage').getBoundingClientRect(); return { l: r.left, w: r.width, S: window.__pk.hairScreen(0).S }; });
  const S = st.S, cx = st.l + st.w / 2;
  const toY = y => (900 - 640 * S) / 2 + 10 + y * S;
  const y0 = toY(80), y1 = toY(565), hgt = y1 - y0, wid = hgt * 4 / 3;
  await p.screenshot({ path: '/tmp/pk-thumb.png', clip: { x: cx - wid / 2, y: y0, width: wid, height: hgt } });
  const sq = toY(560) - toY(250);
  await p.screenshot({ path: '/tmp/pk-icon.png', clip: { x: cx - sq / 2, y: toY(250), width: sq, height: sq } });
  await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', '/tmp/pk-thumb.png', '-vf', 'scale=480:360:flags=lanczos', '-quality', '84', path.join(OUT, 'thumb.webp')]);
  execFileSync('python3', ['-c', `from PIL import Image,ImageDraw
im=Image.open('/tmp/pk-icon.png').convert('RGB').resize((512,512),Image.LANCZOS)
m=Image.new('L',(512,512),0);ImageDraw.Draw(m).rounded_rectangle((0,0,511,511),radius=112,fill=255)
o=Image.new('RGBA',(512,512),(0,0,0,0));o.paste(im,(0,0),m);o.save('${path.join(OUT, 'icon.png')}',optimize=True)`]);
  console.log('ok');
})();
