(function() {
    'use strict';

    /* === i18n helper (must be at top of IIFE so early setUI can use T) === */
    var __TOB_DICT = {
"脏地砖": {
"en": "Dirty tiles",
"ja": "汚れた床"
},
"按住喷射，把泥点冲掉～": {
"en": "Hold and spray to blast the mud away~",
"ja": "押したまま噴射して、泥を洗い流そう～"
},
"车门": {
"en": "Car door",
"ja": "車のドア"
},
"把车门上的泥点子冲干净～": {
"en": "Wash the mud speckles off the car door~",
"ja": "車のドアの泥をきれいにしよう～"
},
"木篱笆": {
"en": "Wooden fence",
"ja": "木のフェンス"
},
"青苔下面好像刻了什么…": {
"en": "Something seems carved under the moss…",
"ja": "苔の下に何か彫ってあるみたい…"
},
"小窗户": {
"en": "Little window",
"ja": "小さな窓"
},
"玻璃上的灰，一冲就透亮": {
"en": "The dusty glass will shine after a rinse",
"ja": "ガラスの埃は一吹きできれい"
},
"净亮": {
"en": "Sparkling",
"ja": "ピカピカ"
},
"已洗净 ": {
"en": "Washed ",
"ja": "洗浄済み "
},
" 面": {
"en": " surfaces",
"ja": "面"
},
"最快 ": {
"en": "Best ",
"ja": "最速 "
},
"地砖缝里冲出一枚小金币！": {
"en": "A little gold coin washed out of the tile grout!",
"ja": "床の目地から小さな金貨が！"
},
"车门上露出一张害羞的小猫贴纸。": {
"en": "A shy kitten sticker appeared on the car door.",
"ja": "車のドアに恥ずかしがり屋の子猫シールが。"
},
"青苔下刻着一颗小心心：小明 + 小红。": {
"en": "A tiny heart is carved under the moss: Ming + Hong.",
"ja": "苔の下に小さなハート：ミン＋ホン。"
},
"玻璃上映出一道小彩虹，一只蜗牛探出头来。": {
"en": "A little rainbow shines on the glass, and a snail peeks out.",
"ja": "ガラスに小さな虹、カタツムリが顔を出した。"
},
"，冲得锃亮！": {
"en": ", washed until it sparkles!",
"ja": "、ピカピカになった！"
},
"用时 <b>": {
"en": "Time <b>",
"ja": "タイム <b>"
},
"</b><br>累计已洗 <b>": {
"en": "</b><br>Washed <b>",
"ja": "</b><br>洗浄済み <b>"
},
"</b> 面": {
"en": "</b> surfaces",
"ja": "</b>面"
},
"<br>最快纪录 ": {
"en": "<br>Best ",
"ja": "<br>最速記録 "
},
"下一面": {
"en": "Next surface",
"ja": "次の面"
},
"金": {
"en": "Gold",
"ja": "金"
},
"小明 + 小红": {
"en": "Ming + Hong",
"ja": "ミン＋ホン"
},
"薄荷绿": {
"en": "Mint green",
"ja": "ミントグリーン"
},
"藤紫": {
"en": "Wisteria",
"ja": "藤紫"
},
"蜜桃粉": {
"en": "Peach pink",
"ja": "ピーチピンク"
},
"晴空蓝": {
"en": "Sky blue",
"ja": "スカイブルー"
},
"钛金": {
"en": "Titanium",
"ja": "チタンゴールド"
},
" · 稀有": {
"en": " · Rare",
"ja": " · レア"
},
"撕完": {
"en": "Peeled",
"ja": "剥がし終わり"
},
"已撕 ": {
"en": "Peeled ",
"ja": "剥がした数 "
},
"已撕完 ": {
"en": "Peeled ",
"ja": "剥がし済み "
},
" 张": {
"en": " phones",
"ja": "枚"
},
"捏住右上角的小耳朵，慢慢撕开～": {
"en": "Pinch the little tab at the top right and peel slowly~",
"ja": "右上の小さな耳をつまんで、ゆっくり剥がそう～"
},
"虽然中途有点皱，不过还是撕下来了。": {
"en": "A little wrinkled along the way, but it came off.",
"ja": "途中ちょっとシワになったけど、剥がせた。"
},
"撕得又顺又整齐，屏幕亮晶晶。": {
"en": "Smooth and neat — the screen is sparkling.",
"ja": "きれいさっぱり。画面がキラキラ。"
},
"这台钛金机是隐藏款！屏幕闪得像小太阳。": {
"en": "This titanium phone is a hidden model! The screen shines like a little sun.",
"ja": "このチタン機は隠しモデル！画面が小さな太陽みたい。"
},
"的膜撕完啦！": {
"en": " film is all peeled off!",
"ja": "のフィルム、剥がし終わった！"
},
"</b><br>累计已撕 <b>": {
"en": "</b><br>Peeled <b>",
"ja": "</b><br>剥がした数 <b>"
},
"</b> 张": {
"en": "</b> phones",
"ja": "</b>枚"
},
"换下一台": {
"en": "Next phone",
"ja": "次の一台"
},
"从右上角的小耳朵开始撕～": {
"en": "Start from the little tab at the top right~",
"ja": "右上の小さな耳から剥がしてね～"
},
"气泡被赶走啦！": {
"en": "The bubble is gone!",
"ja": "気泡を追い出した！"
},
"嘶——撕得太快，膜起了一点皱～": {
"en": "Rip—too fast, the film wrinkled a little~",
"ja": "チー——急ぎすぎて、少しシワが寄った～"
},
"今天也要": {
"en": "Today I will",
"ja": "今日も"
},
"开心呀": {
"en": "So happy",
"ja": "うれしいな"
},
"喵喵": {
"en": "Meow meow",
"ja": "にゃんにゃん"
},
"膜撕得好整齐！": {
"en": "The film peeled off so neatly!",
"ja": "フィルムがきれいにはがれた！"
},
"橘子大王": {
"en": "King Orange",
"ja": "みかん大王"
},
"血橙": {
"en": "Blood orange",
"ja": "ブラッドオレンジ"
},
"小橘子": {
"en": "Little orange",
"ja": "小さなみかん"
},
"准备": {
"en": "Ready",
"ja": "準備"
},
"剥完": {
"en": "Peeled",
"ja": "むき終わり"
},
"剥皮 ": {
"en": "Peeling ",
"ja": "皮むき "
},
"掰瓣": {
"en": "Split",
"ja": "房分け"
},
"吃掉 ": {
"en": "Eaten ",
"ja": "食べた数 "
},
"种籽": {
"en": "Plant",
"ja": "種まき"
},
"吃完啦": {
"en": "All eaten",
"ja": "食べ終わった"
},
"已吃掉 ": {
"en": "Eaten ",
"ja": "食べた数 "
},
" 个": {
"en": "",
"ja": "個"
},
"种出 ": {
"en": "Sprouted ",
"ja": "芽が "
},
" 棵芽": {
"en": " sprouts",
"ja": "本"
},
"捏住橘皮向外撕～": {
"en": "Pinch the peel and tear it outward~",
"ja": "皮をつまんで外へ引き剥がそう～"
},
"这是一颗戴皇冠的橘子大王！": {
"en": "It's a King Orange wearing a crown!",
"ja": "王冠をかぶったみかん大王だ！"
},
"哦？这是一颗红心血橙。": {
"en": "Oh? This one is a red-hearted blood orange.",
"ja": "おっと？赤い中のブラッドオレンジだ。"
},
"把橘瓣一瓣瓣掰开～": {
"en": "Pull the segments apart one by one~",
"ja": "房を一つずつ分けてね～"
},
"点一下橘瓣，啊呜吃掉～": {
"en": "Tap a segment and — yum — eat it~",
"ja": "房をタップして、もぐもぐ食べよう～"
},
"把籽丢进旁边的小花盆吧": {
"en": "Drop the seeds into the little pot next to it",
"ja": "種は横の小さな鉢に入れてね"
},
"酸酸甜甜，嘴里还留着橘香。": {
"en": "Sweet and tart, with orange still on your tongue.",
"ja": "甘酸っぱくて、口にみかんの香りが残る。"
},
"你吃掉了橘子大王，皇冠归你啦。": {
"en": "You ate the King Orange — the crown is yours.",
"ja": "みかん大王を食べた。王冠はあなたのもの。"
},
"血橙汁液像晚霞一样红。": {
"en": "The blood-orange juice is as red as sunset.",
"ja": "ブラッドオレンジの汁は夕焼けみたいに赤い。"
},
"还吃到一枚幸运金币！": {
"en": "You even found a lucky gold coin!",
"ja": "幸運の金貨まで出てきた！"
},
"那只戴墨镜的小虫说：打扰了。": {
"en": "The little bug in sunglasses said: excuse me.",
"ja": "サングラスの小さな虫が「失礼」と言った。"
},
"花盆里已经冒出小芽。": {
"en": "A little sprout already poked out of the pot.",
"ja": "鉢から小さな芽が出てきた。"
},
"这个橘子吃完啦！": {
"en": "This orange is all eaten!",
"ja": "このみかん、食べ終わった！"
},
"</b><br>累计已吃 <b>": {
"en": "</b><br>Eaten <b>",
"ja": "</b><br>食べた数 <b>"
},
"</b> 个": {
"en": "</b>",
"ja": "</b>個"
},
"再剥一个": {
"en": "Peel another",
"ja": "もう一つむく"
},
"发芽啦！": {
"en": "It sprouted!",
"ja": "芽が出た！"
},
"啊呜": {
"en": "Yum",
"ja": "もぐ"
},
"幸运金币！": {
"en": "Lucky coin!",
"ja": "幸運の金貨！"
},
"打扰了～": {
"en": "Excuse me~",
"ja": "失礼します～"
},
"红烧牛肉": {
"en": "Braised beef",
"ja": "紅焼牛肉"
},
"番茄鸡蛋": {
"en": "Tomato & egg",
"ja": "トマト卵"
},
"金汤肥牛": {
"en": "Golden broth beef",
"ja": "金湯牛"
},
"黄金豪华": {
"en": "Golden deluxe",
"ja": "黄金デラックス"
},
"今天适合躺平": {
"en": "A good day to do nothing",
"ja": "今日はごろごろ日和"
},
"会有好事发生": {
"en": "Something good will happen",
"ja": "いいことがあるよ"
},
"再捏一下更碎": {
"en": "Crush it a little more",
"ja": "もう少し砕こう"
},
"烦恼已被捏碎": {
"en": "Worries: crushed",
"ja": "悩みは砕かれた"
},
"午饭决定了：就是它": {
"en": "Lunch is decided: this one",
"ja": "昼ごはんはこれに決定"
},
"酱包": {
"en": "Sauce pack",
"ja": "ソース包み"
},
"粉包": {
"en": "Powder pack",
"ja": "粉末包み"
},
"菜包": {
"en": "Veg pack",
"ja": "野菜包み"
},
" · 隐藏": {
"en": " · Hidden",
"ja": " · 隠し"
},
"碎裂 ": {
"en": "Crushed ",
"ja": "砕き "
},
"撕开": {
"en": "Tear open",
"ja": "開封"
},
"撒调料": {
"en": "Season",
"ja": "ふりかけ"
},
"冲热水": {
"en": "Hot water",
"ja": "お湯"
},
"吸溜": {
"en": "Slurp",
"ja": "ずるずる"
},
"已捏碎 ": {
"en": "Crushed ",
"ja": "砕いた数 "
},
" 包": {
"en": " packs",
"ja": "袋"
},
"隐藏款黄金豪华面出现了！": {
"en": "The hidden golden deluxe noodles appeared!",
"ja": "隠しの黄金デラックス麺が登場！"
},
"按住包装揉捏，把面饼捏碎～": {
"en": "Hold and knead the pack to crush the brick~",
"ja": "袋を押して揉み、麺を砕こう～"
},
"从上方缺口把包装撕开～": {
"en": "Tear the pack open from the notch at the top~",
"ja": "上の切り込みから袋を破ろう～"
},
"撕开调料包，撒到面饼上～": {
"en": "Tear the seasoning packs and sprinkle them on~",
"ja": "スープの素を破って麺にふりかけよう～"
},
"提起小水壶，冲一点热水吧": {
"en": "Lift the little kettle and pour some hot water",
"ja": "小さなやかんを持ち上げて、お湯を注ごう"
},
"咔嚓一声，烦恼也被捏碎了。": {
"en": "Crack — your worries got crushed too.",
"ja": "カチッ。悩みも一緒に砕かれた。"
},
"黄金豪华面！粉末闪着细碎的光。": {
"en": "Golden deluxe noodles! The powder sparkles.",
"ja": "黄金デラックス麺！粉がきらきら光る。"
},
"调料包里的纸条写着：「": {
"en": "A slip in the pack says: “",
"ja": "スープの素の中の紙切れには「"
},
" 做好啦！": {
"en": " is ready!",
"ja": "、できたよ！"
},
"</b><br>累计已捏碎 <b>": {
"en": "</b><br>Crushed <b>",
"ja": "</b><br>砕いた数 <b>"
},
"</b> 包": {
"en": "</b> packs",
"ja": "</b>袋"
},
"再捏一包": {
"en": "Crush another",
"ja": "もう一袋砕く"
},
"从右上角的缺口开始撕～": {
"en": "Start tearing from the notch at the top right~",
"ja": "右上の切り込みから破ってね～"
},
"纸条：「": {
"en": "The slip says: “",
"ja": "紙切れ：「"
},
"解压面": {
"en": "Stress noodles",
"ja": "癒し麺"
},
"味": {
"en": " flavor",
"ja": "味"
},
"大萝卜": {
"en": "Big radish",
"ja": "大きな大根"
},
"又大又甜的红萝卜！": {
"en": "A big, sweet red radish!",
"ja": "大きくて甘い赤い大根！"
},
"超级长萝卜": {
"en": "Super-long radish",
"ja": "超長い大根"
},
"这根长得也太离谱了吧……": {
"en": "This one is getting ridiculous…",
"ja": "これは長すぎでしょ……"
},
"一串萝卜": {
"en": "A string of radishes",
"ja": "大根の連なり"
},
"一根连着一根，根本拔不完！": {
"en": "One after another — they never end!",
"ja": "一本また一本、抜ききれない！"
},
"小兔子": {
"en": "Little rabbit",
"ja": "小さなウサギ"
},
"萝卜下面竟然藏着一只小兔！": {
"en": "A little rabbit was hiding under the radish!",
"ja": "大根の下にウサギが隠れていた！"
},
"一只长靴": {
"en": "A boot",
"ja": "長靴が一本"
},
"谁把靴子种地里了？": {
"en": "Who planted a boot in the field?",
"ja": "誰が畑にブーツを植えたの？"
},
"小黄鸭": {
"en": "Little yellow duck",
"ja": "黄色いアヒル"
},
"嘎！它也是来拔萝卜的吗？": {
"en": "Quack! Is it here to pull radishes too?",
"ja": "ガー！これも大根を抜きに来たの？"
},
"黄金萝卜": {
"en": "Golden radish",
"ja": "黄金の大根"
},
"金光闪闪，今晚加菜！": {
"en": "It sparkles — extra for dinner tonight!",
"ja": "きらきら光る。今夜のおかず増量！"
},
"拔萝卜帮手": {
"en": "Radish-pulling helpers",
"ja": "大根抜きの味方"
},
"嘿呦嘿呦拔萝卜，大家都来帮忙！": {
"en": "Heave-ho, pull the radish — everyone help!",
"ja": "えいっ、えいっ、みんなで抜こう！"
},
"小外星人": {
"en": "Little alien",
"ja": "小さな宇宙人"
},
"它说这根萝卜在它们星球是飞船。": {
"en": "It says this radish is a spaceship on its planet.",
"ja": "彼らの星では、この大根は宇宙船なんだって。"
},
"迷你恐龙": {
"en": "Mini dinosaur",
"ja": "ミニ恐竜"
},
"原来萝卜地里还能挖到这个！": {
"en": "You can dig this up in a radish field too!",
"ja": "大根畑でこんなものまで掘れるなんて！"
},
"已拔 ": {
"en": "Pulled ",
"ja": "抜いた数 "
},
" 根": {
"en": " radishes",
"ja": "本"
},
"抓住叶子": {
"en": "Grab the leaves",
"ja": "葉をつかむ"
},
"拔出来啦": {
"en": "It's out!",
"ja": "抜けた！"
},
"就快出来了": {
"en": "Almost out",
"ja": "もう少し"
},
"继续用力": {
"en": "Keep pulling",
"ja": "もっと引いて"
},
"累计已拔 ": {
"en": "Pulled ",
"ja": "累計 "
},
"稀有惊喜 ": {
"en": "Rare finds ",
"ja": "レア "
},
" 次": {
"en": " times",
"ja": "回"
},
"抓住叶子，用力往上拔～": {
"en": "Grab the leaves and pull up hard~",
"ja": "葉をつかんで、力を入れて引き上げて～"
},
"稀有！": {
"en": "Rare!",
"ja": "レア！"
},
"稀有惊喜！": {
"en": "A rare surprise!",
"ja": "レアなおまけ！"
},
"拔出来啦！": {
"en": "It's out!",
"ja": "抜けた！"
},
"  已拔 ": {
"en": "  Pulled ",
"ja": "  抜いた数 "
},
" 根，稀有 ": {
"en": " radishes, rare ",
"ja": "本、レア "
},
" 次。": {
"en": " times.",
"ja": "回。"
},
"雪白绵羊": {
"en": "Snow-white sheep",
"ja": "真っ白な羊"
},
"奶油绵羊": {
"en": "Cream sheep",
"ja": "クリームの羊"
},
"粉棉花羊": {
"en": "Pink cotton sheep",
"ja": "ピンク綿の羊"
},
"咖啡绵羊": {
"en": "Coffee sheep",
"ja": "コーヒー色の羊"
},
"灰灰绵羊": {
"en": "Dusty-gray sheep",
"ja": "灰色の羊"
},
"天空蓝羊": {
"en": "Sky-blue sheep",
"ja": "空色の羊"
},
"薄荷羊": {
"en": "Mint sheep",
"ja": "ミントの羊"
},
"金色绵羊": {
"en": "Golden sheep",
"ja": "金色の羊"
},
"彩虹羊": {
"en": "Rainbow sheep",
"ja": "虹色の羊"
},
"想理发的狼": {
"en": "A wolf who wanted a haircut",
"ja": "散髪したいオオカミ"
},
"云朵羊": {
"en": "Cloud sheep",
"ja": "雲の羊"
},
"第 ": {
"en": "Sheep ",
"ja": " "
},
" 只 · ": {
"en": " · ",
"ja": "匹目 · "
},
"绵羊": {
"en": "sheep",
"ja": "羊"
},
"剪光啦": {
"en": "All sheared",
"ja": "刈り終わった"
},
"开始剪": {
"en": "Start shearing",
"ja": "刈り始める"
},
"还剩 ": {
"en": "Left ",
"ja": "残り "
},
" 团": {
"en": " piles",
"ja": "房"
},
"累计已剪 ": {
"en": "Sheared ",
"ja": "刈った数 "
},
" 只": {
"en": " sheep",
"ja": "匹"
},
"稀有 ": {
"en": "Rare ",
"ja": "レア "
},
"按住，用电推子在羊毛上滑过～": {
"en": "Hold and glide the clippers over the wool~",
"ja": "押したまま、バリカンを毛の上に滑らせて～"
},
"剪完才发现……是狼？": {
"en": "Only after shearing… it was a wolf?",
"ja": "刈り終わって気づいた……オオカミ？"
},
"剪光啦！": {
"en": "All sheared!",
"ja": "刈り終わった！"
},
"它红着脸说：我、我也只是想理个发……": {
"en": "It blushes: I-I just wanted a haircut…",
"ja": "赤くなって言う：ぼ、僕もただ散髪したかっただけ……"
},
"小羊变得光秃秃的，害羞地咩了一声。已剪 ": {
"en": "The sheep is bare and gives a shy baa. Sheared ",
"ja": "羊はつるつるになって、恥ずかしそうにメー。刈った数 "
},
" 只。": {
"en": " sheep.",
"ja": "匹。"
},
"是一只想理发的狼": {
"en": "It's a wolf who wanted a haircut",
"ja": "散髪したかったオオカミだ"
},
"剪光啦，它好害羞": {
"en": "All sheared — it's so shy",
"ja": "刈り終わった。恥ずかしそう"
},
"橘猫": {
"en": "Orange tabby",
"ja": "茶トラ"
},
"虎斑": {
"en": "Tabby",
"ja": "キジトラ"
},
"灰猫": {
"en": "Gray cat",
"ja": "グレー猫"
},
"黑猫": {
"en": "Black cat",
"ja": "黒猫"
},
"三花": {
"en": "Calico",
"ja": "三毛"
},
"白猫": {
"en": "White cat",
"ja": "白猫"
},
"睡着了": {
"en": "Asleep",
"ja": "ねんね中"
},
"撒欢中": {
"en": "Zoomies",
"ja": "はしゃぎ中"
},
"翻肚皮": {
"en": "Belly up",
"ja": "お腹出し"
},
"炸毛了": {
"en": "Puffed up",
"ja": "逆立った"
},
"呼噜噜": {
"en": "Purrrr",
"ja": "ゴロゴロ"
},
"很舒服": {
"en": "So comfy",
"ja": "気持ちいい"
},
"想被撸": {
"en": "Wants pets",
"ja": "なでてほしい"
},
"逆毛了": {
"en": "Wrong way",
"ja": "逆なで"
},
"呼噜 ": {
"en": "Purrs ",
"ja": "ゴロゴロ "
},
"顺着撸": {
"en": "With the fur",
"ja": "毛並み通り"
},
"累计撸了 ": {
"en": "Petted ",
"ja": "なでた回数 "
},
" 下": {
"en": " times",
"ja": "回"
},
"积了 ": {
"en": "Collected ",
"ja": "たまった毛玉 "
},
" 个毛球": {
"en": " fluff balls",
"ja": "個"
},
"顺着猫背从脑袋撸到尾巴～": {
"en": "Stroke from the head down the back to the tail~",
"ja": "頭から背中、しっぽまでなでてね～"
},
"毛球又变大了": {
"en": "The fluff ball got bigger",
"ja": "毛玉がまた大きくなった"
},
"它把肚皮翻过来了！": {
"en": "It rolled over and showed its belly!",
"ja": "お腹を出してひっくり返った！"
},
"它被撸睡着了……": {
"en": "It fell asleep while being petted…",
"ja": "なでなでで眠ってしまった……"
},
"肚皮禁区！它翻回去了": {
"en": "Belly is off-limits! It rolled back over",
"ja": "お腹は禁区！元に戻った"
},
"它突然开始撒欢！": {
"en": "Sudden zoomies!",
"ja": "突然はしゃぎ出した！"
},
"它醒了，还想继续被撸": {
"en": "It's awake, and still wants pets",
"ja": "起きた。まだなでてほしい"
},
"吹破 ": {
"en": "Popped ",
"ja": "割った数 "
},
"长按吹气": {
"en": "Hold to blow",
"ja": "長押しで吹く"
},
"糊一脸！": {
"en": "Stuck to your face!",
"ja": "顔にベタッ！"
},
"飞起来了": {
"en": "Flying!",
"ja": "浮いた！"
},
"泡泡 ": {
"en": "Bubble ",
"ja": "風船 "
},
"累计吹破 ": {
"en": "Popped ",
"ja": "割った数 "
},
"最大 ": {
"en": "Biggest ",
"ja": "最大 "
},
"按住不放，把泡泡吹得大大的～": {
"en": "Hold to blow the bubble really big~",
"ja": "押したまま、風船を大きく膨らませて～"
},
"从天边掉下来啦！": {
"en": "It fell out of the sky!",
"ja": "空の彼方から落ちてきた！"
},
"爱心泡泡破了，糊一脸": {
"en": "The heart bubble popped all over your face",
"ja": "ハートの風船が割れて、顔にベタッ"
},
"啵！糊了一脸糖": {
"en": "Pop! Gum all over your face",
"ja": "ポン！顔がガムだらけ"
},
"爱心泡泡糊一脸！": {
"en": "Heart bubble all over your face!",
"ja": "ハートの風船が顔にベタッ！"
},
"从云层掉下来啦！": {
"en": "It fell out of the clouds!",
"ja": "雲の上から落ちてきた！"
},
"这次吹到 ": {
"en": "This one reached ",
"ja": "今回は "
},
"，累计吹破 ": {
"en": ", popped ",
"ja": "、割った数 "
},
" 个，最大 ": {
"en": ", biggest ",
"ja": "個、最大 "
},
"再吹一个更大的！": {
"en": "Blow an even bigger one!",
"ja": "もっと大きなのを吹こう！"
},
"草莓果冻": {
"en": "Strawberry jelly",
"ja": "いちごゼリー"
},
"芒果布丁": {
"en": "Mango pudding",
"ja": "マンゴープリン"
},
"抹茶布丁": {
"en": "Matcha pudding",
"ja": "抹茶プリン"
},
"葡萄果冻": {
"en": "Grape jelly",
"ja": "ぶどうゼリー"
},
"巧克力布丁": {
"en": "Chocolate pudding",
"ja": "チョコプリン"
},
"汽水果冻": {
"en": "Soda jelly",
"ja": "ソーダゼリー"
},
"分裂了": {
"en": "It split!",
"ja": "分裂した"
},
"生气了": {
"en": "Mad",
"ja": "怒った"
},
"有点烦": {
"en": "Annoyed",
"ja": "ちょっとイライラ"
},
"好Q弹": {
"en": "So bouncy",
"ja": "超プルプル"
},
"开心": {
"en": "Happy",
"ja": "うれしい"
},
"戳了 ": {
"en": "Pokes ",
"ja": "つついた回数 "
},
"软软的": {
"en": "Soft",
"ja": "やわらか"
},
"累计戳了 ": {
"en": "Poked ",
"ja": "つついた回数 "
},
"分裂 ": {
"en": "Splits ",
"ja": "分裂 "
},
"戳一戳，或者按住拖一拖～": {
"en": "Give it a poke, or hold and drag~",
"ja": "つつくか、押したまま引っ張ってみて～"
},
"樱桃飞出去了": {
"en": "The cherry flew off",
"ja": "チェリーが飛んでいった"
},
"它气到分裂了！": {
"en": "It got so mad it split!",
"ja": "怒りすぎて分裂した！"
},
"果冻分裂啦！": {
"en": "The jelly split!",
"ja": "ゼリーが分裂した！"
},
"气到一分为二。累计戳了 ": {
"en": "Mad enough to split in two. Poked ",
"ja": "怒って二つに。つついた回数 "
},
" 下，分裂 ": {
"en": " times, split ",
"ja": "回、分裂 "
},
" 次。可以继续戳小果冻，或换个口味。": {
"en": " times. Keep poking the little ones, or switch flavors.",
"ja": "回。小さいゼリーをつついても、味を変えてもいいよ。"
},
"换个口味": {
"en": "Switch flavor",
"ja": "味を変える"
},
"它有点生气了……": {
"en": "It's getting a little mad…",
"ja": "ちょっと怒ってきた……"
},
"樱桃回去啦": {
"en": "The cherry went back",
"ja": "チェリーが戻った"
},
"它们开始叫了……": {
"en": "They're starting to buzz…",
"ja": "鳴き始めた……"
},
"累计拍到 ": {
"en": "Swatted ",
"ja": "たたいた数 "
},
" 只 · 最好一次 ": {
"en": " · best run ",
"ja": "匹 · 最多 "
},
"那是蝴蝶啦！": {
"en": "That's a butterfly!",
"ja": "それは蝶々だよ！"
},
"那是蝴蝶啦！它只是路过…": {
"en": "That's a butterfly! It was only passing by…",
"ja": "それは蝶々！通りすがっただけ…"
},
"BOSS 倒下！": {
"en": "BOSS down!",
"ja": "ボス撃破！"
},
"墨镜飞出去了！Boss 蚊落败": {
"en": "The sunglasses flew off! Boss mosquito down",
"ja": "サングラスが飛んだ！ボス蚊、撃破"
},
"金光闪闪！": {
"en": "So shiny!",
"ja": "まばゆい光！"
},
"连拍！": {
"en": "Combo!",
"ja": "連打！"
},
"啪": {
"en": "Smack",
"ja": "パチッ"
},
"连击 ×": {
"en": "Combo ×",
"ja": "コンボ ×"
},
"！手感来了": {
"en": "! You've got the rhythm",
"ja": "！調子出てきた"
},
"戴墨镜的 Boss 蚊来了！多拍几下": {
"en": "A boss mosquito in sunglasses! It takes a few hits",
"ja": "サングラスのボス蚊だ！何度か叩いて"
},
"一条冻得直打颤的鱼": {
"en": "A fish frozen stiff and shivering",
"ja": "凍えて震える魚"
},
"一只被冻住的猫，它很无语": {
"en": "A frozen cat, deeply unimpressed",
"ja": "凍らされた猫。かなり無言"
},
"一只神秘小盒子": {
"en": "A mysterious little box",
"ja": "謎の小さな箱"
},
"一只迷你企鹅": {
"en": "A mini penguin",
"ja": "ミニペンギン"
},
"一罐冰镇汽水": {
"en": "A can of ice-cold soda",
"ja": "冷えたソーダ缶"
},
"一只橡胶鸭": {
"en": "A rubber duck",
"ja": "ゴムのアヒル"
},
"一封冻在冰里的信": {
"en": "A letter frozen in the ice",
"ja": "氷に凍った手紙"
},
"整面冰都碎了！看看湖里有什么…": {
"en": "The whole sheet broke! See what's in the lake…",
"ja": "氷が全部割れた！湖の中を見てみよう…"
},
"湖面又结冰了，继续敲吧": {
"en": "The lake froze over again — keep smashing",
"ja": "湖がまた凍った。どんどん叩こう"
},
"对着冰面砸下去": {
"en": "Smash down on the ice",
"ja": "氷にハンマーを振り下ろそう"
},
"累计敲碎 ": {
"en": "Smashed ",
"ja": "割った数 "
},
" 块 · 发现 ": {
"en": " shards · found ",
"ja": "個 · 発見 "
},
" 件彩蛋": {
"en": " surprises",
"ja": "個のおまけ"
},
" 面湖": {
"en": " lakes",
"ja": "面の湖"
},
"磕一下": {
"en": "Crack it",
"ja": "割る"
},
"把鸡蛋往锅边一磕": {
"en": "Crack the egg on the side of the pan",
"ja": "フライパンの縁で卵を割ろう"
},
"累计煎好 ": {
"en": "Fried ",
"ja": "焼いた数 "
},
" 个 · 双黄 ": {
"en": " · double yolks ",
"ja": "個 · 双黄 "
},
" · 小鸡 ": {
"en": " · chicks ",
"ja": " · ヒヨコ "
},
"煎着呢…": {
"en": "Frying…",
"ja": "焼いている…"
},
"等等，这枚蛋里有动静？": {
"en": "Wait — something's moving in this egg?",
"ja": "待って、この卵の中で何か動いてる？"
},
"再煎一会儿再翻": {
"en": "Fry a little longer before flipping",
"ja": "もう少し焼いてから裏返して"
},
"翻面中": {
"en": "Flipping",
"ja": "裏返し中"
},
"双黄！今日手气不错": {
"en": "Double yolk! Lucky today",
"ja": "双黄！今日はツイてる"
},
"煎好了，再来一枚？": {
"en": "Done — fry another?",
"ja": "焼けた。もう一枚いく？"
},
"蹦出一只小鸡！快把它请出锅…": {
"en": "A chick popped out! Get it out of the pan…",
"ja": "ヒヨコが飛び出した！早く鍋から出して…"
},
"翻面": {
"en": "Flip",
"ja": "裏返す"
},
"盛出来": {
"en": "Plate it",
"ja": "皿に盛る"
},
"再煎一会儿": {
"en": "Fry a bit more",
"ja": "もう少し焼く"
},
"小镇": {
"en": "Town",
"ja": "小さな町"
},
"太空": {
"en": "Space",
"ja": "宇宙"
},
"海底": {
"en": "Ocean floor",
"ja": "海底"
},
"糖果": {
"en": "Candy",
"ja": "キャンディ"
},
"摇一摇": {
"en": "Shake",
"ja": "シェイク"
},
"传感器不可用，拖动水晶球也能摇": {
"en": "No sensor available — drag the globe to shake it",
"ja": "センサーが使えません。グローブをドラッグしても振れます"
},
"摇一摇已开启，轻轻晃手机吧": {
"en": "Shake is on — gently tilt your phone",
"ja": "シェイクオン。スマホをやさしく振ってね"
},
"没有拿到权限，拖动水晶球也能摇": {
"en": "Permission denied — drag the globe to shake it",
"ja": "許可がもらえませんでした。ドラッグでも振れます"
},
"无法开启传感器，拖动水晶球也能摇": {
"en": "Can't start the sensor — drag the globe to shake it",
"ja": "センサーを起動できません。ドラッグでも振れます"
},
"摇一摇已开启": {
"en": "Shake is on",
"ja": "シェイクオン"
},
"这台设备没有运动传感器，拖动水晶球就能摇": {
"en": "This device has no motion sensor — drag the globe to shake it",
"ja": "この端末にモーションセンサーはありません。ドラッグで振れます"
},
"拖动水晶球就能摇": {
"en": "Drag the globe to shake it",
"ja": "グローブをドラッグして振ろう"
},
"摇太猛啦，小人头晕晕…": {
"en": "Too hard! The little people are dizzy…",
"ja": "振りすぎ！中の人がくらくら…"
},
"看，小镇里多了一只猫": {
"en": "Look — a cat appeared in the town",
"ja": "見て、町に猫が一匹増えた"
},
"场景：": {
"en": "Scene: ",
"ja": "景色："
},
"拖动水晶球，或点「开启摇一摇」": {
"en": "Drag the globe, or tap Turn on shake",
"ja": "グローブをドラッグするか、「シェイクをオン」をタップ"
},
"拖动水晶球来摇一摇": {
"en": "Drag the globe to give it a shake",
"ja": "グローブをドラッグして振ろう"
},
"累计摇了 ": {
"en": "Shaken ",
"ja": "振った回数 "
},
" 次 · 晕倒 ": {
"en": " times · dizzy ",
"ja": "回 · くらくら "
},
"按了也没用": {
"en": "Pressing won't help",
"ja": "押しても無駄だよ"
},
"你按得我好疼": {
"en": "That hurts, you know",
"ja": "押されるの、痛いんだけど"
},
"再按我真的要报警了": {
"en": "One more and I'm calling security",
"ja": "もう押したら通報するよ"
},
"电梯在开会，请稍等": {
"en": "The elevator is in a meeting. Please wait",
"ja": "エレベーターは会議中。少々お待ちを"
},
"楼层正在思考人生": {
"en": "The floors are thinking about life",
"ja": "階数が人生について考え中"
},
"你是手闲得慌吗": {
"en": "Are your fingers just bored?",
"ja": "手が暇すぎない？"
},
"叮——骗你的": {
"en": "Ding—just kidding",
"ja": "ピンポーン——嘘だよ"
},
"我只是个按钮啊": {
"en": "I'm just a button",
"ja": "僕はただのボタンだよ"
},
"上面那位已经按过了": {
"en": "Someone already pressed it upstairs",
"ja": "上の人がもう押したよ"
},
"系统已拒绝你的热情": {
"en": "The system has declined your enthusiasm",
"ja": "システムがあなたの熱意を拒否しました"
},
"再按就要收加班费了": {
"en": "Keep pressing and I'll bill overtime",
"ja": "まだ押すなら残業代もらうよ"
},
"我快被按秃了": {
"en": "I'm going bald from all this pressing",
"ja": "押しすぎて禿げそう"
},
"门不是这样开的……也许是": {
"en": "That's not how doors open… or is it",
"ja": "ドアはそうやって開くんじゃない……かも"
},
"你按一下，我记一下仇": {
"en": "You press, I hold a grudge",
"ja": "一回押すたびに、恨みを覚えるよ"
},
"请按规范文明乘梯": {
"en": "Please ride the elevator civilly",
"ja": "マナーを守ってご利用ください"
},
"检测到过于旺盛的求生欲": {
"en": "Excessive will to live detected",
"ja": "生存意欲が強すぎます"
},
"楼层号已离家出走": {
"en": "The floor numbers have run away from home",
"ja": "階数表示が家出してしまった"
},
"别按了，我在充电": {
"en": "Stop pressing, I'm charging",
"ja": "押さないで、充電中"
},
"这不是红绿灯": {
"en": "This is not a traffic light",
"ja": "信号機じゃないよ"
},
"按得这么勤，是想当电梯吗": {
"en": "You press so much — do you want to be an elevator?",
"ja": "そんなに押すって、エレベーターになりたいの？"
},
"顶": {
"en": "Top",
"ja": "最上階"
},
"地下室的地下室": {
"en": "The basement under the basement",
"ja": "地下のさらに地下"
},
"保密": {
"en": "Classified",
"ja": "秘密"
},
"屋顶的屋顶": {
"en": "The roof above the roof",
"ja": "屋上の屋上"
},
"鸭群到站": {
"en": "Duck flock arriving",
"ja": "アヒルの群れ、到着"
},
"海边": {
"en": "Seaside",
"ja": "海辺"
},
"又一部电梯": {
"en": "Another elevator",
"ja": "もう一つのエレベーター"
},
"猫咖": {
"en": "Cat café",
"ja": "猫カフェ"
},
"面馆": {
"en": "Noodle shop",
"ja": "麺屋"
},
"演唱会": {
"en": "Concert",
"ja": "ライブ"
},
"史前": {
"en": "Prehistoric",
"ja": "先史時代"
},
"图书馆": {
"en": "Library",
"ja": "図書館"
},
"空房间里还有按钮": {
"en": "There's another button in the empty room",
"ja": "空き部屋にもボタンがある"
},
"婚礼现场": {
"en": "Wedding",
"ja": "結婚式場"
},
"原来是冰箱？": {
"en": "It was a fridge?",
"ja": "冷蔵庫だった？"
},
"那个按钮在发光，不按一下吗？": {
"en": "That button is glowing. Aren't you going to press it?",
"ja": "あのボタンが光ってる。押さないの？"
},
"累计按了 ": {
"en": "Pressed ",
"ja": "押した回数 "
},
" 下 · 到站 ": {
"en": " times · arrivals ",
"ja": "回 · 到着 "
},
"到站": {
"en": "Arrived",
"ja": "到着"
},
"叮！电梯来了": {
"en": "Ding! The elevator is here",
"ja": "ピンポーン！エレベーターが来た"
},
"门关上了。还可以再按。": {
"en": "The doors closed. You can press again.",
"ja": "ドアが閉まった。また押せるよ。"
},
"还是电梯": {
"en": "Still an elevator",
"ja": "またエレベーター"
},
"欢迎吸猫": {
"en": "Welcome, come pet the cats",
"ja": "猫と触れ合ってね"
},
"你的面好了": {
"en": "Your noodles are ready",
"ja": "お麺ができました"
},
"嘘——": {
"en": "Shh—",
"ja": "しーっ——"
},
"也是按钮": {
"en": "Also a button",
"ja": "これもボタン"
},
"……这是冰箱": {
"en": "…This is a fridge",
"ja": "……これは冷蔵庫"
},
"请按": {
"en": "Press",
"ja": "押す"
},
"累计孵出 ": {
"en": "Hatched ",
"ja": "孵化した数 "
},
" 只 · 金鸭 ": {
"en": " · gold ",
"ja": "匹 · 金のアヒル "
},
" · 宇航员 ": {
"en": " · astronauts ",
"ja": " · 宇宙飛行士 "
},
" · 放水 ": {
"en": " · drained ",
"ja": " · 水を抜いた回数 "
},
"金鸭！": {
"en": "Gold duck!",
"ja": "金のアヒル！"
},
"宇航员！": {
"en": "Astronaut!",
"ja": "宇宙飛行士！"
},
"酷鸭～": {
"en": "Cool duck~",
"ja": "かっこいいアヒル～"
},
"鲨鱼？": {
"en": "A shark?",
"ja": "サメ？"
},
"嘱～": {
"en": "Squeak~",
"ja": "キュッ～"
},
"军团开始集结啦！": {
"en": "The army is gathering!",
"ja": "軍団が集まり始めた！"
},
"鸭妈妈来看孩子们了！": {
"en": "Mama duck came to see the kids!",
"ja": "アヒルのお母さんが子供を見に来た！"
},
"浴缸满了，有鸭子掉到地上啦": {
"en": "The tub is full — some ducks fell on the floor",
"ja": "浴槽がいっぱい。床に落ちたアヒルも"
},
"点鸭子，听它「嘱」一声～": {
"en": "Tap a duck and hear it squeak~",
"ja": "アヒルをタップして「キュッ」を聞こう～"
},
"放水啦，鸭子转着圈流走～": {
"en": "Draining — the ducks swirl away~",
"ja": "水を抜くよ。アヒルがくるくる流れていく～"
},
"水又满了，继续点鸭子吧": {
"en": "The tub is full again — keep tapping ducks",
"ja": "また水が満タン。タップを続けて"
},
"孩子们！": {
"en": "The kids!",
"ja": "子供たち！"
},
"关火": {
"en": "Turn off",
"ja": "火を止める"
},
"点火": {
"en": "Light stove",
"ja": "点火"
},
"盖上盖子": {
"en": "Close the lid",
"ja": "蓋を閉める"
},
"打开盖子": {
"en": "Open the lid",
"ja": "蓋を開ける"
},
"累计爆开 ": {
"en": "Popped ",
"ja": "弾けた数 "
},
" 颗 · 吃掉 ": {
"en": " · eaten ",
"ja": "個 · 食べた数 "
},
" · 稀有 ": {
"en": " · rare ",
"ja": " · レア "
},
"点火加热，等它们啪啪爆开～": {
"en": "Light the stove and wait for the pops~",
"ja": "火をつけて、パチパチを待とう～"
},
"巨型！": {
"en": "Giant!",
"ja": "特大！"
},
"彩虹玉米": {
"en": "Rainbow corn",
"ja": "虹色コーン"
},
"焦糖～": {
"en": "Caramel~",
"ja": "キャラメル～"
},
"电影票？": {
"en": "A movie ticket?",
"ja": "映画のチケット？"
},
"啪！": {
"en": "Pop!",
"ja": "パチッ！"
},
"满屏爆米花！点它们就能吃掉": {
"en": "Popcorn everywhere! Tap to eat it",
"ja": "画面いっぱいのポップコーン！タップして食べよう"
},
"今晚有电影": {
"en": "There's a movie tonight",
"ja": "今夜は映画"
},
"咔滋": {
"en": "Crunch",
"ja": "カチッ"
},
"先撒一把玉米进锅里～": {
"en": "Pour a handful of kernels into the pot first~",
"ja": "まずコーンをひと掴み、鍋に入れて～"
},
"听，要开始爆了…": {
"en": "Listen — they're about to pop…",
"ja": "聞いて、弾け始めそう…"
},
"先撒点玉米吧": {
"en": "Pour in some kernels first",
"ja": "先にコーンを入れてね"
},
"火关了，锅慢慢凉下来": {
"en": "The flame is off. The pot is cooling",
"ja": "火を止めた。鍋がゆっくり冷めていく"
},
"盖子打开了": {
"en": "The lid is open",
"ja": "蓋が開いた"
},
"盖上啦，小心被崩起来": {
"en": "Lid on — watch for flying popcorn",
"ja": "蓋をしたよ。飛び出すかも、気をつけて"
},
"玉米": {
"en": "Corn",
"ja": "コーン"
},
"已剥 ": {
"en": "Peeled ",
"ja": "むいた数 "
},
" 颗 · 完美 ": {
"en": " · perfect ",
"ja": "個 · 完璧 "
},
" · 皮蛋 ": {
"en": " · tea eggs ",
"ja": " · ピータン "
},
" · 彩蛋 ": {
"en": " · colored ",
"ja": " · 色つき "
},
" · 金蛋 ": {
"en": " · gold ",
"ja": " · 金の卵 "
},
"围着鸡蛋敲一圈，磕出裂纹～": {
"en": "Tap around the egg to crack a ring of lines~",
"ja": "卵の周りを叩いて、一周ひびを入れよう～"
},
"继续围着敲，连成一圈": {
"en": "Keep tapping around until the cracks connect",
"ja": "周りを叩き続けて、ひびを一周つなげて"
},
"还差一半裂纹～": {
"en": "Halfway around on the cracks~",
"ja": "ひび、まだ半分～"
},
"按住蛋壳往外拖，整片剥下来": {
"en": "Hold the shell and drag it off in a sheet",
"ja": "殻を持って外へドラッグして、大きな破片ではがそう"
},
"真解压！继续剥完它": {
"en": "So satisfying! Keep peeling",
"ja": "すごく気持ちいい！このままむき切ろう"
},
"光滑蛋白！": {
"en": "Smooth white!",
"ja": "つるつるの白身！"
},
"皮蛋！": {
"en": "Tea egg!",
"ja": "ピータン！"
},
"彩绘蛋！": {
"en": "Painted egg!",
"ja": "絵付け卵！"
},
"金蛋！！": {
"en": "Gold egg!!",
"ja": "金の卵！！"
},
"咦，有动静…": {
"en": "Huh, something's moving…",
"ja": "あれ、何か動いてる…"
},
"剥好啦": {
"en": "All peeled",
"ja": "むき終わった"
},
"完美剥壳！": {
"en": "A perfect peel!",
"ja": "完璧な殻むき！"
},
"  点一下蛋可以掰开": {
"en": "  Tap the egg to split it open",
"ja": "  卵をタップすると割れるよ"
},
"双黄！今天运气不错": {
"en": "Double yolk! Lucky today",
"ja": "双黄！今日はツイてる"
},
"金黄的蛋黄～": {
"en": "A golden yolk~",
"ja": "金色の黄身～"
},
"唧唧，一只玩具小鸡": {
"en": "Peep peep — a toy chick",
"ja": "ピヨピヨ、おもちゃのヒヨコ"
},
"蛋壳": {
"en": "Shell",
"ja": "殻"
},
"关掉吹风机": {
"en": "Turn off dryer",
"ja": "ドライヤーを止める"
},
"吹风机": {
"en": "Hair dryer",
"ja": "ドライヤー"
},
"搓出泡泡 ": {
"en": "Bubbles ",
"ja": "泡 "
},
" · 吹干 ": {
"en": " · dried ",
"ja": " · 乾かした回数 "
},
" 次 · 洗过 ": {
"en": " times · baths ",
"ja": "回 · 洗った回数 "
},
" 回": {
"en": " times",
"ja": "回"
},
"在小狗身上来回搓，搓出泡泡～": {
"en": "Rub the dog back and forth to work up bubbles~",
"ja": "子犬の体を往復してこすって、泡を立てよう～"
},
"再洗一次！": {
"en": "Wash again!",
"ja": "もう一回洗う！"
},
"嘿咻——泡泡飞出去啦！": {
"en": "Whoosh — bubbles flying everywhere!",
"ja": "えい——泡が飛んでいった！"
},
"再多搓一会儿再吹哦": {
"en": "Rub a little more before you blow-dry",
"ja": "もう少しこすってから乾かしてね"
},
"对着小狗来回吹，毛会越来越蓬": {
"en": "Sweep the dryer back and forth — the fur gets fluffier",
"ja": "往復して吹くと、毛がどんどんふわふわに"
},
"变成一团蓬松的毛球啦！": {
"en": "It's a fluffy puffball now!",
"ja": "ふわふわの毛玉になった！"
},
"洗好啦，可以甩水或用吹风机": {
"en": "All washed — shake off or use the dryer",
"ja": "洗い終わり。水を振るか、ドライヤーを使ってね"
},
"阿嚏！": {
"en": "Achoo!",
"ja": "ハクション！"
},
"喵？": {
"en": "Meow?",
"ja": "にゃ？"
},
"薄荷": {
"en": "Mint",
"ja": "ミント"
},
"草莓": {
"en": "Strawberry",
"ja": "いちご"
},
"蓝莓": {
"en": "Blueberry",
"ja": "ブルーベリー"
},
"竹炭": {
"en": "Charcoal",
"ja": "竹炭"
},
"用完 ": {
"en": "Used ",
"ja": "使い切った数 "
},
" 管 · 画了 ": {
"en": " tubes · strokes ",
"ja": "本 · 描いた線 "
},
" 笔 · 稀有味道 ": {
"en": " · rare flavors ",
"ja": "本 · レアの味 "
},
"按住牙膏管，挤出鼓鼓的条纹牙膏～": {
"en": "Hold the tube and squeeze out a puffy striped ribbon~",
"ja": "チューブを押して、しま模様の立体的な歯みがきを絞り出して～"
},
"这管是彩虹味道！": {
"en": "This tube is rainbow flavor!",
"ja": "このチューブは虹色の味！"
},
"闪光牙膏！": {
"en": "Sparkle toothpaste!",
"ja": "きらめく歯みがき！"
},
"换了一管新的": {
"en": "A fresh tube",
"ja": "新しいチューブに変えた"
},
"清凉薄荷～": {
"en": "Cool mint~",
"ja": "スーッとミント～"
},
"洗手台擦干净了": {
"en": "The sink is wiped clean",
"ja": "洗面台をきれいに拭いた"
},
"挤干净啦，管子卷起来了。可以换一管新的": {
"en": "Squeezed dry and rolled up. Grab a new tube",
"ja": "絞り切って巻き込んだ。新しいチューブに変えられるよ"
},
"牙膏笑了！": {
"en": "The toothpaste smiled!",
"ja": "歯みがきが笑った！"
},
"管子空了，换一管新的吧": {
"en": "The tube is empty — grab a new one",
"ja": "チューブが空。新しいのに変えよう"
},
"彩虹": {
"en": "Rainbow",
"ja": "虹色"
},
"闪光": {
"en": "Sparkle",
"ja": "きらめき"
},
"牙膏": {
"en": "Toothpaste",
"ja": "歯みがき"
},
"累计": {
"en": "Total",
"ja": "累計"
},
"用时": {
"en": "Time",
"ja": "タイム"
},
"音效": {
"en": "Sound",
"ja": "音"
},
"震动": {
"en": "Vibration",
"ja": "振動"
},
"再来一次": {
"en": "Play again",
"ja": "もう一回"
},
"完成啦！": {
"en": "All done!",
"ja": "できた！"
},
"高压水枪": {
"en": "Pressure washer",
"ja": "高圧洗浄機"
},
"高压水枪洗地": {
"en": "Pressure Wash",
"ja": "高圧洗浄"
},
"撕手机膜": {
"en": "Peel the Screen Film",
"ja": "保護フィルム剥がし"
},
"剥橘子": {
"en": "Peel an Orange",
"ja": "みかんの皮むき"
},
"捏碎方便面": {
"en": "Crush Instant Noodles",
"ja": "カップ麺を砕く"
},
"拔萝卜": {
"en": "Pull the Radish",
"ja": "大根抜き"
},
"给羊剪毛": {
"en": "Shear the Sheep",
"ja": "羊の毛刈り"
},
"撸猫": {
"en": "Pet the Cat",
"ja": "猫をなでる"
},
"吹泡泡糖": {
"en": "Bubble Gum",
"ja": "ガムの風船"
},
"戳果冻": {
"en": "Poke the Jelly",
"ja": "ゼリーをつつく"
},
"拍蚊子": {
"en": "Swat Mosquitoes",
"ja": "蚊たたき"
},
"敲冰面": {
"en": "Smash the Ice",
"ja": "氷割り"
},
"打蛋煎蛋": {
"en": "Fry an Egg",
"ja": "卵を割って焼く"
},
"摇雪花球": {
"en": "Snow Globe",
"ja": "スノーグローブ"
},
"疯狂按电梯": {
"en": "Mash the Elevator",
"ja": "エレベーター連打"
},
"橡皮鸭军团": {
"en": "Rubber Duck Army",
"ja": "ラバーダック軍団"
},
"爆米花锅": {
"en": "Popcorn Pot",
"ja": "ポップコーン鍋"
},
"剥鸡蛋壳": {
"en": "Peel a Boiled Egg",
"ja": "ゆで卵の殻むき"
},
"给狗搓泡泡澡": {
"en": "Dog Bubble Bath",
"ja": "犬の泡風呂"
},
"挤牙膏画画": {
"en": "Toothpaste Art",
"ja": "歯磨き粉お絵かき"
},
"已拔 0 根": {
"en": "Pulled 0",
"ja": "抜いた数 0本"
},
"已剪": {
"en": "Sheared",
"ja": "刈った数"
},
"只": {
"en": "sheep",
"ja": "匹"
},
"准备好了": {
"en": "Ready",
"ja": "準備OK"
},
"吹破 0 个": {
"en": "Popped 0",
"ja": "割った数 0"
},
"最大": {
"en": "Biggest",
"ja": "最大"
},
"戳了 0 下": {
"en": "Pokes 0",
"ja": "0回つついた"
},
"心情": {
"en": "Mood",
"ja": "きぶん"
},
"拍到": {
"en": "Swatted",
"ja": "たたいた"
},
"连击": {
"en": "Combo",
"ja": "コンボ"
},
"敲碎": {
"en": "Smashed",
"ja": "割った数"
},
"发现": {
"en": "Found",
"ja": "発見"
},
"煎好": {
"en": "Fried",
"ja": "焼けた"
},
"双黄": {
"en": "Double yolk",
"ja": "双黄"
},
"摇了": {
"en": "Shaken",
"ja": "振った回数"
},
"次": {
"en": "times",
"ja": "回"
},
"上一个": {
"en": "Previous",
"ja": "前へ"
},
"开启摇一摇": {
"en": "Turn on shake",
"ja": "シェイクをオン"
},
"下一个": {
"en": "Next",
"ja": "次へ"
},
"按了": {
"en": "Pressed",
"ja": "押した回数"
},
"下": {
"en": "times",
"ja": "回"
},
"浴缸里": {
"en": "In the tub",
"ja": "浴槽の中"
},
"累计孵出": {
"en": "Hatched",
"ja": "孵化した数"
},
"拔掉塞子": {
"en": "Pull the plug",
"ja": "栓を抜く"
},
"重新注水": {
"en": "Refill",
"ja": "水を入れる"
},
"已爆": {
"en": "Popped",
"ja": "弾けた数"
},
"吃掉": {
"en": "Eaten",
"ja": "食べた数"
},
"锅里": {
"en": "In the pot",
"ja": "鍋の中"
},
"撒玉米": {
"en": "Pour corn",
"ja": "コーンを入れる"
},
"已剥": {
"en": "Peeled",
"ja": "むいた数"
},
"颗": {
"en": "eggs",
"ja": "個"
},
"完美": {
"en": "Perfect",
"ja": "完璧"
},
"彩蛋": {
"en": "Surprise",
"ja": "おまけ"
},
"再剥一颗": {
"en": "Peel another",
"ja": "もう一つむく"
},
"泡泡": {
"en": "Bubbles",
"ja": "泡"
},
"搓洗": {
"en": "Scrub",
"ja": "こする"
},
"吹干": {
"en": "Dry",
"ja": "乾かす"
},
"甩水": {
"en": "Shake off",
"ja": "水を振る"
},
"再洗一次": {
"en": "Wash again",
"ja": "もう一回洗う"
},
"已挤": {
"en": "Squeezed",
"ja": "絞った量"
},
"用完": {
"en": "Used up",
"ja": "使い切り"
},
"管": {
"en": "tubes",
"ja": "本"
},
"作品": {
"en": "Art",
"ja": "作品"
},
"笔": {
"en": "strokes",
"ja": "本"
},
"擦干净": {
"en": "Wipe clean",
"ja": "きれいに拭く"
},
"新管子": {
"en": "New tube",
"ja": "新しいチューブ"
},
"再吹一个": {
"en": "Blow another",
"ja": "もう一つ吹く"
},
"再戳一次": {
"en": "Poke again",
"ja": "もう一回つつく"
},
"再拔一根": {
"en": "Pull another",
"ja": "もう一本抜く"
},
"下一只羊": {
"en": "Next sheep",
"ja": "次の羊"
},
"再撸一会儿": {
"en": "Keep petting",
"ja": "もう少しなでる"
},
"分裂啦！": {
"en": "It split!",
"ja": "分裂した！"
},
"开始冲洗": {
"en": "Start washing",
"ja": "洗い始める"
},
"开始撕膜": {
"en": "Start peeling",
"ja": "剥がし始める"
},
"开始剥橘": {
"en": "Start peeling",
"ja": "むき始める"
},
"开始捏碎": {
"en": "Start crushing",
"ja": "砕き始める"
},
"开始拔萝卜": {
"en": "Start pulling",
"ja": "抜き始める"
},
"开始剪毛": {
"en": "Start shearing",
"ja": "刈り始める"
},
"开始撸猫": {
"en": "Start petting",
"ja": "なで始める"
},
"开始吹泡泡": {
"en": "Start blowing",
"ja": "吹き始める"
},
"开始戳果冻": {
"en": "Start poking",
"ja": "つつく"
},
"开始拍": {
"en": "Start swatting",
"ja": "たたき始める"
},
"开始敲": {
"en": "Start smashing",
"ja": "割り始める"
},
"开始煎": {
"en": "Start frying",
"ja": "焼き始める"
},
"开始摇": {
"en": "Start shaking",
"ja": "振り始める"
},
"按一下试试": {
"en": "Give it a press",
"ja": "ちょっと押してみる"
},
"开始玩水": {
"en": "Start playing",
"ja": "遊び始める"
},
"开始爆米花": {
"en": "Start popping",
"ja": "弾け始める"
},
"开始剥蛋": {
"en": "Start peeling",
"ja": "むき始める"
},
"开始搓泡": {
"en": "Start scrubbing",
"ja": "こすり始める"
},
"开始挤牙膏": {
"en": "Start squeezing",
"ja": "絞り始める"
},
"第 1 台": {
"en": "Phone 1",
"ja": "1台目"
},
"第 1 个": {
"en": "No. 1",
"ja": "1個目"
},
"第 1 只羊": {
"en": "Sheep 1",
"ja": "1匹目"
}
};
    function T(zh) {
        var lang = (window.PK_I18N && PK_I18N.lang && PK_I18N.lang()) || "zh";
        if (lang === "zh" || lang === "zh-Hans") return zh;
        var d = __TOB_DICT && __TOB_DICT[zh];
        if (!d) return zh;
        return d[lang] || zh;
    }

    var $ = function(id) {
        return document.getElementById(id);
    };
    var cv = $('c');
    var ctx = cv.getContext('2d');
    var stage = $('stage');
    var KEY = 'stress-bubble-gum-v1';
    var SAVE = {
        pops: 0,
        best: 0,
        snd: 1,
        vib: 1
    };
    var sndOn = true,
        vibOn = true;

    var G = {
        phase: 'menu', // menu | chew | blow | float | pop | splat
        hold: false,
        size: 0, // bubble radius factor 0-1+
        maxSize: 0,
        cheeks: 0,
        lift: 0,
        wobble: 0,
        popT: 0,
        splat: 0,
        shape: 'round', // round | heart
        sky: 0, // 0 ground, 1 space
        blinkT: 1.4,
        lid: 0,
        chewT: 0,
        jaw: 0,
        hintT: 0,
        breath: 0,
        barefootKick: 0,
        bird: 0
    };
    var drops = [];
    var bits = [];
    var layout = {};
    var holdId = null;
    var last = 0;
    var master = null;
    var AC = window.AudioContext || window.webkitAudioContext;
    var actx = null;
    var blowNodes = null;
    var lastVib = 0;
    var noiseBuf = null;

    function clamp(v, a, b) {
        return v < a ? a : (v > b ? b : v);
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function rand(a, b) {
        return a + Math.random() * (b - a);
    }

    function pick(a) {
        return a[(Math.random() * a.length) | 0];
    }

    function nowA() {
        return actx ? actx.currentTime : 0;
    }

    function loadSave() {
        try {
            var t = localStorage.getItem(KEY);
            if (!t) return;
            var d = JSON.parse(t);
            SAVE.pops = +d.pops || 0;
            SAVE.best = +d.best || 0;
            if (d.snd === 0) sndOn = false;
            if (d.vib === 0) vibOn = false;
        } catch (e) {}
    }

    function persist() {
        try {
            localStorage.setItem(KEY, JSON.stringify({
                pops: SAVE.pops,
                best: SAVE.best,
                snd: sndOn ? 1 : 0,
                vib: vibOn ? 1 : 0
            }));
        } catch (e) {}
    }

    function vib(p) {
        if (!vibOn) return;
        var t = Date.now();
        if (t - lastVib < 80) return;
        lastVib = t;
        try {
            if (navigator.vibrate) navigator.vibrate(p);
        } catch (e) {}
    }

    function initAudio() {
        if (!AC) return;
        if (!actx) {
            try {
                actx = new AC();
                if (!master) {
                    master = actx.createGain();
                    master.gain.value = 1;
                    master.connect(actx.destination);
                }

            } catch (e) {
                return;
            }
        }
        if (actx.state === 'suspended') {
            try {
                actx.resume();
            } catch (e) {}
        }
    }

    function envGain(g, t, a, s, hold, rel, peak) {
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + a);
        if (hold > 0) g.gain.setValueAtTime(peak * s, t + a + hold);
        g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
    }

    function getNoise() {
        if (!actx) return null;
        if (noiseBuf) return noiseBuf;
        var n = actx.sampleRate;
        var b = actx.createBuffer(1, n, actx.sampleRate);
        var d = b.getChannelData(0);
        for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        noiseBuf = b;
        return b;
    }

    function startBlow() {
        if (!sndOn || !actx || blowNodes) return;
        var t = nowA();
        var src = actx.createBufferSource();
        src.buffer = getNoise();
        src.loop = true;
        var bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 800;
        bp.Q.value = 0.8;
        var g = actx.createGain();
        g.gain.value = 0.0001;
        src.connect(bp);
        bp.connect(g);
        g.connect(master);
        src.start(t);
        blowNodes = {
            src: src,
            bp: bp,
            g: g
        };
    }

    function setBlowLevel(lv) {
        if (!blowNodes || !actx) return;
        try {
            blowNodes.g.gain.setTargetAtTime(0.0001 + lv * 0.08, nowA(), 0.05);
            blowNodes.bp.frequency.setTargetAtTime(600 + lv * 1400, nowA(), 0.08);
        } catch (e) {}
    }

    function stopBlow() {
        if (!blowNodes) return;
        var n = blowNodes,
            t = nowA();
        try {
            n.g.gain.setTargetAtTime(0.0001, t, 0.04);
            setTimeout(function() {
                try {
                    n.src.stop();
                } catch (e) {}
            }, 120);
        } catch (e) {}
        blowNodes = null;
    }

    function playPop() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var o = actx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(520, t);
        o.frequency.exponentialRampToValueAtTime(70, t + 0.2);
        var g = actx.createGain();
        envGain(g, t, 0.003, 0.4, 0.02, 0.16, 0.32);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.24);
        var src = actx.createBufferSource();
        src.buffer = getNoise();
        var bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1200;
        bp.Q.value = 0.6;
        var ng = actx.createGain();
        envGain(ng, t, 0.002, 0.3, 0.02, 0.14, 0.22);
        src.connect(bp);
        bp.connect(ng);
        ng.connect(master);
        src.start(t);
        src.stop(t + 0.22);
    }

    function playChew() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var o = actx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(180, t);
        o.frequency.exponentialRampToValueAtTime(90, t + 0.08);
        var g = actx.createGain();
        envGain(g, t, 0.005, 0.4, 0.02, 0.06, 0.08);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.12);
    }

    function playCheer() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var notes = [659.25, 783.99, 987.77];
        for (var i = 0; i < notes.length; i++) {
            var o = actx.createOscillator();
            o.type = 'triangle';
            o.frequency.value = notes[i];
            var g = actx.createGain();
            envGain(g, t + i * 0.07, 0.01, 0.5, 0.07, 0.18, 0.12);
            o.connect(g);
            g.connect(master);
            o.start(t + i * 0.07);
            o.stop(t + i * 0.07 + 0.3);
        }
    }

    function hint(t, sec) {
        var el = $('hint');
        el.textContent = t || '';
        if (t) el.classList.add('show');
        else el.classList.remove('show');
        G.hintT = t ? (sec || 2) : 0;
    }

    function updateHud() {
        $('lvl').textContent = T('吹破 ') + SAVE.pops + T(' 个');
        $('rareN').textContent = String(Math.round(SAVE.best));
        var pct = Math.round(clamp(G.size / 1.15, 0, 1) * 100);
        $('fillMilk').style.width = pct + '%';
        var word = T('长按吹气');
        if (G.phase === 'splat' || G.phase === 'pop') word = T('糊一脸！');
        else if (G.lift > 0.5) word = T('飞起来了');
        else if (pct > 0) word = T('泡泡 ') + pct + '%';
        $('fillWord').textContent = word;
        $('btnSnd').textContent = sndOn ? '🔊' : '🔇';
        $('btnSnd').className = 'mini' + (sndOn ? '' : ' off');
        $('btnVib').textContent = vibOn ? '📳' : '📴';
        $('btnVib').className = 'mini' + (vibOn ? '' : ' off');
    }

    function showBest() {
        var parts = [];
        if (SAVE.pops) parts.push(T('累计吹破 ') + SAVE.pops + T(' 个'));
        if (SAVE.best) parts.push(T('最大 ') + Math.round(SAVE.best));
        $('best').textContent = parts.join(' · ');
    }

    function resize() {
        var w = stage.clientWidth || window.innerWidth;
        var h = stage.clientHeight || window.innerHeight;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (cv.width !== Math.floor(w * dpr) || cv.height !== Math.floor(h * dpr)) {
            cv.width = Math.floor(w * dpr);
            cv.height = Math.floor(h * dpr);
            cv.style.width = w + 'px';
            cv.style.height = h + 'px';
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var land = w > h * 1.1;
        var s = land ? Math.min(w / 840, h / 640) : Math.min(w / 390, h / 780);
        s = Math.max(0.6, s);
        var groundY = land ? h * 0.88 : h * 0.84;
        layout = {
            w: w,
            h: h,
            land: land,
            s: s,
            groundY: groundY,
            cx: w * 0.5,
            cy: groundY - 70 * s
        };
    }

    function resetChew() {
        G.phase = 'chew';
        G.hold = false;
        G.size = 0;
        G.maxSize = 0;
        G.cheeks = 0;
        G.lift = 0;
        G.wobble = 0;
        G.popT = 0;
        G.splat = 0;
        G.shape = Math.random() < 0.14 ? 'heart' : 'round';
        G.sky = 0;
        G.bird = Math.random() < 0.2 ? 0.001 : 0;
        G.jaw = 0;
        holdId = null;
        stopBlow();
        $('start').classList.remove('show');
        $('result').classList.remove('show');
        updateHud();
    }

    function startPlay() {
        resetChew();
        hint(T('按住不放，把泡泡吹得大大的～'), 2.5);
        playChew();
    }

    function doPop() {
        if (G.phase !== 'blow' && G.phase !== 'float' && G.phase !== 'chew') return;
        if (G.size < 0.12) {
            G.size = 0;
            G.cheeks = 0;
            G.hold = false;
            stopBlow();
            return;
        }
        G.phase = 'pop';
        G.hold = false;
        holdId = null;
        G.popT = 0;
        G.maxSize = Math.max(G.maxSize, G.size);
        SAVE.pops += 1;
        if (G.size * 100 > SAVE.best) SAVE.best = G.size * 100;
        persist();
        showBest();
        stopBlow();
        playPop();
        if (G.lift > 0.6) playCheer();
        vib([16, 30, 24]);
        var L = layout,
            s = L.s;
        var br = bubbleR();
        var bx = bubblePos().x,
            by = bubblePos().y;
        var i;
        for (i = 0; i < 26; i++) {
            var a = rand(0, Math.PI * 2);
            var sp = rand(80, 380);
            drops.push({
                x: bx + Math.cos(a) * rand(0, br * 0.6),
                y: by + Math.sin(a) * rand(0, br * 0.6),
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp - 80,
                r: rand(4, 12) * s,
                life: rand(0.4, 1.0)
            });
        }
        G.splat = 1;
        G.size = 0;
        hint(G.sky > 0.8 ? T('从天边掉下来啦！') : (G.shape === 'heart' ? T('爱心泡泡破了，糊一脸') : T('啵！糊了一脸糖')), 2);
        updateHud();
    }

    function showSplatResult() {
        G.phase = 'splat';
        $('resT').textContent = G.shape === 'heart' ? T('爱心泡泡糊一脸！') : (G.sky > 0.7 ? T('从云层掉下来啦！') : T('糊一脸！'));
        $('resStars').textContent = '🫧💥😋';
        $('resTxt').textContent = T('这次吹到 ') + Math.round(G.maxSize * 100) + T('，累计吹破 ') + SAVE.pops + T(' 个，最大 ') + Math.round(SAVE.best) + '。';
        $('result').classList.add('show');
    }

    function bubbleR() {
        return (30 + G.size * 150) * layout.s;
    }

    function bubblePos() {
        var L = layout,
            s = L.s;
        var lift = G.lift;
        var bodyY = L.cy - lift * (L.groundY * 0.55);
        var mouthY = bodyY - 38 * s;
        var r = bubbleR();
        return {
            x: L.cx,
            y: mouthY - r * 0.85,
            bodyY: bodyY,
            mouthY: mouthY,
            r: r
        };
    }

    function canvasPos(e) {
        var r = cv.getBoundingClientRect();
        return {
            x: e.clientX - r.left,
            y: e.clientY - r.top,
            id: e.pointerId
        };
    }

    function pointerDown(e) {
        if (e.button != null && e.button !== 0) return;
        initAudio();
        if (G.phase === 'splat' || G.phase === 'pop') return;
        if (G.phase !== 'chew' && G.phase !== 'blow' && G.phase !== 'float') return;
        holdId = e.pointerId;
        G.hold = true;
        if (G.phase === 'chew') G.phase = 'blow';
        startBlow();
        playChew();
        try {
            cv.setPointerCapture(e.pointerId);
        } catch (err) {}
        e.preventDefault();
    }

    function pointerUp(e) {
        if (holdId !== e.pointerId) return;
        holdId = null;
        G.hold = false;
        stopBlow();
        if ((G.phase === 'blow' || G.phase === 'float') && G.size > 0.15) doPop();
    }

    function update(dt) {
        G.breath += dt * 2;
        G.barefootKick += dt * 8;
        G.blinkT -= dt;
        if (G.blinkT < 0) {
            G.lid = 1;
            G.blinkT = 1.6 + Math.random() * 2.2;
        }
        if (G.lid > 0) {
            G.lid -= dt * 8;
            if (G.lid < 0) G.lid = 0;
        }
        if (G.hintT > 0) {
            G.hintT -= dt;
            if (G.hintT <= 0) hint('');
        }
        G.wobble += dt * (2 + G.size * 4);
        if (G.phase === 'blow' || G.phase === 'float') {
            if (G.hold) {
                G.size += dt * (0.28 + G.size * 0.08);
                G.cheeks = clamp(G.cheeks + dt * 3, 0, 1);
                setBlowLevel(clamp(G.size, 0, 1));
                if (G.size > 0.35) vib(6);
            } else {
                G.size = Math.max(0, G.size - dt * 0.08);
                G.cheeks = Math.max(0, G.cheeks - dt * 1.5);
            }
            G.maxSize = Math.max(G.maxSize, G.size);
            var wantLift = clamp((G.size - 0.55) / 0.5, 0, 1);
            G.lift = lerp(G.lift, wantLift, dt * 2.2);
            if (G.lift > 0.15) G.phase = 'float';
            if (G.lift > 0.7) G.sky = lerp(G.sky, clamp((G.lift - 0.7) / 0.3, 0, 1), dt * 1.4);
            if (G.bird > 0 && G.size > 0.5) G.bird = Math.min(1, G.bird + dt * 0.5);
            if (G.size > 1.18) doPop();
            updateHud();
        } else if (G.phase === 'pop') {
            G.popT += dt;
            G.lift = Math.max(0, G.lift - dt * 2.4);
            G.cheeks = Math.max(0, G.cheeks - dt * 3);
            G.splat = 1;
            if (G.popT > 1.15) showSplatResult();
        } else if (G.phase === 'chew') {
            G.chewT += dt;
            G.jaw = Math.abs(Math.sin(G.chewT * 6)) * 0.3;
            G.cheeks = lerp(G.cheeks, 0.15, dt * 3);
        }
        var L = layout,
            i, d;
        for (i = drops.length - 1; i >= 0; i--) {
            d = drops[i];
            d.vy += 800 * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            d.life -= dt;
            if (d.life <= 0) drops.splice(i, 1);
        }
    }

    function ellipse(x, cx, cy, rx, ry) {
        x.beginPath();
        x.ellipse(cx, cy, Math.max(0.2, rx), Math.max(0.2, ry), 0, 0, Math.PI * 2);
    }

    function rr(x, a, b, w, h, r) {
        if (r > w / 2) r = w / 2;
        if (r > h / 2) r = h / 2;
        x.beginPath();
        x.moveTo(a + r, b);
        x.lineTo(a + w - r, b);
        x.quadraticCurveTo(a + w, b, a + w, b + r);
        x.lineTo(a + w, b + h - r);
        x.quadraticCurveTo(a + w, b + h, a + w - r, b + h);
        x.lineTo(a + r, b + h);
        x.quadraticCurveTo(a, b + h, a, b + h - r);
        x.lineTo(a, b + r);
        x.quadraticCurveTo(a, b, a + r, b);
        x.closePath();
    }

    function drawSky() {
        var L = layout,
            x = ctx,
            s = L.s;
        var sky = G.sky;
        var g = x.createLinearGradient(0, 0, 0, L.h);
        if (sky > 0.5) {
            g.addColorStop(0, '#07061a');
            g.addColorStop(0.5, lerpColor('#07061a', '#7ec8f5', 1 - sky));
            g.addColorStop(1, lerpColor('#1a1040', '#f8c0d4', 1 - sky));
        } else {
            g.addColorStop(0, lerpColor('#7ec8f5', '#9bbcff', sky * 2));
            g.addColorStop(0.55, lerpColor('#ffe0f0', '#c8b0ff', sky * 2));
            g.addColorStop(1, '#f8b8d0');
        }
        x.fillStyle = g;
        x.fillRect(0, 0, L.w, L.h);
        if (sky > 0.55) {
            x.fillStyle = '#fff';
            var seed = 11;
            for (var i = 0; i < 40; i++) {
                seed = (seed * 1103515245 + 12345) & 0x7fffffff;
                var sx = (seed % 1000) / 1000 * L.w;
                seed = (seed * 1103515245 + 12345) & 0x7fffffff;
                var sy = (seed % 1000) / 1000 * L.h * 0.7;
                x.globalAlpha = (sky - 0.55) / 0.45 * 0.9;
                x.beginPath();
                x.arc(sx, sy, 1.2 + (seed % 3), 0, Math.PI * 2);
                x.fill();
            }
            x.globalAlpha = 1;
        }
        // clouds
        x.fillStyle = sky > 0.6 ? 'rgba(200,180,255,0.35)' : 'rgba(255,255,255,0.9)';

        function cloud(cx, cy, sc) {
            x.save();
            x.translate(cx, cy);
            x.scale(sc, sc);
            ellipse(x, 0, 0, 32, 16);
            x.fill();
            ellipse(x, 24, 4, 20, 13);
            x.fill();
            ellipse(x, -22, 4, 18, 12);
            x.fill();
            x.restore();
        }
        var t = G.breath * 0.15;
        var cyOff = G.lift * 80 * s;
        cloud((t * 40 + 60) % (L.w + 160) - 80, L.h * 0.16 + cyOff, s);
        cloud((t * 26 + L.w * 0.5) % (L.w + 160) - 80, L.h * 0.24 + cyOff, s * 0.9);
        // ground
        var gy = L.groundY + G.lift * 160 * s;
        if (gy < L.h + 40) {
            x.fillStyle = '#f08ab0';
            x.beginPath();
            x.moveTo(0, gy);
            x.quadraticCurveTo(L.w * 0.3, gy - 18 * s, L.w * 0.6, gy);
            x.quadraticCurveTo(L.w * 0.85, gy + 12 * s, L.w, gy - 8 * s);
            x.lineTo(L.w, L.h + 40);
            x.lineTo(0, L.h + 40);
            x.fill();
            x.fillStyle = '#e0709a';
            x.fillRect(0, gy + 8 * s, L.w, L.h);
        }
    }

    function lerpColor(a, b, t) {
        t = clamp(t, 0, 1);

        function hex(h) {
            return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
        }
        var A = hex(a),
            B = hex(b);
        return 'rgb(' + Math.round(lerp(A[0], B[0], t)) + ',' + Math.round(lerp(A[1], B[1], t)) + ',' + Math.round(lerp(A[2], B[2], t)) + ')';
    }

    function drawBubble() {
        if (G.size < 0.04 || G.phase === 'pop' || G.phase === 'splat') return;
        var x = ctx,
            p = bubblePos(),
            r = p.r;
        var wob = 1 + Math.sin(G.wobble) * 0.04;
        x.save();
        x.translate(p.x, p.y);
        x.scale(wob, 2 - wob);
        if (G.shape === 'heart') {
            x.fillStyle = 'rgba(255,90,150,0.45)';
            x.beginPath();
            var hr = r * 0.9;
            x.moveTo(0, hr * 0.6);
            x.bezierCurveTo(-hr * 1.2, -hr * 0.1, -hr * 0.6, -hr * 1.1, 0, -hr * 0.45);
            x.bezierCurveTo(hr * 0.6, -hr * 1.1, hr * 1.2, -hr * 0.1, 0, hr * 0.6);
            x.fill();
            x.strokeStyle = 'rgba(255,255,255,0.55)';
            x.lineWidth = 3;
            x.stroke();
        } else {
            var grd = x.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
            grd.addColorStop(0, 'rgba(255,200,230,0.55)');
            grd.addColorStop(0.5, 'rgba(255,120,190,0.35)');
            grd.addColorStop(0.85, 'rgba(255,80,170,0.4)');
            grd.addColorStop(1, 'rgba(255,160,210,0.15)');
            x.fillStyle = grd;
            x.beginPath();
            x.arc(0, 0, r, 0, Math.PI * 2);
            x.fill();
            x.strokeStyle = 'rgba(255,255,255,0.55)';
            x.lineWidth = 3;
            x.beginPath();
            x.arc(0, 0, r, 0, Math.PI * 2);
            x.stroke();
        }
        // highlights
        x.fillStyle = 'rgba(255,255,255,0.7)';
        ellipse(x, -r * 0.32, -r * 0.35, r * 0.18, r * 0.12);
        x.fill();
        x.fillStyle = 'rgba(255,255,255,0.35)';
        ellipse(x, r * 0.28, r * 0.2, r * 0.1, r * 0.07);
        x.fill();
        x.restore();
        // bird
        if (G.bird > 0.2) {
            var bs = layout.s,
                bx = p.x + r * 0.75,
                by = p.y - r * 0.25;
            var flap = Math.sin(G.wobble * 4) * 8 * bs;
            x.fillStyle = '#6a5040';
            ellipse(x, bx, by, 11 * bs, 7 * bs);
            x.fill();
            x.beginPath();
            x.arc(bx + 8 * bs, by - 3 * bs, 6 * bs, 0, Math.PI * 2);
            x.fill();
            x.fillStyle = '#2a2018';
            x.beginPath();
            x.arc(bx + 10 * bs, by - 4 * bs, 1.4 * bs, 0, Math.PI * 2);
            x.fill();
            x.fillStyle = '#ffb020';
            x.beginPath();
            x.moveTo(bx + 13 * bs, by - 2 * bs);
            x.lineTo(bx + 20 * bs, by);
            x.lineTo(bx + 13 * bs, by + 2 * bs);
            x.fill();
            x.fillStyle = '#8a6a50';
            x.beginPath();
            x.ellipse(bx - 2 * bs, by + flap * 0.1, 8 * bs, 4 * bs, -0.4 + flap * 0.05, 0, Math.PI * 2);
            x.fill();
        }
    }

    function drawKid() {
        var L = layout,
            x = ctx,
            s = L.s;
        var p = bubblePos();
        var by = p.bodyY;
        var cx = L.cx;
        var cheeks = G.cheeks;
        var lift = G.lift;
        // shadow
        x.fillStyle = 'rgba(80,20,40,0.16)';
        ellipse(x, cx, L.groundY - 4 * s + lift * 160 * s, (40 - lift * 24) * s, (10 - lift * 6) * s);
        x.fill();
        // legs
        var kick = lift > 0.2 ? Math.sin(G.barefootKick) * 10 * s : 0;
        x.fillStyle = '#3a6ad0';
        rr(x, cx - 16 * s, by + 10 * s, 12 * s, 36 * s + kick, 5 * s);
        x.fill();
        rr(x, cx + 4 * s, by + 10 * s, 12 * s, 36 * s - kick, 5 * s);
        x.fill();
        // shoes
        x.fillStyle = '#ff5a8a';
        ellipse(x, cx - 12 * s, by + 48 * s + kick, 10 * s, 6 * s);
        x.fill();
        ellipse(x, cx + 10 * s, by + 48 * s - kick, 10 * s, 6 * s);
        x.fill();
        // body
        x.fillStyle = '#6ec8ff';
        rr(x, cx - 22 * s, by - 18 * s, 44 * s, 36 * s, 14 * s);
        x.fill();
        // arms
        x.strokeStyle = '#ffd2b0';
        x.lineWidth = 8 * s;
        x.lineCap = 'round';
        var armU = cheeks * 12 * s;
        x.beginPath();
        x.moveTo(cx - 20 * s, by - 6 * s);
        x.quadraticCurveTo(cx - 36 * s, by + 6 * s - armU, cx - 28 * s, by + 16 * s - armU);
        x.moveTo(cx + 20 * s, by - 6 * s);
        x.quadraticCurveTo(cx + 36 * s, by + 6 * s - armU, cx + 28 * s, by + 16 * s - armU);
        x.stroke();
        // head
        var hy = by - 48 * s - G.jaw * 2 * s;
        var hr = 28 * s;
        x.fillStyle = '#ffd2b0';
        ellipse(x, cx, hy, hr, hr * 1.02);
        x.fill();
        // hair
        x.fillStyle = '#3a2418';
        x.beginPath();
        x.arc(cx, hy - 4 * s, hr + 2 * s, Math.PI, 0);
        x.quadraticCurveTo(cx + 8 * s, hy - hr + 8 * s, cx, hy - hr + 14 * s);
        x.quadraticCurveTo(cx - 16 * s, hy - hr + 4 * s, cx - hr, hy - 4 * s);
        x.fill();
        // bangs
        x.beginPath();
        x.moveTo(cx - hr + 4 * s, hy - 8 * s);
        x.quadraticCurveTo(cx - 10 * s, hy - hr + 16 * s, cx + 4 * s, hy - 10 * s);
        x.fill();
        // cheeks inflate
        var cr = (8 + cheeks * 14) * s;
        x.fillStyle = 'rgba(255,140,160,' + (0.35 + cheeks * 0.4) + ')';
        ellipse(x, cx - 20 * s - cheeks * 8 * s, hy + 6 * s, cr, cr * 0.9);
        x.fill();
        ellipse(x, cx + 20 * s + cheeks * 8 * s, hy + 6 * s, cr, cr * 0.9);
        x.fill();
        // eyes
        x.fillStyle = '#2a2018';
        if (G.splat > 0.3 || G.phase === 'pop' || G.phase === 'splat') {
            // dizzy / closed tight
            x.strokeStyle = '#2a2018';
            x.lineWidth = 2 * s;
            x.lineCap = 'round';
            x.beginPath();
            x.moveTo(cx - 14 * s, hy - 4 * s);
            x.lineTo(cx - 6 * s, hy + 2 * s);
            x.moveTo(cx - 14 * s, hy + 2 * s);
            x.lineTo(cx - 6 * s, hy - 4 * s);
            x.moveTo(cx + 6 * s, hy - 4 * s);
            x.lineTo(cx + 14 * s, hy + 2 * s);
            x.moveTo(cx + 6 * s, hy + 2 * s);
            x.lineTo(cx + 14 * s, hy - 4 * s);
            x.stroke();
        } else if (cheeks > 0.5) {
            x.strokeStyle = '#2a2018';
            x.lineWidth = 2.2 * s;
            x.lineCap = 'round';
            x.beginPath();
            x.arc(cx - 10 * s, hy - 2 * s, 6 * s, 0.15 * Math.PI, 0.85 * Math.PI, true);
            x.moveTo(cx + 16 * s, hy + 2 * s);
            x.arc(cx + 10 * s, hy - 2 * s, 6 * s, 0.15 * Math.PI, 0.85 * Math.PI, true);
            x.stroke();
        } else {
            var eh = G.lid > 0.15 ? 1.2 * s : 6 * s;
            ellipse(x, cx - 10 * s, hy - 2 * s, 4 * s, eh);
            x.fill();
            ellipse(x, cx + 10 * s, hy - 2 * s, 4 * s, eh);
            x.fill();
            if (G.lid <= 0.15) {
                x.fillStyle = '#fff';
                x.beginPath();
                x.arc(cx - 11 * s, hy - 4 * s, 1.4 * s, 0, Math.PI * 2);
                x.arc(cx + 9 * s, hy - 4 * s, 1.4 * s, 0, Math.PI * 2);
                x.fill();
            }
        }
        // mouth / gum
        if (G.size > 0.04 && G.phase !== 'pop' && G.phase !== 'splat') {
            x.fillStyle = '#ff68b0';
            ellipse(x, cx, hy + 14 * s, 7 * s, 5 * s);
            x.fill();
        } else {
            x.strokeStyle = '#2a2018';
            x.lineWidth = 1.8 * s;
            x.beginPath();
            if (G.splat > 0) x.arc(cx, hy + 14 * s, 7 * s, 0.1 * Math.PI, 0.9 * Math.PI, true);
            else x.arc(cx, hy + 12 * s, 5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
            x.stroke();
        }
        // splat gum on face
        if (G.splat > 0) {
            x.fillStyle = 'rgba(255,80,160,0.82)';
            ellipse(x, cx + 8 * s, hy - 8 * s, 16 * s, 10 * s);
            x.fill();
            ellipse(x, cx - 14 * s, hy + 4 * s, 12 * s, 9 * s);
            x.fill();
            ellipse(x, cx + 2 * s, hy + 16 * s, 14 * s, 8 * s);
            x.fill();
            ellipse(x, cx - 6 * s, hy - 16 * s, 8 * s, 6 * s);
            x.fill();
            // drip
            x.beginPath();
            x.moveTo(cx + 16 * s, hy + 2 * s);
            x.quadraticCurveTo(cx + 22 * s, hy + 24 * s, cx + 14 * s, hy + 32 * s);
            x.quadraticCurveTo(cx + 18 * s, hy + 16 * s, cx + 10 * s, hy + 8 * s);
            x.fill();
        }
    }

    function drawDrops() {
        var x = ctx;
        for (var i = 0; i < drops.length; i++) {
            var d = drops[i];
            x.globalAlpha = clamp(d.life * 1.5, 0, 1);
            x.fillStyle = '#ff68b0';
            ellipse(x, d.x, d.y, d.r, d.r * 0.85);
            x.fill();
        }
        x.globalAlpha = 1;
    }

    function render() {
        if (!layout.w) return;
        drawSky();
        drawKid();
        drawBubble();
        drawDrops();
    }

    function frame(ts) {
        var dt = (ts - last) / 1000;
        last = ts;
        if (dt > 0.05) dt = 0.05;
        if (dt < 0) dt = 0;
        update(dt);
        render();
        requestAnimationFrame(frame);
    }

    function boot() {
        loadSave();
        resize();
        showBest();
        updateHud();
        $('btnStart').addEventListener('click', function() {
            initAudio();
            startPlay();
        });
        $('btnNext').addEventListener('click', function() {
            initAudio();
            resetChew();
            hint(T('再吹一个更大的！'), 1.6);
        });
        $('btnSnd').addEventListener('click', function() {
            initAudio();
            sndOn = !sndOn;
            if (!sndOn) stopBlow();
            persist();
            updateHud();
        });
        $('btnVib').addEventListener('click', function() {
            vibOn = !vibOn;
            persist();
            updateHud();
            if (vibOn) vib(20);
        });
        cv.addEventListener('pointerdown', pointerDown);
        window.addEventListener('pointerup', pointerUp);
        window.addEventListener('pointercancel', pointerUp);
        cv.addEventListener('contextmenu', function(e) {
            e.preventDefault();
        });
        window.addEventListener('resize', resize);
        window.addEventListener('orientationchange', function() {
            setTimeout(resize, 80);
        });
        document.addEventListener('visibilitychange', function() {
            last = performance.now();
            if (document.hidden) stopBlow();
        });
        ['gesturestart', 'dblclick'].forEach(function(ev) {
            document.addEventListener(ev, function(e) {
                e.preventDefault();
            });
        });
        last = performance.now();
        requestAnimationFrame(frame);
    }

    window.__game = {
        start: function() {
            initAudio();
            startPlay();
        },
        next: function() {
            initAudio();
            resetChew();
        },
        blowTo: function(v) {
            G.phase = 'blow';
            G.hold = true;
            G.size = clamp(v, 0, 1.2);
            G.cheeks = clamp(v, 0, 1);
            G.lift = clamp((G.size - 0.55) / 0.5, 0, 1);
            if (G.lift > 0.15) G.phase = 'float';
            if (G.lift > 0.7) G.sky = clamp((G.lift - 0.7) / 0.3, 0, 1);
            updateHud();
        },
        pop: function() {
            initAudio();
            doPop();
        },
        setHeart: function() {
            G.shape = 'heart';
        },
        state: function() {
            return {
                phase: G.phase,
                size: G.size,
                lift: G.lift,
                cheeks: G.cheeks,
                shape: G.shape,
                sky: G.sky,
                pops: SAVE.pops,
                best: SAVE.best,
                bubble: bubblePos(),
                layout: {
                    w: layout.w,
                    h: layout.h,
                    s: layout.s,
                    cx: layout.cx,
                    cy: layout.cy
                }
            };
        },
        initAudio: initAudio
    };
    boot();


    /* === platform adapter: rec, auto-start, lang refresh === */
    function applyDomI18n() {
        document.querySelectorAll("[data-zh]").forEach(function(el) {
            el.textContent = T(el.getAttribute("data-zh"));
        });
        document.querySelectorAll("[data-zh-title]").forEach(function(el) {
            el.title = T(el.getAttribute("data-zh-title"));
        });
    }
    applyDomI18n();
    if (window.PK_I18N && PK_I18N.onChange) PK_I18N.onChange(function() {
        applyDomI18n();
        try { if (typeof setUI === "function") setUI(); } catch (e) {}
        try { if (typeof updateHud === "function") updateHud(); } catch (e) {}
        try { if (typeof setBestLine === "function") setBestLine(); } catch (e) {}
        try { if (typeof setAct === "function") setAct(); } catch (e) {}
    });

    function tobAudio() {
        try {
            if (typeof ensureAudio === "function") ensureAudio();
            if (typeof initAudio === "function") initAudio();
        } catch (e) {}
        var ctx = (typeof ac !== "undefined" && ac) || (typeof actx !== "undefined" && actx) || null;
        var node = (typeof master !== "undefined" && master) || null;
        return { ctx: ctx, node: node };
    }
    var rec = window.TOBRec ? TOBRec.create({
        stage: document.getElementById("stage"),
        canvas: document.getElementById("c"),
        t: function(k) { return window.PK_I18N ? PK_I18N.t(k) : k; },
        lang: function() { return window.PK_I18N ? PK_I18N.lang() : "zh"; },
        onLang: function(fn) { if (window.PK_I18N) PK_I18N.onChange(fn); },
        audio: tobAudio,
        file: "bubble-gum",
        overlay: true
    }) : null;

    try {
        var bStart = document.getElementById("btnStart");
        if (bStart) bStart.click();
    } catch (e) {}

    document.addEventListener("pointerdown", function unlock() {
        try { tobAudio(); } catch (e) {}
    }, { once: true, capture: true });
    document.addEventListener("keydown", function unlockK() {
        try { tobAudio(); } catch (e) {}
    }, { once: true, capture: true });

})();