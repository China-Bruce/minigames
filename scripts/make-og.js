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
GAMES['high-pressure-wash'] = { bg: '#b7e3f2', en: { name: "Pressure Wash", tag: "Hold to spray and blast the dirt away", site: "Turn Off Brain" },
    zh: { name: "高压水枪洗地", tag: "按住喷射，把脏东西冲得干干净净", site: "关脑小游戏" },
    ja: { name: "高圧洗浄", tag: "押しっぱなしで噴射して、汚れを洗い流す", site: "脳オフゲーム" } };
GAMES['peel-screen-film'] = { bg: '#e6dff3', en: { name: "Peel the Screen Film", tag: "Peel the film from the corner — slow and satisfying", site: "Turn Off Brain" },
    zh: { name: "撕手机膜", tag: "从角落慢慢撕开，听那一声嘶啦", site: "关脑小游戏" },
    ja: { name: "保護フィルム剥がし", tag: "角からゆっくり剥がして、あの音を聞く", site: "脳オフゲーム" } };
GAMES['peel-orange'] = { bg: '#ffe7c2', en: { name: "Peel an Orange", tag: "Peel the skin, pull the segments apart, and eat", site: "Turn Off Brain" },
    zh: { name: "剥橘子", tag: "把皮剥下来，再一瓣瓣掰开吃掉", site: "关脑小游戏" },
    ja: { name: "みかんの皮むき", tag: "皮をむいて、房を一つずつ分けて食べる", site: "脳オフゲーム" } };
GAMES['crush-noodles'] = { bg: '#f3e0b8', en: { name: "Crush Instant Noodles", tag: "Crush the brick through the pack, then tear in the seasoning", site: "Turn Off Brain" },
    zh: { name: "捏碎方便面", tag: "隔着包装把面饼捏得粉碎，再撒上调料", site: "关脑小游戏" },
    ja: { name: "カップ麺を砕く", tag: "袋の上から麺を砕いて、スープの素をふりかける", site: "脳オフゲーム" } };
GAMES['pull-radish'] = { bg: '#8ec8f0', en: { name: "Pull the Radish", tag: "Grab the leaves and pull — it keeps getting longer", site: "Turn Off Brain" },
    zh: { name: "拔萝卜", tag: "抓住叶子往上拔，越拔越长、越拔越离谱", site: "关脑小游戏" },
    ja: { name: "大根抜き", tag: "葉をつかんで引っ張り上げる。どんどん長くなっていく", site: "脳オフゲーム" } };
GAMES['shear-sheep'] = { bg: '#c5e8ff', en: { name: "Shear the Sheep", tag: "Glide the clippers through fluffy wool until the sheep is bare", site: "Turn Off Brain" },
    zh: { name: "给羊剪毛", tag: "用电推子滑过蓬松的羊毛，剪完它会害羞地咩叫", site: "关脑小游戏" },
    ja: { name: "羊の毛刈り", tag: "ふわふわの毛にバリカンを滑らせると、羊ははにかんで鳴く", site: "脳オフゲーム" } };
GAMES['pet-cat'] = { bg: '#f3d5b0', en: { name: "Pet the Cat", tag: "Stroke with the fur and it purrs; against it, the cat puffs up", site: "Turn Off Brain" },
    zh: { name: "撸猫", tag: "顺着毛撸会呼噜，逆着毛会炸毛，猫毛还会飘起来", site: "关脑小游戏" },
    ja: { name: "猫をなでる", tag: "毛並みに沿ってなでるとゴロゴロ、逆なですると逆立つ", site: "脳オフゲーム" } };
GAMES['bubble-gum'] = { bg: '#ffc2d4', en: { name: "Bubble Gum", tag: "Hold to blow a huge bubble — pop it and it sticks to your face", site: "Turn Off Brain" },
    zh: { name: "吹泡泡糖", tag: "长按把泡泡吹得大大的，人会被带着飘起来，一破就糊一脸", site: "关脑小游戏" },
    ja: { name: "ガムの風船", tag: "長押しで大きなガム風船。割れると顔にベタッ", site: "脳オフゲーム" } };
