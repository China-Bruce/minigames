// 生成 1200×630 分享图（og:image）：og/site-{en,zh,ja}.jpg、games/<slug>/og-{en,zh,ja}.jpg
// 一次性资源脚本（需要 Playwright）：node scripts/make-og.js   —— 产物已提交，部署不需要运行它。
const path = require('path');
const fs = require('fs');
const PW = process.env.PLAYWRIGHT || '/workspace/pwtest/node_modules/playwright';
const { chromium } = require(PW);
const ROOT = path.resolve(__dirname, '..');
const b64 = f => 'data:image/' + (f.endsWith('.png') ? 'png' : f.endsWith('.webp') ? 'webp' : 'jpeg') + ';base64,' + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const SITE = {
  en: { name: 'Turn Off Brain', tag: 'Free satisfying mini-games in your browser', sub: 'No download · No sign-up · Phone & desktop' },
  zh: { name: '关脑小游戏', tag: '点开就玩的解压网页小游戏', sub: '免下载 · 免注册 · 手机电脑都能玩' },
  ja: { name: '脳オフゲーム', tag: 'ブラウザですぐ遊べる癒しのミニゲーム', sub: 'ダウンロード不要 · 登録不要 · スマホ & PC' },
};
const GAMES = {
  'pupu-nose': { bg: '#c99578', en: { name: 'Pop Pop Nose', tag: 'Pinch blackheads, pull out stubborn plugs, enjoy the fireworks', site: 'Turn Off Brain' },
    zh: { name: '噗噗鼻', tag: '两指一捏“噗”地挤出黑头，顽固的用镊子慢慢拔', site: '关脑小游戏' },
    ja: { name: 'プチプチ鼻', tag: '角栓を指でつまんで「プチッ」、頑固なのはピンセットで', site: '脳オフゲーム' } },
  'pluck-pluck': { bg: '#ffd9c2', en: { name: 'Pluck Pluck', tag: 'Grab a nose hair, pull slowly and steadily — pop! Too fast and it snaps', site: 'Turn Off Brain' },
    zh: { name: '拔拔鼻毛', tag: '夹住鼻毛匀速往外拉，“啵”地连根拔出——太快会断！', site: '关脑小游戏' },
    ja: { name: '鼻毛ぬきぬき', tag: '鼻毛をつまんでゆっくり引くと「スポッ」。速すぎると切れる！', site: '脳オフゲーム' } },
};
GAMES['lemon-foosball'] = { bg: '#f7f4ed', en: { name: 'Lemon Foosball', tag: 'Solo table football vs the computer — 3 levels, local leaderboard', site: 'Turn Off Brain' },
    zh: { name: '柠檬桌上足球', tag: '单人打电脑的桌上足球：三档难度，本地排行榜', site: '关脑小游戏' },
    ja: { name: 'レモン卓上サッカー', tag: 'ひとりでコンピューターと対戦、3レベル＋ローカルランキング', site: '脳オフゲーム' } };
GAMES['bubble-wrap'] = { bg: '#cfe9fb', en: { name: "Bubble Wrap", tag: "Tap or swipe to pop every bubble — mindless and satisfying", site: "Turn Off Brain" },
    zh: { name: "捏泡泡纸", tag: "点一点、划一划，“啪啪”捏爆每一个气泡", site: "关脑小游戏" },
    ja: { name: "プチプチつぶし", tag: "タップ＆なぞって、ぜんぶ「プチッ」とつぶそう", site: "脳オフゲーム" } };
GAMES['soap-cutting'] = { bg: '#f1dcc0', en: { name: "Soap Cutting", tag: "Slice colourful soap into thin pieces — crunchy and calming", site: "Turn Off Brain" },
    zh: { name: "切肥皂", tag: "咔嚓咔嚓切开彩色肥皂，治愈又解压", site: "关脑小游戏" },
    ja: { name: "石鹸カット", tag: "カラフルな石鹸をザクザクスライス。音までスッキリ", site: "脳オフゲーム" } };
