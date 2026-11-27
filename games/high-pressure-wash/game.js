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
    var canvas = $('c');
    var ctx = canvas.getContext('2d');
    var stage = $('stage');

    var SAVE_KEY = 'stress-hpw-save';
    var save = {
        total: 0,
        best: 0,
        snd: 1,
        vib: 1
    };
    var sndOn = true,
        vibOn = true;
    var lastVib = 0;

    function loadSave() {
        try {
            var s = localStorage.getItem(SAVE_KEY);
            if (!s) return;
            var o = JSON.parse(s);
            if (!o || typeof o !== 'object') return;
            if (typeof o.total === 'number') save.total = o.total;
            if (typeof o.best === 'number') save.best = o.best;
            if (o.snd === 0 || o.snd === 1) save.snd = o.snd;
            if (o.vib === 0 || o.vib === 1) save.vib = o.vib;
        } catch (e) {}
    }

    function persist() {
        try {
            localStorage.setItem(SAVE_KEY, JSON.stringify({
                total: save.total,
                best: save.best,
                snd: sndOn ? 1 : 0,
                vib: vibOn ? 1 : 0
            }));
        } catch (e) {}
    }

    function vibrate(pattern) {
        if (!vibOn) return;
        var t = Date.now();
        if (t - lastVib < 80) return;
        lastVib = t;
        try {
            if (navigator.vibrate) navigator.vibrate(pattern);
        } catch (e) {}
    }

    function clamp(v, a, b) {
        return v < a ? a : v > b ? b : v;
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function rand(a, b) {
        return a + Math.random() * (b - a);
    }

    function rr(c, x, y, w, h, r) {
        if (r > w / 2) r = w / 2;
        if (r > h / 2) r = h / 2;
        c.beginPath();
        c.moveTo(x + r, y);
        c.lineTo(x + w - r, y);
        c.quadraticCurveTo(x + w, y, x + w, y + r);
        c.lineTo(x + w, y + h - r);
        c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        c.lineTo(x + r, y + h);
        c.quadraticCurveTo(x, y + h, x, y + h - r);
        c.lineTo(x, y + r);
        c.quadraticCurveTo(x, y, x + r, y);
        c.closePath();
    }

    function formatTime(t) {
        t = Math.max(0, Math.round(t));
        var m = Math.floor(t / 60),
            s = t % 60;
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }

    function seedRng(seed) {
        var s = seed % 2147483647;
        if (s <= 0) s += 2147483646;
        return function() {
            s = (s * 16807) % 2147483647;
            return (s - 1) / 2147483646;
        };
    }

    /* ---------- audio ---------- */
    var master = null;
    var AC = window.AudioContext || window.webkitAudioContext;
    var ac = null;
    var sprayNode = null;
    var noiseBuf = null;

    function ensureAudio() {
        if (!AC) return;
        if (!ac) {
            try {
                ac = new AC();
                if (!master) {
                    master = ac.createGain();
                    master.gain.value = 1;
                    master.connect(ac.destination);
                }

            } catch (e) {
                return;
            }
        }
        if (ac.state === 'suspended') {
            try {
                ac.resume();
            } catch (e) {}
        }
        if (ac && !noiseBuf) {
            var n = Math.floor(ac.sampleRate * 1.4);
            noiseBuf = ac.createBuffer(1, n, ac.sampleRate);
            var d = noiseBuf.getChannelData(0);
            for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        }
    }

    function tnow() {
        return ac ? ac.currentTime : 0;
    }

    function env(g, t, a, holdMul, hold, rel, peak) {
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(1e-4, t);
        g.gain.exponentialRampToValueAtTime(peak, t + a);
        if (hold > 0) g.gain.setValueAtTime(peak * holdMul, t + a + hold);
        g.gain.exponentialRampToValueAtTime(1e-4, t + a + hold + rel);
    }

    function startSpraySnd() {
        if (!sndOn || !ac || sprayNode) return;
        var src = ac.createBufferSource();
        src.buffer = noiseBuf;
        src.loop = true;
        var hp = ac.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 900;
        var bp = ac.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 2600;
        bp.Q.value = 0.7;
        var rumble = ac.createBiquadFilter();
        rumble.type = 'lowpass';
        rumble.frequency.value = 280;
        var gH = ac.createGain();
        gH.gain.value = 1e-4;
        var gP = ac.createGain();
        gP.gain.value = 1e-4;
        src.connect(hp);
        hp.connect(bp);
        bp.connect(gH);
        gH.connect(master);
        src.connect(rumble);
        rumble.connect(gP);
        gP.connect(master);
        src.start();
        sprayNode = {
            src: src,
            hiss: gH,
            pump: gP,
            bp: bp
        };
    }

    function setSprayLevel(lv) {
        if (!sprayNode || !ac) return;
        var t = tnow();
        var h = lv <= 0 ? 1e-4 : 0.018 + lv * 0.07;
        var p = lv <= 0 ? 1e-4 : 0.012 + lv * 0.035;
        try {
            sprayNode.hiss.gain.setTargetAtTime(h, t, 0.04);
            sprayNode.pump.gain.setTargetAtTime(p, t, 0.05);
        } catch (e) {}
    }

    function stopSpraySnd() {
        if (!sprayNode) return;
        var n = sprayNode,
            t = tnow();
        sprayNode = null;
        try {
            n.hiss.gain.setTargetAtTime(1e-4, t, 0.07);
            n.pump.gain.setTargetAtTime(1e-4, t, 0.07);
        } catch (e) {}
        setTimeout(function() {
            try {
                n.src.stop();
            } catch (e) {}
        }, 180);
    }

    function dripSnd() {
        if (!sndOn || !ac) return;
        var t = tnow();
        var o = ac.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(rand(680, 980), t);
        o.frequency.exponentialRampToValueAtTime(rand(180, 280), t + 0.1);
        var g = ac.createGain();
        env(g, t, 0.008, 0.5, 0.02, 0.1, 0.07);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.16);
    }

    function sparkleSnd() {
        if (!sndOn || !ac) return;
        var t = tnow();
        var notes = [784, 988, 1175, 1568];
        for (var i = 0; i < notes.length; i++) {
            var o = ac.createOscillator();
            o.type = 'triangle';
            o.frequency.value = notes[i];
            var g = ac.createGain();
            var tt = t + i * 0.08;
            env(g, tt, 0.01, 0.6, 0.1, 0.22, 0.14);
            var f = ac.createBiquadFilter();
            f.type = 'lowpass';
            f.frequency.value = 2400;
            o.connect(f);
            f.connect(g);
            g.connect(master);
            o.start(tt);
            o.stop(tt + 0.4);
        }
    }

    function coinSnd() {
        if (!sndOn || !ac) return;
        var t = tnow();
        var o = ac.createOscillator();
        o.type = 'square';
        o.frequency.setValueAtTime(980, t);
        o.frequency.exponentialRampToValueAtTime(1480, t + 0.12);
        var g = ac.createGain();
        env(g, t, 0.01, 0.5, 0.08, 0.15, 0.08);
        var f = ac.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 1800;
        o.connect(f);
        f.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.28);
    }

    function meowSnd() {
        if (!sndOn || !ac) return;
        var t = tnow();
        var o = ac.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(720, t);
        o.frequency.exponentialRampToValueAtTime(380, t + 0.18);
        o.frequency.exponentialRampToValueAtTime(520, t + 0.32);
        var g = ac.createGain();
        env(g, t, 0.02, 0.7, 0.16, 0.18, 0.1);
        var f = ac.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.value = 900;
        f.Q.value = 3;
        o.connect(f);
        f.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.42);
    }

    /* ---------- scenes ---------- */
    var SCENES = [{
            id: 'tiles',
            name: T('脏地砖'),
            hint: T('按住喷射，把泥点冲掉～'),
            egg: 'coin'
        },
        {
            id: 'car',
            name: T('车门'),
            hint: T('把车门上的泥点子冲干净～'),
            egg: 'sticker'
        },
        {
            id: 'fence',
            name: T('木篱笆'),
            hint: T('青苔下面好像刻了什么…'),
            egg: 'carve'
        },
        {
            id: 'window',
            name: T('小窗户'),
            hint: T('玻璃上的灰，一冲就透亮'),
            egg: 'rainbow'
        }
    ];

    var state = {
        phase: 'menu',
        scene: 0,
        clean: 0,
        t0: 0,
        elapsed: 0,
        lastTime: 0,
        hintT: 0,
        celebrateT: 0,
        spray: false,
        px: 0,
        py: 0,
        pox: 0,
        poy: 0,
        eggFound: false,
        wet: null,
        dirt: null,
        dirtCtx: null,
        sampleDirty: 1,
        sampleTotal: 1
    };
    var particles = [];
    var puddles = [];
    var sparkles = [];
    var confetti = [];
    var cat = null;
    var layout = {};
    var textures = {};
    var lastSample = 0;
    var dripAcc = 0;

    function makeNoiseTex(w, h, rgb, a) {
        var c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        var g = c.getContext('2d');
        var img = g.createImageData(w, h);
        var d = img.data;
        for (var i = 0; i < d.length; i += 4) {
            d[i] = rgb[0];
            d[i + 1] = rgb[1];
            d[i + 2] = rgb[2];
            d[i + 3] = Math.floor(Math.random() * a);
        }
        g.putImageData(img, 0, 0);
        return c;
    }

    function layoutNow() {
        var w = stage.clientWidth || window.innerWidth;
        var h = stage.clientHeight || window.innerHeight;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var pw = Math.floor(w * dpr),
            ph = Math.floor(h * dpr);
        if (canvas.width !== pw || canvas.height !== ph) {
            canvas.width = pw;
            canvas.height = ph;
            canvas.style.width = w + 'px';
            canvas.style.height = h + 'px';
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var land = w > h * 1.1;
        var s = land ? Math.min(w / 1100, h / 720) : Math.min(w / 420, h / 860);
        s = Math.max(0.55, s);
        var sw, sh, sx, sy;
        if (land) {
            sw = Math.min(w * 0.62, 740);
            sh = Math.min(h * 0.62, 500);
        } else {
            sw = Math.min(w * 0.88, 420);
            sh = Math.min(h * 0.52, 460);
        }
        sx = (w - sw) / 2;
        sy = land ? h * 0.2 : h * 0.18;
        layout = {
            w: w,
            h: h,
            land: land,
            s: s,
            sx: sx,
            sy: sy,
            sw: sw,
            sh: sh,
            groundY: h * 0.88
        };
        if (!textures.dirtN) {
            textures.dirtN = makeNoiseTex(128, 128, [60, 40, 20], 70);
            textures.wetN = makeNoiseTex(128, 128, [255, 255, 255], 40);
            textures.woodN = makeNoiseTex(128, 128, [80, 40, 10], 50);
        }
    }

    function initDirt() {
        var dw = Math.max(200, Math.round(layout.sw));
        var dh = Math.max(160, Math.round(layout.sh));
        var c = document.createElement('canvas');
        c.width = dw;
        c.height = dh;
        var g = c.getContext('2d');
        var sc = SCENES[state.scene];
        var rng = seedRng(1000 + state.scene * 97 + save.total * 3);
        drawDirtPattern(g, dw, dh, sc.id, rng);
        state.dirt = c;
        state.dirtCtx = g;
        var wet = document.createElement('canvas');
        wet.width = dw;
        wet.height = dh;
        state.wet = wet;
        state.wetCtx = wet.getContext('2d');
        sampleDirt(true);
    }

    function blot(g, x, y, rx, ry, color, rng) {
        g.fillStyle = color;
        g.beginPath();
        g.ellipse(x, y, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
        g.fill();
    }

    function drawDirtPattern(g, w, h, id, rng) {
        g.clearRect(0, 0, w, h);
        var i, k, x, y;
        if (id === 'tiles') {
            for (i = 0; i < 28; i++) {
                blot(g, rng() * w, rng() * h, 18 + rng() * 40, 12 + rng() * 28,
                    'rgba(' + Math.floor(70 + rng() * 50) + ',' + Math.floor(40 + rng() * 30) + ',' + Math.floor(18 + rng() * 20) + ',' + (0.45 + rng() * 0.45) + ')', rng);
            }
            g.strokeStyle = 'rgba(60,40,20,0.35)';
            g.lineWidth = 6;
            g.lineCap = 'round';
            for (i = 0; i < 8; i++) {
                g.beginPath();
                x = rng() * w;
                y = rng() * h;
                g.moveTo(x, y);
                g.quadraticCurveTo(x + (rng() - 0.5) * 80, y + 20 + rng() * 40, x + (rng() - 0.5) * 120, y + 30 + rng() * 60);
                g.stroke();
            }
            // footprints
            g.fillStyle = 'rgba(55,35,18,0.55)';
            for (k = 0; k < 5; k++) {
                x = w * (0.15 + k * 0.15);
                y = h * (0.35 + (k % 2) * 0.18);
                g.beginPath();
                g.ellipse(x, y, 16, 22, -0.3, 0, Math.PI * 2);
                g.fill();
                g.beginPath();
                g.ellipse(x + 8, y - 26, 8, 7, -0.2, 0, Math.PI * 2);
                g.fill();
            }
            // leaves
            for (i = 0; i < 7; i++) {
                g.save();
                g.translate(rng() * w, rng() * h);
                g.rotate(rng() * 6);
                g.fillStyle = 'rgba(' + Math.floor(40 + rng() * 80) + ',' + Math.floor(70 + rng() * 70) + ',30,' + (0.7) + ')';
                g.beginPath();
                g.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2);
                g.fill();
                g.restore();
            }
        } else if (id === 'car') {
            // mud flung from bottom
            for (i = 0; i < 40; i++) {
                y = h * (0.45 + rng() * 0.55);
                blot(g, rng() * w, y, 10 + rng() * 34, 8 + rng() * 22,
                    'rgba(' + Math.floor(50 + rng() * 40) + ',' + Math.floor(32 + rng() * 24) + ',' + Math.floor(16 + rng() * 16) + ',' + (0.5 + rng() * 0.45) + ')', rng);
            }
            // dried splatters / bugs on window area
            g.fillStyle = 'rgba(90,80,50,0.55)';
            for (i = 0; i < 18; i++) {
                x = rng() * w;
                y = rng() * h * 0.5;
                g.beginPath();
                g.arc(x, y, 2 + rng() * 5, 0, Math.PI * 2);
                g.fill();
                if (rng() > 0.5) {
                    g.strokeStyle = 'rgba(90,80,50,0.35)';
                    g.lineWidth = 1;
                    g.beginPath();
                    g.moveTo(x, y);
                    g.lineTo(x + (rng() - 0.5) * 16, y + rng() * 14);
                    g.stroke();
                }
            }
            // dusty film
            g.fillStyle = 'rgba(140,130,110,0.28)';
            g.fillRect(0, 0, w, h * 0.55);
        } else if (id === 'fence') {
            for (i = 0; i < 22; i++) {
                blot(g, rng() * w, h * 0.35 + rng() * h * 0.65, 20 + rng() * 50, 14 + rng() * 36,
                    'rgba(' + Math.floor(40 + rng() * 40) + ',' + Math.floor(80 + rng() * 70) + ',' + Math.floor(30 + rng() * 30) + ',' + (0.4 + rng() * 0.45) + ')', rng);
            }
            // grey dirt
            for (i = 0; i < 14; i++) {
                blot(g, rng() * w, rng() * h, 16 + rng() * 30, 10 + rng() * 20,
                    'rgba(70,60,50,' + (0.35 + rng() * 0.35) + ')', rng);
            }
            // cobweb corner
            g.strokeStyle = 'rgba(230,230,230,0.55)';
            g.lineWidth = 1;
            for (i = 0; i < 6; i++) {
                g.beginPath();
                g.moveTo(8, 8);
                g.lineTo(8 + Math.cos(i * 0.4) * (40 + i * 10), 8 + Math.sin(i * 0.4) * (30 + i * 8));
                g.stroke();
            }
        } else {
            // dusty window
            g.fillStyle = 'rgba(150,145,130,0.42)';
            g.fillRect(0, 0, w, h);
            g.globalCompositeOperation = 'destination-out';
            // old rain streaks that actually are dirt edges – use multiply-like streaks by cutting less
            g.globalCompositeOperation = 'source-over';
            g.fillStyle = 'rgba(90,90,80,0.28)';
            for (i = 0; i < 30; i++) {
                x = rng() * w;
                g.beginPath();
                g.moveTo(x, 0);
                g.quadraticCurveTo(x + (rng() - 0.5) * 20, h * 0.5, x + (rng() - 0.5) * 16, h);
                g.lineWidth = 3 + rng() * 5;
                g.strokeStyle = 'rgba(80,80,70,' + (0.15 + rng() * 0.25) + ')';
                g.stroke();
            }
            for (i = 0; i < 16; i++) {
                blot(g, rng() * w, rng() * h, 20 + rng() * 40, 14 + rng() * 30,
                    'rgba(100,95,80,' + (0.25 + rng() * 0.3) + ')', rng);
            }
            // fingerprints
            g.fillStyle = 'rgba(80,70,60,0.22)';
            for (i = 0; i < 6; i++) {
                x = rng() * w;
                y = rng() * h;
                g.beginPath();
                g.ellipse(x, y, 10, 14, 0, 0, Math.PI * 2);
                g.fill();
            }
        }
        g.globalCompositeOperation = 'source-over';
        g.drawImage(textures.dirtN, 0, 0, w, h);
    }

    function sampleDirt(force) {
        var nowp = performance.now();
        if (!force && nowp - lastSample < 80) return;
        lastSample = nowp;
        var c = state.dirt,
            g = state.dirtCtx;
        if (!c) return;
        var step = 8;
        var img = g.getImageData(0, 0, c.width, c.height);
        var d = img.data;
        var dirty = 0,
            total = 0;
        for (var y = 0; y < c.height; y += step) {
            for (var x = 0; x < c.width; x += step) {
                total++;
                if (d[(y * c.width + x) * 4 + 3] > 18) dirty++;
            }
        }
        state.sampleDirty = dirty;
        state.sampleTotal = total || 1;
        var clean = 1 - dirty / (total || 1);
        if (clean > 0.96) clean = 1;
        state.clean = clamp(clean, 0, 1);
    }

    function eraseDirt(ix, iy, radius) {
        var c = state.dirt,
            g = state.dirtCtx;
        if (!c) return;
        var sx = layout.sx,
            sy = layout.sy,
            sw = layout.sw,
            sh = layout.sh;
        var x = (ix - sx) / sw * c.width;
        var y = (iy - sy) / sh * c.height;
        var r = radius / sw * c.width;
        var grd = g.createRadialGradient(x, y, r * 0.15, x, y, r);
        grd.addColorStop(0, 'rgba(0,0,0,1)');
        grd.addColorStop(0.55, 'rgba(0,0,0,0.7)');
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        g.globalCompositeOperation = 'destination-out';
        g.fillStyle = grd;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
        g.globalCompositeOperation = 'source-over';
        // wet sheen
        var wg = state.wetCtx;
        var wgrd = wg.createRadialGradient(x, y, 0, x, y, r * 1.1);
        wgrd.addColorStop(0, 'rgba(200,230,245,0.16)');
        wgrd.addColorStop(1, 'rgba(200,230,245,0)');
        wg.fillStyle = wgrd;
        wg.beginPath();
        wg.arc(x, y, r * 1.1, 0, Math.PI * 2);
        wg.fill();
    }

    /* ---------- gameplay ---------- */
    function showHint(text, sec) {
        var el = $('hint');
        el.textContent = text || '';
        if (text) el.classList.add('show');
        else el.classList.remove('show');
        state.hintT = text ? (sec || 2.2) : 0;
    }

    function setUI() {
        var sc = SCENES[state.scene];
        $('lvl').textContent = sc.name;
        $('totalN').textContent = String(save.total);
        var t = state.phase === 'play' ? state.elapsed : (state.lastTime || state.elapsed);
        $('timeN').textContent = formatTime(t);
        var pct = Math.round(state.clean * 100);
        $('fillMilk').style.width = pct + '%';
        $('fillWord').textContent = pct >= 100 ? T('净亮') : pct + '%';
        $('btnSnd').textContent = sndOn ? '🔊' : '🔇';
        $('btnSnd').className = 'mini' + (sndOn ? '' : ' off');
        $('btnVib').textContent = vibOn ? '📳' : '📴';
        $('btnVib').className = 'mini' + (vibOn ? '' : ' off');
    }

    function setBestLine() {
        var t = [];
        if (save.total) t.push(T('已洗净 ') + save.total + T(' 面'));
        if (save.best) t.push(T('最快 ') + formatTime(save.best));
        $('best').textContent = t.join(' · ');
    }

    function startPlay() {
        state.phase = 'play';
        state.clean = 0;
        state.t0 = performance.now();
        state.elapsed = 0;
        state.lastTime = 0;
        state.celebrateT = 0;
        state.eggFound = false;
        state.spray = false;
        particles.length = 0;
        puddles.length = 0;
        sparkles.length = 0;
        confetti.length = 0;
        cat = null;
        $('start').classList.remove('show');
        $('result').classList.remove('show');
        initDirt();
        setUI();
        showHint(SCENES[state.scene].hint, 2.4);
    }

    function win() {
        if (state.phase !== 'play') return;
        state.clean = 1;
        state.phase = 'celebrate';
        state.lastTime = state.elapsed;
        state.celebrateT = 0;
        save.total += 1;
        if (!save.best || state.elapsed < save.best) save.best = state.elapsed;
        persist();
        setUI();
        setBestLine();
        showHint('');
        if (state.dirtCtx && state.dirt) {
            state.dirtCtx.globalCompositeOperation = 'destination-out';
            state.dirtCtx.fillStyle = 'rgba(0,0,0,1)';
            state.dirtCtx.fillRect(0, 0, state.dirt.width, state.dirt.height);
            state.dirtCtx.globalCompositeOperation = 'source-over';
        }
        sparkleSnd();
        vibrate([30, 40, 60]);
        stopSpraySnd();
        var w = layout.w,
            h = layout.h;
        var i;
        for (i = 0; i < 70; i++) {
            confetti.push({
                x: rand(0, w),
                y: rand(-h * 0.15, h * 0.2),
                vx: rand(-50, 50),
                vy: rand(50, 160),
                r: rand(3, 7),
                rot: rand(0, 6.28),
                vr: rand(-5, 5),
                col: ['#ff6b8a', '#ffd36b', '#7bd389', '#7ec8ff', '#fff', '#f4a261'][i % 6],
                life: rand(1.4, 2.6)
            });
        }
        // cat cameo on first or every other
        if (save.total % 2 === 1) {
            cat = {
                x: -80,
                y: layout.groundY - 10,
                vx: 180,
                t: 0,
                waved: false
            };
        }
    }

    function showResult() {
        state.phase = 'result';
        var sc = SCENES[state.scene];
        var eggLine = '';
        if (sc.egg === 'coin') eggLine = T('地砖缝里冲出一枚小金币！');
        else if (sc.egg === 'sticker') eggLine = T('车门上露出一张害羞的小猫贴纸。');
        else if (sc.egg === 'carve') eggLine = T('青苔下刻着一颗小心心：小明 + 小红。');
        else eggLine = T('玻璃上映出一道小彩虹，一只蜗牛探出头来。');
        $('resT').textContent = sc.name + T('，冲得锃亮！');
        $('resStars').textContent = '✨💧✨';
        $('resTxt').innerHTML = T('用时 <b>') + formatTime(state.lastTime) + T('</b><br>累计已洗 <b>') + save.total + T('</b> 面') +
            (save.best ? T('<br>最快纪录 ') + formatTime(save.best) : '') +
            '<br>' + eggLine;
        $('btnNext').textContent = T('下一面');
        $('result').classList.add('show');
        setUI();
        if (sc.egg === 'coin') coinSnd();
        else if (save.total % 2 === 1) meowSnd();
    }

    function nextScene() {
        state.scene = (state.scene + 1) % SCENES.length;
        startPlay();
    }

    /* ---------- input ---------- */
    function evPoint(ev) {
        var r = canvas.getBoundingClientRect();
        var t = ev.touches && ev.touches[0] || ev.changedTouches && ev.changedTouches[0] || ev;
        return {
            x: t.clientX - r.left,
            y: t.clientY - r.top
        };
    }

    function onDown(ev) {
        ev.preventDefault();
        ensureAudio();
        if (state.phase !== 'play') return;
        var p = evPoint(ev);
        state.spray = true;
        state.px = state.pox = p.x;
        state.py = state.poy = p.y;
        startSpraySnd();
        setSprayLevel(1);
        vibrate(12);
    }

    function onMove(ev) {
        if (!state.spray) {
            if (state.phase === 'play') {
                var p0 = evPoint(ev);
                state.px = p0.x;
                state.py = p0.y;
            }
            return;
        }
        ev.preventDefault();
        var p = evPoint(ev);
        state.pox = state.px;
        state.poy = state.py;
        state.px = p.x;
        state.py = p.y;
    }

    function onUp(ev) {
        if (!state.spray) return;
        ev.preventDefault();
        state.spray = false;
        setSprayLevel(0);
        stopSpraySnd();
    }

    canvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    canvas.addEventListener('touchstart', onDown, {
        passive: false
    });
    window.addEventListener('touchmove', onMove, {
        passive: false
    });
    window.addEventListener('touchend', onUp, {
        passive: false
    });
    window.addEventListener('touchcancel', onUp, {
        passive: false
    });
    canvas.addEventListener('contextmenu', function(e) {
        e.preventDefault();
    });

    $('btnStart').addEventListener('click', function() {
        ensureAudio();
        startPlay();
    });
    $('btnNext').addEventListener('click', function() {
        ensureAudio();
        nextScene();
    });
    $('btnSnd').addEventListener('click', function() {
        sndOn = !sndOn;
        if (!sndOn) stopSpraySnd();
        else ensureAudio();
        persist();
        setUI();
    });
    $('btnVib').addEventListener('click', function() {
        vibOn = !vibOn;
        persist();
        setUI();
        if (vibOn) vibrate(20);
    });

    window.addEventListener('resize', function() {
        layoutNow();
    });

    /* ---------- draw scenes ---------- */
    function drawBackground() {
        var w = layout.w,
            h = layout.h,
            g = ctx;
        var sky = g.createLinearGradient(0, 0, 0, h);
        var id = SCENES[state.scene].id;
        if (id === 'tiles') {
            sky.addColorStop(0, '#9ad6f0');
            sky.addColorStop(0.55, '#d8f1c9');
            sky.addColorStop(1, '#8fbf6a');
        } else if (id === 'car') {
            sky.addColorStop(0, '#8ec8ea');
            sky.addColorStop(0.5, '#cfe8c0');
            sky.addColorStop(1, '#7a9a5a');
        } else if (id === 'fence') {
            sky.addColorStop(0, '#a8d8f0');
            sky.addColorStop(0.45, '#f7e7b0');
            sky.addColorStop(1, '#7cb06a');
        } else {
            sky.addColorStop(0, '#b9d8f5');
            sky.addColorStop(0.55, '#f3e0c0');
            sky.addColorStop(1, '#d9c09a');
        }
        g.fillStyle = sky;
        g.fillRect(0, 0, w, h);
        // sun
        g.fillStyle = 'rgba(255,230,120,0.95)';
        g.beginPath();
        g.arc(w * 0.14, h * 0.14, 36 * layout.s, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = 'rgba(255,240,160,0.28)';
        g.beginPath();
        g.arc(w * 0.14, h * 0.14, 70 * layout.s, 0, Math.PI * 2);
        g.fill();
        // clouds
        drawCloud(w * 0.55, h * 0.12, 1);
        drawCloud(w * 0.82, h * 0.18, 0.75);
        // ground
        g.fillStyle = id === 'window' ? '#c8b48a' : '#7cb05c';
        g.beginPath();
        g.moveTo(0, layout.groundY);
        g.quadraticCurveTo(w * 0.5, layout.groundY - 18, w, layout.groundY);
        g.lineTo(w, h);
        g.lineTo(0, h);
        g.closePath();
        g.fill();
        if (id !== 'window') {
            // little flowers
            drawFlower(w * 0.1, layout.groundY + 10, '#ff8aa0');
            drawFlower(w * 0.28, layout.groundY + 16, '#ffd45c');
            drawFlower(w * 0.78, layout.groundY + 12, '#ff9f68');
            drawFlower(w * 0.92, layout.groundY + 8, '#d28cff');
        }
    }

    function drawCloud(x, y, sc) {
        var g = ctx,
            s = 22 * sc * layout.s;
        g.fillStyle = 'rgba(255,255,255,0.92)';
        g.beginPath();
        g.arc(x, y, s, 0, Math.PI * 2);
        g.arc(x + s * 1.1, y - s * 0.3, s * 1.15, 0, Math.PI * 2);
        g.arc(x + s * 2.1, y, s * 0.9, 0, Math.PI * 2);
        g.fill();
    }

    function drawFlower(x, y, col) {
        var g = ctx,
            r = 5 * layout.s;
        g.fillStyle = col;
        for (var i = 0; i < 5; i++) {
            var a = i * 1.256;
            g.beginPath();
            g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.7, 0, Math.PI * 2);
            g.fill();
        }
        g.fillStyle = '#ffe9a0';
        g.beginPath();
        g.arc(x, y, r * 0.55, 0, Math.PI * 2);
        g.fill();
    }

    function drawCleanSurface() {
        var g = ctx,
            x = layout.sx,
            y = layout.sy,
            w = layout.sw,
            h = layout.sh;
        var id = SCENES[state.scene].id;
        // soft shadow
        g.fillStyle = 'rgba(40,60,40,0.18)';
        g.beginPath();
        g.ellipse(x + w / 2, y + h + 14, w * 0.42, 14, 0, 0, Math.PI * 2);
        g.fill();

        if (id === 'tiles') drawTilesClean(g, x, y, w, h);
        else if (id === 'car') drawCarClean(g, x, y, w, h);
        else if (id === 'fence') drawFenceClean(g, x, y, w, h);
        else drawWindowClean(g, x, y, w, h);
    }

    function drawTilesClean(g, x, y, w, h) {
        rr(g, x, y, w, h, 16);
        g.fillStyle = '#c9b39a';
        g.fill();
        g.save();
        rr(g, x, y, w, h, 16);
        g.clip();
        var cols = 6,
            rows = 5;
        var gw = 5,
            tw = (w - gw * (cols + 1)) / cols,
            th = (h - gw * (rows + 1)) / rows;
        var palette = ['#e8d3b5', '#efdcc0', '#e3c8a4', '#f0d8b8', '#e9c9a0'];
        var r = 0,
            c = 0;
        for (r = 0; r < rows; r++) {
            for (c = 0; c < cols; c++) {
                var tx = x + gw + c * (tw + gw);
                var ty = y + gw + r * (th + gw);
                var col = palette[(r * 3 + c * 2) % palette.length];
                rr(g, tx, ty, tw, th, 6);
                g.fillStyle = col;
                g.fill();
                // highlight
                g.fillStyle = 'rgba(255,255,255,0.28)';
                g.beginPath();
                g.ellipse(tx + tw * 0.35, ty + th * 0.3, tw * 0.25, th * 0.12, -0.4, 0, Math.PI * 2);
                g.fill();
                // hidden mosaic heart on center 4 tiles when fairly clean
                if (state.clean > 0.35 && (r === 2 || r === 1) && (c === 2 || c === 3)) {
                    g.fillStyle = 'rgba(230,100,120,' + (0.25 + state.clean * 0.55) + ')';
                    var hx = tx + tw / 2,
                        hy = ty + th / 2;
                    g.beginPath();
                    g.moveTo(hx, hy + 8);
                    g.bezierCurveTo(hx + 16, hy - 4, hx + 10, hy - 16, hx, hy - 8);
                    g.bezierCurveTo(hx - 10, hy - 16, hx - 16, hy - 4, hx, hy + 8);
                    g.fill();
                }
            }
        }
        // coin easter
        if (state.clean > 0.55) {
            var cx = x + w * 0.78,
                cy = y + h * 0.82;
            g.fillStyle = '#f4d05a';
            g.beginPath();
            g.arc(cx, cy, 11, 0, Math.PI * 2);
            g.fill();
            g.strokeStyle = '#d4a018';
            g.lineWidth = 2;
            g.stroke();
            g.fillStyle = '#c48a10';
            g.font = 'bold 10px sans-serif';
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillText(T('金'), cx, cy + 0.5);
            if (!state.eggFound && state.clean > 0.7) {
                state.eggFound = true;
                coinSnd();
            }
        }
        g.restore();
        g.strokeStyle = 'rgba(80,60,40,0.25)';
        g.lineWidth = 2;
        rr(g, x, y, w, h, 16);
        g.stroke();
    }

    function drawCarClean(g, x, y, w, h) {
        // car body around the door
        var body = g.createLinearGradient(x, y, x, y + h);
        body.addColorStop(0, '#6ec8ef');
        body.addColorStop(0.5, '#3aa0d8');
        body.addColorStop(1, '#2b86bf');
        rr(g, x, y, w, h, 28);
        g.fillStyle = body;
        g.fill();
        g.save();
        rr(g, x, y, w, h, 28);
        g.clip();
        // window
        var wx = x + w * 0.1,
            wy = y + h * 0.1,
            ww = w * 0.72,
            wh = h * 0.42;
        rr(g, wx, wy, ww, wh, 12);
        var glass = g.createLinearGradient(wx, wy, wx, wy + wh);
        glass.addColorStop(0, '#d8eefc');
        glass.addColorStop(1, '#8fb8d4');
        g.fillStyle = glass;
        g.fill();
        g.fillStyle = 'rgba(255,255,255,0.45)';
        g.beginPath();
        g.ellipse(wx + ww * 0.3, wy + wh * 0.3, ww * 0.22, wh * 0.12, -0.5, 0, Math.PI * 2);
        g.fill();
        // door crease
        g.strokeStyle = 'rgba(20,60,90,0.25)';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(x + w * 0.08, y + h * 0.58);
        g.lineTo(x + w * 0.92, y + h * 0.58);
        g.stroke();
        // handle
        rr(g, x + w * 0.7, y + h * 0.64, w * 0.16, h * 0.08, 8);
        g.fillStyle = '#e8f4ff';
        g.fill();
        g.strokeStyle = 'rgba(20,60,90,0.3)';
        g.lineWidth = 2;
        g.stroke();
        // shy cat sticker
        if (state.clean > 0.4) {
            var a = 0.3 + state.clean * 0.7;
            var sx = x + w * 0.28,
                sy = y + h * 0.74,
                sr = 22;
            g.globalAlpha = a;
            g.fillStyle = '#f4d7a0';
            g.beginPath();
            g.arc(sx, sy, sr, 0, Math.PI * 2);
            g.fill();
            // ears
            g.beginPath();
            g.moveTo(sx - 16, sy - 10);
            g.lineTo(sx - 10, sy - 28);
            g.lineTo(sx - 2, sy - 14);
            g.fill();
            g.beginPath();
            g.moveTo(sx + 16, sy - 10);
            g.lineTo(sx + 10, sy - 28);
            g.lineTo(sx + 2, sy - 14);
            g.fill();
            g.fillStyle = '#ffb6c8';
            g.beginPath();
            g.moveTo(sx - 14, sy - 12);
            g.lineTo(sx - 10, sy - 22);
            g.lineTo(sx - 6, sy - 12);
            g.fill();
            g.beginPath();
            g.moveTo(sx + 14, sy - 12);
            g.lineTo(sx + 10, sy - 22);
            g.lineTo(sx + 6, sy - 12);
            g.fill();
            g.fillStyle = '#333';
            g.beginPath();
            g.arc(sx - 7, sy - 2, 2.2, 0, Math.PI * 2);
            g.fill();
            g.beginPath();
            g.arc(sx + 7, sy - 2, 2.2, 0, Math.PI * 2);
            g.fill();
            g.strokeStyle = '#333';
            g.lineWidth = 1.4;
            g.beginPath();
            g.arc(sx, sy + 6, 5, 0.15, Math.PI - 0.15);
            g.stroke();
            g.globalAlpha = 1;
        }
        // shine
        g.fillStyle = 'rgba(255,255,255,' + (0.08 + state.clean * 0.12) + ')';
        g.beginPath();
        g.moveTo(x + w * 0.05, y + 20);
        g.lineTo(x + w * 0.25, y + 10);
        g.lineTo(x + w * 0.15, y + h);
        g.lineTo(x, y + h);
        g.fill();
        g.restore();
        g.strokeStyle = 'rgba(20,60,90,0.35)';
        g.lineWidth = 3;
        rr(g, x, y, w, h, 28);
        g.stroke();
    }

    function drawFenceClean(g, x, y, w, h) {
        // grass behind already drawn; fence boards
        rr(g, x, y, w, h, 12);
        g.fillStyle = '#8fbf6a';
        g.fill();
        g.save();
        rr(g, x, y, w, h, 12);
        g.clip();
        var boards = 6;
        var bw = w / boards;
        var i;
        for (i = 0; i < boards; i++) {
            var bx = x + i * bw + 4;
            var bh = h * (0.82 + (i % 2) * 0.06);
            var by = y + 8;
            var grd = g.createLinearGradient(bx, by, bx + bw, by);
            grd.addColorStop(0, '#e6c388');
            grd.addColorStop(0.5, '#d2a466');
            grd.addColorStop(1, '#c49658');
            rr(g, bx, by, bw - 10, bh, 8);
            g.fillStyle = grd;
            g.fill();
            g.strokeStyle = 'rgba(110,70,30,0.35)';
            g.lineWidth = 2;
            g.stroke();
            // wood grain
            g.strokeStyle = 'rgba(110,70,30,0.18)';
            g.lineWidth = 1;
            for (var k = 0; k < 4; k++) {
                g.beginPath();
                g.moveTo(bx + 6, by + 16 + k * bh * 0.2);
                g.quadraticCurveTo(bx + (bw - 10) / 2, by + 20 + k * bh * 0.2, bx + bw - 16, by + 14 + k * bh * 0.2);
                g.stroke();
            }
            // nails
            g.fillStyle = '#9a7a4a';
            g.beginPath();
            g.arc(bx + (bw - 10) / 2, by + 14, 3, 0, Math.PI * 2);
            g.fill();
        }
        // rails
        g.fillStyle = '#c49658';
        g.fillRect(x + 2, y + h * 0.28, w - 4, 16);
        g.fillRect(x + 2, y + h * 0.62, w - 4, 16);
        // carved heart
        if (state.clean > 0.4) {
            var a = (state.clean - 0.4) / 0.6;
            g.globalAlpha = a;
            var hx = x + w * 0.5,
                hy = y + h * 0.45;
            g.strokeStyle = '#8a4a2a';
            g.lineWidth = 2.2;
            g.beginPath();
            g.moveTo(hx, hy + 10);
            g.bezierCurveTo(hx + 16, hy - 2, hx + 12, hy - 16, hx, hy - 6);
            g.bezierCurveTo(hx - 12, hy - 16, hx - 16, hy - 2, hx, hy + 10);
            g.stroke();
            g.font = 'bold 11px sans-serif';
            g.fillStyle = '#8a4a2a';
            g.textAlign = 'center';
            g.fillText(T('小明 + 小红'), hx, hy + 28);
            g.globalAlpha = 1;
        }
        g.restore();
    }

    function drawWindowClean(g, x, y, w, h) {
        // frame
        rr(g, x, y, w, h, 10);
        g.fillStyle = '#f3e1c0';
        g.fill();
        var frame = 16;
        g.fillStyle = '#d8b07a';
        g.fillRect(x, y, w, frame);
        g.fillRect(x, y + h - frame, w, frame);
        g.fillRect(x, y, frame, h);
        g.fillRect(x + w - frame, y, frame, h);
        // cross
        g.fillRect(x + w / 2 - 7, y, 14, h);
        g.fillRect(x, y + h * 0.48 - 7, w, 14);
        // glass panes
        g.save();
        var panes = [
            [x + frame + 2, y + frame + 2, w / 2 - frame - 9, h * 0.48 - frame - 9],
            [x + w / 2 + 9, y + frame + 2, w / 2 - frame - 11, h * 0.48 - frame - 9],
            [x + frame + 2, y + h * 0.48 + 9, w / 2 - frame - 9, h * 0.52 - frame - 11],
            [x + w / 2 + 9, y + h * 0.48 + 9, w / 2 - frame - 11, h * 0.52 - frame - 11]
        ];
        for (var i = 0; i < 4; i++) {
            var p = panes[i];
            var gl = g.createLinearGradient(p[0], p[1], p[0], p[1] + p[3]);
            gl.addColorStop(0, '#eaf6ff');
            gl.addColorStop(1, '#b9daf0');
            rr(g, p[0], p[1], p[2], p[3], 4);
            g.fillStyle = gl;
            g.fill();
            g.fillStyle = 'rgba(255,255,255,0.5)';
            g.beginPath();
            g.ellipse(p[0] + p[2] * 0.35, p[1] + p[3] * 0.3, p[2] * 0.22, p[3] * 0.1, -0.5, 0, Math.PI * 2);
            g.fill();
        }
        // rainbow when clean
        if (state.clean > 0.5) {
            g.globalAlpha = (state.clean - 0.5) * 1.4;
            var cx = x + w * 0.3,
                cy = y + h * 0.7,
                cols = ['#ff6b6b', '#ffb347', '#ffe066', '#8ee08a', '#74c0fc', '#b197fc'];
            for (i = 0; i < cols.length; i++) {
                g.strokeStyle = cols[i];
                g.lineWidth = 5;
                g.beginPath();
                g.arc(cx, cy, 40 - i * 5, Math.PI, Math.PI * 2, false);
                g.stroke();
            }
            // snail
            g.globalAlpha = Math.min(1, (state.clean - 0.55) * 3);
            var sx = x + w * 0.72,
                sy = y + h - 28;
            g.fillStyle = '#c6e48b';
            g.beginPath();
            g.ellipse(sx, sy, 14, 8, 0, 0, Math.PI * 2);
            g.fill();
            g.fillStyle = '#e89b5a';
            g.beginPath();
            g.arc(sx - 4, sy - 6, 9, 0, Math.PI * 2);
            g.fill();
            g.strokeStyle = '#d08040';
            g.lineWidth = 1.5;
            g.beginPath();
            g.arc(sx - 4, sy - 6, 5, 0, Math.PI * 2);
            g.stroke();
            g.strokeStyle = '#8aaa50';
            g.lineWidth = 2;
            g.beginPath();
            g.moveTo(sx + 12, sy - 2);
            g.lineTo(sx + 18, sy - 12);
            g.moveTo(sx + 12, sy - 4);
            g.lineTo(sx + 20, sy - 10);
            g.stroke();
            g.fillStyle = '#333';
            g.beginPath();
            g.arc(sx + 18, sy - 12, 1.6, 0, Math.PI * 2);
            g.fill();
            g.beginPath();
            g.arc(sx + 20, sy - 10, 1.6, 0, Math.PI * 2);
            g.fill();
            g.globalAlpha = 1;
        }
        g.restore();
        // flower box
        g.fillStyle = '#c07a4a';
        rr(g, x + w * 0.15, y + h - 6, w * 0.7, 18, 4);
        g.fill();
        drawFlower(x + w * 0.3, y + h - 10, '#ff8aa0');
        drawFlower(x + w * 0.5, y + h - 14, '#ffd45c');
        drawFlower(x + w * 0.7, y + h - 10, '#d28cff');
    }

    function drawDirtAndWet() {
        if (!state.dirt) return;
        ctx.drawImage(state.dirt, layout.sx, layout.sy, layout.sw, layout.sh);
        if (state.wet) {
            ctx.globalAlpha = 0.45;
            ctx.drawImage(state.wet, layout.sx, layout.sy, layout.sw, layout.sh);
            ctx.globalAlpha = 1;
        }
        if (state.clean > 0.35) {
            ctx.fillStyle = 'rgba(255,255,255,' + (state.clean * 0.05) + ')';
            rr(ctx, layout.sx, layout.sy, layout.sw, layout.sh, 16);
            ctx.fill();
        }
    }

    function drawNozzle() {
        if (state.phase !== 'play' && state.phase !== 'celebrate') return;
        var g = ctx,
            x = state.px,
            y = state.py;
        if (!x && !y) {
            x = layout.sx + layout.sw * 0.7;
            y = layout.sy + layout.sh * 0.6;
        }
        // hose from bottom right
        g.strokeStyle = '#2a8fb3';
        g.lineWidth = 10;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(layout.w + 10, layout.h * 0.78);
        g.quadraticCurveTo(layout.w * 0.85, layout.h * 0.9, x + 36, y + 16);
        g.stroke();
        g.strokeStyle = '#3aa8cc';
        g.lineWidth = 6;
        g.stroke();
        // wand
        var ang = Math.atan2(y - (y + 40), x - (x + 50));
        g.save();
        g.translate(x + 18, y + 8);
        g.rotate(-0.6);
        g.fillStyle = '#f4d05a';
        rr(g, 0, -8, 54, 16, 5);
        g.fill();
        g.fillStyle = '#e8eef2';
        rr(g, 48, -11, 22, 22, 6);
        g.fill();
        g.fillStyle = '#666';
        g.fillRect(66, -4, 10, 8);
        // cute face on nozzle
        g.fillStyle = '#333';
        g.beginPath();
        g.arc(58, -3, 1.6, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.arc(58, 5, 1.6, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#333';
        g.lineWidth = 1.2;
        g.beginPath();
        g.arc(62, 1, 3, -0.6, 0.6);
        g.stroke();
        g.restore();
    }

    function emitSpray(dt) {
        if (!state.spray || state.phase !== 'play') return;
        var x = state.px,
            y = state.py;
        var i, n = 8;
        for (i = 0; i < n; i++) {
            particles.push({
                typ: 'drop',
                x: x + rand(-6, 6),
                y: y + rand(-6, 6),
                vx: rand(-40, 80),
                vy: rand(20, 140),
                r: rand(1.2, 2.8),
                life: rand(0.25, 0.55),
                max: 0.55,
                col: 'rgba(200,230,255,0.8)'
            });
        }
        for (i = 0; i < 6; i++) {
            particles.push({
                typ: 'mist',
                x: x + rand(-16, 16),
                y: y + rand(-12, 16),
                vx: rand(-20, 30),
                vy: rand(-30, 10),
                r: rand(6, 16),
                life: rand(0.2, 0.45),
                max: 0.45,
                col: 'rgba(220,235,255,0.35)'
            });
        }
        // rivulets / puddles
        if (Math.random() < 0.15) {
            puddles.push({
                x: x + rand(-10, 10),
                y: y + rand(8, 20),
                rx: rand(8, 18),
                ry: rand(3, 6),
                life: 2,
                a: 0.35
            });
        }
        // erase along path
        var dist = Math.hypot(state.px - state.pox, state.py - state.poy);
        var steps = Math.max(1, Math.ceil(dist / 10));
        for (i = 0; i <= steps; i++) {
            var t = i / steps;
            eraseDirt(lerp(state.pox, state.px, t), lerp(state.poy, state.py, t), 28 + layout.s * 10);
        }
        dripAcc += dt;
        if (dripAcc > 0.16) {
            dripAcc = 0;
            if (Math.random() < 0.5) dripSnd();
            vibrate(8);
        }
    }

    function drawParticles() {
        var g = ctx,
            i, p;
        for (i = 0; i < puddles.length; i++) {
            p = puddles[i];
            g.fillStyle = 'rgba(140,190,230,' + (p.a * (p.life / 2)) + ')';
            g.beginPath();
            g.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
            g.fill();
        }
        for (i = 0; i < particles.length; i++) {
            p = particles[i];
            var a = p.life / (p.max || 0.5);
            if (p.typ === 'mist') {
                g.fillStyle = 'rgba(220,235,255,' + (0.28 * a) + ')';
                g.beginPath();
                g.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                g.fill();
            } else {
                g.fillStyle = 'rgba(200,230,255,' + (0.85 * a) + ')';
                g.beginPath();
                g.ellipse(p.x, p.y, p.r, p.r * 1.6, 0, 0, Math.PI * 2);
                g.fill();
                g.fillStyle = 'rgba(255,255,255,' + (0.5 * a) + ')';
                g.beginPath();
                g.arc(p.x - 0.5, p.y - 1, p.r * 0.3, 0, Math.PI * 2);
                g.fill();
            }
        }
        for (i = 0; i < sparkles.length; i++) {
            p = sparkles[i];
            g.save();
            g.translate(p.x, p.y);
            g.rotate(p.rot);
            g.fillStyle = 'rgba(255,255,230,' + p.life + ')';
            g.beginPath();
            for (var k = 0; k < 4; k++) {
                var a1 = k * Math.PI / 2,
                    a2 = a1 + Math.PI / 4;
                g.lineTo(Math.cos(a1) * p.r, Math.sin(a1) * p.r);
                g.lineTo(Math.cos(a2) * p.r * 0.35, Math.sin(a2) * p.r * 0.35);
            }
            g.closePath();
            g.fill();
            g.restore();
        }
        for (i = 0; i < confetti.length; i++) {
            p = confetti[i];
            g.save();
            g.translate(p.x, p.y);
            g.rotate(p.rot);
            g.fillStyle = p.col;
            g.globalAlpha = clamp(p.life, 0, 1);
            g.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
            g.restore();
            g.globalAlpha = 1;
        }
    }

    function drawCat() {
        if (!cat) return;
        var g = ctx,
            x = cat.x,
            y = cat.y,
            s = 1;
        g.save();
        g.translate(x, y);
        // body
        g.fillStyle = '#f3d7a6';
        g.beginPath();
        g.ellipse(0, -18, 22, 16, 0, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.arc(18, -30, 14, 0, Math.PI * 2);
        g.fill();
        // ears
        g.beginPath();
        g.moveTo(10, -38);
        g.lineTo(14, -52);
        g.lineTo(20, -36);
        g.fill();
        g.beginPath();
        g.moveTo(22, -36);
        g.lineTo(30, -50);
        g.lineTo(32, -30);
        g.fill();
        g.fillStyle = '#ffb6c8';
        g.beginPath();
        g.moveTo(13, -38);
        g.lineTo(15, -46);
        g.lineTo(19, -36);
        g.fill();
        // eyes
        g.fillStyle = '#333';
        g.beginPath();
        g.arc(16, -32, 1.8, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.arc(24, -32, 1.8, 0, Math.PI * 2);
        g.fill();
        // tail
        g.strokeStyle = '#f3d7a6';
        g.lineWidth = 6;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(-20, -16);
        g.quadraticCurveTo(-34, -36, -22, -46);
        g.stroke();
        // paws
        g.fillStyle = '#f3d7a6';
        g.beginPath();
        g.ellipse(-10, -4, 6, 5, 0, 0, Math.PI * 2);
        g.fill();
        g.beginPath();
        g.ellipse(8, -4, 6, 5, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
    }

    /* ---------- loop ---------- */
    var lastT = performance.now();

    function tick(ts) {
        var dt = Math.min(0.033, (ts - lastT) / 1000);
        lastT = ts;
        if (state.phase === 'play') {
            state.elapsed = (ts - state.t0) / 1000;
            emitSpray(dt);
            sampleDirt(false);
            if (state.clean >= 1) win();
            else if (state.clean > 0.92 && Math.random() < 0.05) {
                sparkles.push({
                    x: layout.sx + rand(0, layout.sw),
                    y: layout.sy + rand(0, layout.sh),
                    r: rand(4, 8),
                    rot: rand(0, 6),
                    life: 1,
                    vl: 1.2
                });
            }
        } else if (state.phase === 'celebrate') {
            state.celebrateT += dt;
            if (state.celebrateT > 2.1) showResult();
        }
        if (state.hintT > 0) {
            state.hintT -= dt;
            if (state.hintT <= 0) showHint('');
        }
        var i;
        for (i = particles.length - 1; i >= 0; i--) {
            var p = particles[i];
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += 220 * dt;
            p.life -= dt;
            if (p.life <= 0) particles.splice(i, 1);
        }
        for (i = puddles.length - 1; i >= 0; i--) {
            puddles[i].life -= dt;
            puddles[i].rx += 4 * dt;
            if (puddles[i].life <= 0) puddles.splice(i, 1);
        }
        for (i = sparkles.length - 1; i >= 0; i--) {
            sparkles[i].life -= dt * 1.4;
            sparkles[i].rot += dt * 2;
            if (sparkles[i].life <= 0) sparkles.splice(i, 1);
        }
        for (i = confetti.length - 1; i >= 0; i--) {
            var q = confetti[i];
            q.x += q.vx * dt;
            q.y += q.vy * dt;
            q.vy += 180 * dt;
            q.rot += q.vr * dt;
            q.life -= dt;
            if (q.life <= 0 || q.y > layout.h + 20) confetti.splice(i, 1);
        }
        if (cat) {
            cat.x += cat.vx * dt;
            cat.t += dt;
            cat.y = layout.groundY - 6 + Math.sin(cat.t * 10) * 3;
            if (!cat.waved && cat.x > layout.w * 0.45) {
                cat.waved = true;
                meowSnd();
            }
            if (cat.x > layout.w + 80) cat = null;
        }
        if (state.phase === 'play' || state.phase === 'celebrate' || state.phase === 'menu') setUI();

        layoutNow();
        drawBackground();
        drawCleanSurface();
        if (state.phase !== 'menu') {
            if (state.phase !== 'result') {
                drawDirtAndWet();
            } else {
                // fully clean on result? overlay is on top, still draw clean
            }
        } else {
            // preview dirty surface on menu? prettier to show the first dirty surface as backdrop
            if (!state.dirt) initDirt();
            drawDirtAndWet();
        }
        drawParticles();
        drawCat();
        if (state.phase === 'play') drawNozzle();

        requestAnimationFrame(tick);
    }

    window.__TEST = {
        get: function() {
            return {
                phase: state.phase,
                clean: state.clean,
                scene: SCENES[state.scene].id,
                surface: {
                    x: layout.sx,
                    y: layout.sy,
                    w: layout.sw,
                    h: layout.sh
                }
            };
        }
    };

    loadSave();
    sndOn = !!save.snd;
    vibOn = !!save.vib;
    setBestLine();
    layoutNow();
    initDirt();
    setUI();
    requestAnimationFrame(tick);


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
        file: "high-pressure-wash",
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