GAMES['poke-jelly'] = { bg: '#ffd6e8', en: { name: "Poke the Jelly", tag: "Poke, drag, and jiggle — the jelly has a face, and it can get mad", site: "Turn Off Brain" },
    zh: { name: "戳果冻", tag: "戳、拖、弹都会晃，果冻有表情，戳多了会生气", site: "关脑小游戏" },
    ja: { name: "ゼリーをつつく", tag: "つついたり引っ張ったりするとプルプル。顔があって、怒りもする", site: "脳オフゲーム" } };
GAMES['swat-mosquito'] = { bg: '#161228', en: { name: "Swat Mosquitoes", tag: "Clap both hands and hear that satisfying smack", site: "Turn Off Brain" },
    zh: { name: "拍蚊子", tag: "两手一拍，听那一声「啪」", site: "关脑小游戏" },
    ja: { name: "蚊たたき", tag: "両手でパチン。あの気持ちいい音を聞く", site: "脳オフゲーム" } };
GAMES['smash-ice'] = { bg: '#0d2a44', en: { name: "Smash the Ice", tag: "Swing the hammer and listen to the ice crack", site: "Turn Off Brain" },
    zh: { name: "敲冰面", tag: "挥锤砸下去，听冰面清脆地裂开", site: "关脑小游戏" },
    ja: { name: "氷割り", tag: "ハンマーを振り下ろして、氷の割れる音を聞く", site: "脳オフゲーム" } };
GAMES['fry-egg'] = { bg: '#3a2418', en: { name: "Fry an Egg", tag: "Crack it on the pan and listen to the sizzle", site: "Turn Off Brain" },
    zh: { name: "打蛋煎蛋", tag: "往锅边一磕，听热油滋滋响", site: "关脑小游戏" },
    ja: { name: "卵を割って焼く", tag: "フライパンの縁で割り、油のジュワッという音を聞く", site: "脳オフゲーム" } };
GAMES['snow-globe'] = { bg: '#1a2840', en: { name: "Snow Globe", tag: "Give it a shake and watch the snow drift down", site: "Turn Off Brain" },
    zh: { name: "摇雪花球", tag: "轻轻一摇，看雪花缓缓飘落", site: "关脑小游戏" },
    ja: { name: "スノーグローブ", tag: "やさしく振って、雪がゆっくり舞い落ちるのを見る", site: "脳オフゲーム" } };
GAMES['elevator-button'] = { bg: '#1c1c24', en: { name: "Mash the Elevator", tag: "This button might do something if you mash it enough", site: "Turn Off Brain" },
    zh: { name: "疯狂按电梯", tag: "这个按钮，按了说不定有用", site: "关脑小游戏" },
    ja: { name: "エレベーター連打", tag: "このボタン、連打すれば何か起きるかもしれない", site: "脳オフゲーム" } };
GAMES['rubber-duck-army'] = { bg: '#9ad8ee', en: { name: "Rubber Duck Army", tag: "Tap a duck, hear a squeak, and hatch another one", site: "Turn Off Brain" },
    zh: { name: "橡皮鸭军团", tag: "按一下鸭子，「嘱」地叫一声，再孵出一只小鸭子", site: "关脑小游戏" },
    ja: { name: "ラバーダック軍団", tag: "アヒルをタップすると「キュッ」。そして子アヒルがもう一羽", site: "脳オフゲーム" } };
GAMES['popcorn-pot'] = { bg: '#f3d7a8', en: { name: "Popcorn Pot", tag: "Pour in the kernels, light the stove, and listen to them pop", site: "Turn Off Brain" },
    zh: { name: "爆米花锅", tag: "把玉米粒撒进锅里，点火后听它们啪啪爆开", site: "关脑小游戏" },
    ja: { name: "ポップコーン鍋", tag: "コーンを鍋に入れて火をつけ、パチパチ弾ける音を聞く", site: "脳オフゲーム" } };