GAMES['mud-pig-wash'] = { bg: '#d7ecfa', en: { name: "Mud Pig Wash", tag: "Hose the mud off a happy piglet — and hear it say thanks", site: "Turn Off Brain" },
    zh: { name: "洗猪", tag: "用水枪把泥巴小猪冲干净，听它说谢谢", site: "关脑小游戏" },
    ja: { name: "泥んこブタ洗い", tag: "ホースで子ブタの泥をピカピカに洗い流そう", site: "脳オフゲーム" } };
GAMES['sablune'] = { bg: '#3a2a55', en: { name: "Sablune", tag: "Slice soft sand. Fill a glass jar. Breathe.", site: "Turn Off Brain" },
    zh: { name: "切沙装罐", tag: "切开软沙，装满玻璃罐，慢慢呼吸。", site: "关脑小游戏" },
    ja: { name: "サンドカット", tag: "やわらかい砂を切って、瓶を満たして、呼吸する。", site: "脳オフゲーム" } };
GAMES['fluid'] = { bg: '#101018', en: { name: "Fluid", tag: "Stir colourful liquid with your fingers.", site: "Turn Off Brain" },
    zh: { name: "流体", tag: "用手指搅动彩色的液体。", site: "关脑小游戏" },
    ja: { name: "フルイド", tag: "指でカラフルな液体をかき混ぜる。", site: "脳オフゲーム" } };
GAMES['sand-and-ink'] = { bg: '#ebe4d4', en: { name: "Sand and Ink", tag: "Bloom ink on paper, or pour sand, water and fire.", site: "Turn Off Brain" },
    zh: { name: "墨息", tag: "在纸上晕开水墨，或倒沙子、水和火。", site: "关脑小游戏" },
    ja: { name: "墨息", tag: "紙に墨をにじませる。または砂・水・火を流す。", site: "脳オフゲーム" } };
GAMES['grain'] = { bg: '#1c1b18', en: { name: "Grain", tag: "Draw sand, water, fire and watch them react.", site: "Turn Off Brain" },
    zh: { name: "落沙", tag: "画沙子、水和火，看它们彼此反应。", site: "关脑小游戏" },
    ja: { name: "落ち砂", tag: "砂・水・火を描いて、反応を見る。", site: "脳オフゲーム" } };
GAMES['fireworks'] = { bg: '#0c0c1e', en: { name: "Fireworks", tag: "Tap the night sky and watch the bursts.", site: "Turn Off Brain" },
    zh: { name: "烟花秀", tag: "点一点夜空，看烟花绽放。", site: "关脑小游戏" },
    ja: { name: "花火ショー", tag: "夜空をタップして、花火を見る。", site: "脳オフゲーム" } };
GAMES['physics-sandbox'] = { bg: '#1b1e28', en: { name: "Physics Sandbox", tag: "Spawn, drag, smash and explode.", site: "Turn Off Brain" },
    zh: { name: "物理沙盒", tag: "生成、拖拽、砸碎、炸掉。", site: "关脑小游戏" },
    ja: { name: "物理サンドボックス", tag: "生み出して、ドラッグして、壊して、爆破する。", site: "脳オフゲーム" } };
GAMES['stress-relief'] = { bg: '#12080c', en: { name: "Stress Relief", tag: "Pop bubbles, burn a rant, invent an excuse.", site: "Turn Off Brain" },
    zh: { name: "解压中心", tag: "捏泡泡、烧掉烦心事、编一条借口。", site: "关脑小游戏" },
    ja: { name: "ストレス発散", tag: "バブルをつぶし、不満を燃やし、言い訳を作る。", site: "脳オフゲーム" } };
GAMES['particle-life'] = { bg: '#101014', en: { name: "Particle Life", tag: "Colours attract and repel, and patterns appear.", site: "Turn Off Brain" },
    zh: { name: "粒子生命", tag: "颜色互相吸引或排斥，图案自己长出来。", site: "关脑小游戏" },
    ja: { name: "パーティクルライフ", tag: "色が引き合い、反発し、模様が現れる。", site: "脳オフゲーム" } };
GAMES['suika'] = { bg: '#c68e51', en: { name: "Suika", tag: "Drop fruit, merge matches, grow a watermelon.", site: "Turn Off Brain" },
    zh: { name: "合成西瓜", tag: "放下水果，相同的合成，长大成西瓜。", site: "关脑小游戏" },
    ja: { name: "スイカゲーム", tag: "果物を落とし、同じものを合成し、スイカを育てる。", site: "脳オフゲーム" } };
GAMES['color-buttons'] = { bg: '#1e3a8a', en: { name: "Color Buttons", tag: "Tap the colourful buttons as they pop up.", site: "Turn Off Brain" },
    zh: { name: "彩色按钮", tag: "冒出来的彩色按钮，一个个点掉。", site: "关脑小游戏" },
    ja: { name: "カラーボタン", tag: "現れるカラフルなボタンを、タップして消す。", site: "脳オフゲーム" } };
GAMES['milk-cow'] = { bg: '#b8e4ff', en: { name: "Milk the Cow", tag: "Hold a teat, pull down, and fill the bucket — the cow will moo", site: "Turn Off Brain" },
    zh: { name: "挤牛奶", tag: "按住乳头往下拉，鲜奶滴进木桶，奶牛还会哞哞叫", site: "关脑小游戏" },
    ja: { name: "牛乳しぼり", tag: "乳頭を引いてしぼる。バケツがいっぱいになるまで、牛がモーと鳴く", site: "脳オフゲーム" } };
GAMES['slime-squish'] = { bg: '#d4f7e0', en: { name: "Slime Squish", tag: "Squish, stretch and jiggle a glossy slime", site: "Turn Off Brain" },
    zh: { name: "捏史莱姆", tag: "捏、拉、抖，软软的史莱姆", site: "关脑小游戏" },
    ja: { name: "スライムむにゅむにゅ", tag: "むにゅっと押して、びよーんと伸ばす", site: "脳オフゲーム" } };
GAMES['keyboard-clack'] = { bg: '#d4e3f7', en: { name: "Keyboard Clack", tag: "Clack away on a clicky mechanical keyboard", site: "Turn Off Brain" },
    zh: { name: "敲键盘", tag: "噼里啪啦敲机械键盘", site: "关脑小游戏" },
    ja: { name: "キーボードカチカチ", tag: "カチカチ鳴らして気持ちいい", site: "脳オフゲーム" } };
GAMES['lawn-mowing'] = { bg: '#ddf7d4', en: { name: "Lawn Mowing", tag: "Mow a tall lawn into neat stripes", site: "Turn Off Brain" },
    zh: { name: "割草", tag: "把杂草割成整齐的条纹", site: "关脑小游戏" },
    ja: { name: "芝刈り", tag: "伸びた芝をきれいなシマ模様に", site: "脳オフゲーム" } };
GAMES['wood-plane'] = { bg: '#f7e7d4', en: { name: "Wood Planing", tag: "Plane a rough board smooth, with curly shavings", site: "Turn Off Brain" },
    zh: { name: "刨木头", tag: "把粗糙木板刨得光滑，刨花卷卷飞出", site: "关脑小游戏" },
    ja: { name: "かんな掛け", tag: "ざらざらの板をつるつるに、削りくずがくるり", site: "脳オフゲーム" } };
GAMES['pottery-wheel'] = { bg: '#f7ded4', en: { name: "Pottery Wheel", tag: "Shape spinning clay into a vase with your finger", site: "Turn Off Brain" },
    zh: { name: "陶艺转盘", tag: "用手指把旋转的泥坯捏成花瓶", site: "关脑小游戏" },
    ja: { name: "ろくろ", tag: "回る粘土を指で花びんの形に", site: "脳オフゲーム" } };