GAMES['peel-egg'] = { bg: '#f0e0c8', en: { name: "Peel a Boiled Egg", tag: "Crack a ring of lines, then peel the shell off in sheets", site: "Turn Off Brain" },
    zh: { name: "剥鸡蛋壳", tag: "先磕出一圈裂纹，再把蛋壳整片剥下来", site: "关脑小游戏" },
    ja: { name: "ゆで卵の殻むき", tag: "一周ひびを入れてから、殻を大きな破片ではがす", site: "脳オフゲーム" } };
GAMES['dog-bubble-bath'] = { bg: '#cfe8ff', en: { name: "Dog Bubble Bath", tag: "Rub up a mountain of bubbles, then blow the dog into a fluffball", site: "Turn Off Brain" },
    zh: { name: "给狗搓泡泡澡", tag: "在狗身上搓出一大堆泡泡，再给它吹成一团毛球", site: "关脑小游戏" },
    ja: { name: "犬の泡風呂", tag: "体をこすって泡を山ほど作り、乾かしてふわふわの毛玉に", site: "脳オフゲーム" } };
GAMES['toothpaste-art'] = { bg: '#d8f0ea', en: { name: "Toothpaste Art", tag: "Squeeze a thick ribbon of striped paste — even onto the toothbrush", site: "Turn Off Brain" },
    zh: { name: "挤牙膏画画", tag: "挤出有体积感的条纹牙膏，还能挤到牙刷上", site: "关脑小游戏" },
    ja: { name: "歯磨き粉お絵かき", tag: "しま模様の立体的な歯みがきを絞り出して、歯ブラシにも", site: "脳オフゲーム" } };
GAMES['pin-art'] = { bg: '#d4e3f7', en: { name: "Pin Art", tag: "Press metal pins into a 3D impression", site: "Turn Off Brain" },
    zh: { name: "针板画", tag: "把金属针按出立体手印", site: "关脑小游戏" },
    ja: { name: "ピンアート", tag: "金属のピンで立体の跡をつける", site: "脳オフゲーム" } };
GAMES['block-snap'] = { bg: '#d4e8f7', en: { name: "Block Snap", tag: "Snap toy bricks together into a tower", site: "Turn Off Brain" },
    zh: { name: "积木拼插", tag: "把玩具积木咔哒扣成高塔", site: "关脑小游戏" },
    ja: { name: "ブロックはめ", tag: "おもちゃのブロックをカチッと積み上げる", site: "脳オフゲーム" } };
GAMES['crank-music-box'] = { bg: '#f7e8d4', en: { name: "Crank Music Box", tag: "Turn the crank and a tinkling tune plays", site: "Turn Off Brain" },
    zh: { name: "摇柄八音盒", tag: "转动曲柄，叮叮咚咚奏出旋律", site: "关脑小游戏" },
    ja: { name: "オルゴール", tag: "ハンドルを回すとやさしいメロディ", site: "脳オフゲーム" } };
GAMES['abacus-beads'] = { bg: '#f7e1d4', en: { name: "Abacus Beads", tag: "Flick glossy beads along the rods and hear them clack", site: "Turn Off Brain" },
    zh: { name: "算盘珠", tag: "在横杆上拨光滑的珠子，听啪嗒声", site: "关脑小游戏" },
    ja: { name: "そろばん珠", tag: "ツヤツヤの珠をはじいてパチパチ", site: "脳オフゲーム" } };
GAMES['zipper'] = { bg: '#d4e3f7', en: { name: "Zipper", tag: "Zip it open and shut and hear the teeth go zzzip", site: "Turn Off Brain" },
    zh: { name: "拉链", tag: "拉开合上，听齿咬合的“刺啦”声", site: "关脑小游戏" },
    ja: { name: "ファスナー", tag: "開け閉めでジーッと気持ちいい音", site: "脳オフゲーム" } };
GAMES['domino-topple'] = { bg: '#d4f7e3', en: { name: "Domino Topple", tag: "Knock one over and watch the whole line fall", site: "Turn Off Brain" },
    zh: { name: "推倒骨牌", tag: "轻轻一推，整串骨牌依次倒下", site: "关脑小游戏" },
    ja: { name: "ドミノ倒し", tag: "ひとつ倒せば全部がパタパタ", site: "脳オフゲーム" } };