const GAME = GAMES['pupu-nose'];
const FONT = `font-family:"Noto Sans CJK SC","Noto Sans CJK JP","Noto Sans",system-ui,sans-serif`;
const css = `*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;${FONT};color:#3b2a33}`;
const siteHtml = (l, s) => `<html lang="${l}"><style>${css}
.w{width:1200px;height:630px;background:linear-gradient(135deg,#fff7f2,#ffe1ea 60%,#ffd0dd);display:flex;align-items:center;padding:0 70px;gap:56px}
.l{flex:1}.ic{width:120px;height:120px;border-radius:28px;box-shadow:0 10px 30px #ff4f8b44}
h1{font-size:${l === 'en' ? 84 : 88}px;font-weight:900;margin:26px 0 14px;letter-spacing:${l === 'en' ? 0 : 4}px;line-height:1.05}
.t{font-size:36px;font-weight:800;color:#ff4f8b;line-height:1.3}.s{font-size:26px;color:#8a7380;margin-top:18px;font-weight:700}
.card{width:440px;border-radius:28px;overflow:hidden;background:#fff;box-shadow:0 18px 50px #b4566d40;transform:rotate(3deg)}
.card img{width:440px;height:330px;object-fit:cover;display:block}.card div{padding:16px 22px;font-size:30px;font-weight:900}
.u{position:absolute;left:70px;bottom:34px;font-size:24px;font-weight:800;color:#b48a98}</style>
<div class="w"><div class="l"><img class="ic" src="${b64('icon.png')}"><h1>${s.name}</h1><div class="t">${s.tag}</div><div class="s">${s.sub}</div></div>
<div class="card"><img src="${b64('games/pupu-nose/thumb.webp')}"><div>${GAME[l].name}</div></div></div><div class="u">turnoffbrain.com</div></html>`;
const gameHtml = (l, g, slug) => `<html lang="${l}"><style>${css}
.w{width:1200px;height:630px;position:relative;background:${GAMES[slug].bg}}
.bg{position:absolute;right:0;top:0;width:640px;height:630px;object-fit:cover}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,#fff3f6 0,#fff3f6 520px,#fff3f600 700px)}
.l{position:absolute;left:70px;top:0;bottom:0;width:560px;display:flex;flex-direction:column;justify-content:center}
h1{font-size:${l === 'en' ? 96 : 110}px;font-weight:900;color:#ff5c8a;line-height:1.05;letter-spacing:${l === 'en' ? 0 : 6}px;text-shadow:0 5px 0 #fff,0 10px 0 #ffb3c6}
.t{font-size:34px;font-weight:800;line-height:1.4;margin-top:34px}
.site{display:flex;align-items:center;gap:14px;margin-top:40px;font-size:28px;font-weight:900;color:#8a5a68}.site img{width:56px;height:56px;border-radius:14px}</style>
<div class="w"><img class="bg" src="${b64('games/' + slug + '/thumb.webp')}"><div class="fade"></div>
<div class="l"><h1>${g.name}</h1><div class="t">${g.tag}</div><div class="site"><img src="${b64('icon.png')}">${g.site} · turnoffbrain.com</div></div></div></html>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  fs.mkdirSync(path.join(ROOT, 'og'), { recursive: true });
  for (const l of ['en', 'zh', 'ja']) {
    if (process.env.ONLY) { /* 只生成某个游戏 */ } else {
    await p.setContent(siteHtml(l, SITE[l])); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(ROOT, `og/site-${l}.jpg`), type: 'jpeg', quality: 88 });
    }
    for (const slug of Object.keys(GAMES)) {
      if (process.env.ONLY && process.env.ONLY !== slug) continue;
      await p.setContent(gameHtml(l, GAMES[slug][l], slug)); await p.waitForTimeout(150);
      await p.screenshot({ path: path.join(ROOT, `games/${slug}/og-${l}.jpg`), type: 'jpeg', quality: 85 });
    }
  }
  await b.close();
  console.log('ok');
})();