GAMES['sweep-leaves'] = { bg: '#f7e4d4', en: { name: "Sweep Leaves", tag: "Sweep rustling leaves into the basket", site: "Turn Off Brain" },
    zh: { name: "扫落叶", tag: "把沙沙作响的落叶扫进藤筐", site: "关脑小游戏" },
    ja: { name: "落ち葉掃き", tag: "カサカサの落ち葉をかごへ掃き込む", site: "脳オフゲーム" } };
GAMES['hammer-nails'] = { bg: '#f7e6d4', en: { name: "Hammer Nails", tag: "Tap to hammer nails flush into the board", site: "Turn Off Brain" },
    zh: { name: "敲钉子", tag: "点一下敲一锤，把钉子敲平", site: "关脑小游戏" },
    ja: { name: "くぎ打ち", tag: "タップして釘を板に打ち込む", site: "脳オフゲーム" } };
GAMES['stamp-thud'] = { bg: '#f7d4d4', en: { name: "Stamp Thud", tag: "Thump a wooden stamp onto paper again and again", site: "Turn Off Brain" },
    zh: { name: "盖章", tag: "一下一下，把木头章盖在纸上", site: "关脑小游戏" },
    ja: { name: "スタンプぽん", tag: "木のスタンプをぽんぽん押す", site: "脳オフゲーム" } };
GAMES['slinky'] = { bg: '#e8d4f7', en: { name: "Slinky", tag: "Swing and toss a rainbow slinky that goes ting-ting", site: "Turn Off Brain" },
    zh: { name: "弹簧圈", tag: "甩动彩虹弹簧圈，叮叮作响", site: "关脑小游戏" },
    ja: { name: "スリンキー", tag: "虹色のスリンキーを振ってチリンチリン", site: "脳オフゲーム" } };
GAMES['wind-chimes'] = { bg: '#dad4f7', en: { name: "Wind Chimes", tag: "Brush through the tubes and let them ring", site: "Turn Off Brain" },
    zh: { name: "风铃", tag: "手指拨过铜管，叮铃叮铃", site: "关脑小游戏" },
    ja: { name: "風鈴", tag: "筒をなでるとチリンチリン", site: "脳オフゲーム" } };
GAMES['newtons-cradle'] = { bg: '#d4ddf7', en: { name: "Newton's Cradle", tag: "Pull a ball back and let the clacks roll along", site: "Turn Off Brain" },
    zh: { name: "牛顿摆", tag: "拉起一颗球，放手后咔咔传下去", site: "关脑小游戏" },
    ja: { name: "ニュートンのゆりかご", tag: "球を引いて離すとカチカチ連鎖", site: "脳オフゲーム" } };
GAMES['spray-graffiti'] = { bg: '#f7ddd4', en: { name: "Spray Graffiti", tag: "Spray colour clouds over a brick wall", site: "Turn Off Brain" },
    zh: { name: "喷漆涂鸦", tag: "在砖墙上喷出一片片彩色的云", site: "关脑小游戏" },
    ja: { name: "スプレーラクガキ", tag: "レンガの壁にカラフルな雲をシュッ", site: "脳オフゲーム" } };
GAMES['ball-pit'] = { bg: '#e5d4f7', en: { name: "Ball Pit", tag: "Dive your finger into a pit of bouncy plastic balls", site: "Turn Off Brain" },
    zh: { name: "球池", tag: "把手指埋进一池弹跳的塑料球", site: "关脑小游戏" },
    ja: { name: "ボールプール", tag: "弾むカラーボールの海に指をダイブ", site: "脳オフゲーム" } };
GAMES['fidget-spinner'] = { bg: '#f7d4d7', en: { name: "Fidget Spinner", tag: "Flick a spinner and listen to it hum", site: "Turn Off Brain" },
    zh: { name: "指尖陀螺", tag: "拨一下，听它嗡嗡转", site: "关脑小游戏" },
    ja: { name: "ハンドスピナー", tag: "はじいてブーンと回そう", site: "脳オフゲーム" } };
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
