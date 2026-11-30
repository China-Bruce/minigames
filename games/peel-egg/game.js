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
"嘎～": {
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
"点鸭子，听它「嘎」一声～": {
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
    var KEY = 'stress-peel-egg';

    var SAVE = {
        done: 0,
        perfect: 0,
        rare: 0,
        pidan: 0,
        color: 0,
        gold: 0,
        double: 0,
        snd: 1,
        vib: 1
    };
    var G = {
        phase: 'menu', // menu | crack | peel | reveal | split
        eggType: 'normal',
        cracks: 0,
        need: 10,
        hintT: 0,
        t: 0,
        shake: 0,
        clean: 1,
        piecesOff: 0,
        pieceCount: 0,
        yolkOpen: 0,
        yolkTarget: 0,
        doubleYolk: false,
        chickT: 0,
        tapFlash: 0
    };
    var cracks = []; // {ang, spread}
    var pieces = []; // shell pieces
    var shards = []; // flying bits
    var floaters = [];
    var bowlBits = [];
    var layout = {};
    var drag = null;
    var sndOn = true,
        vibOn = true;
    var master = null;
    var AC = window.AudioContext || window.webkitAudioContext;
    var actx = null,
        last = 0;

    function clamp(v, a, b) {
        return v < a ? a : (v > b ? b : v);
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function rnd(a, b) {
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

    function load() {
        try {
            var s = localStorage.getItem(KEY);
            if (!s) return;
            var o = JSON.parse(s);
            if (o) {
                SAVE.done = +o.done || 0;
                SAVE.perfect = +o.perfect || 0;
                SAVE.rare = +o.rare || 0;
                SAVE.pidan = +o.pidan || 0;
                SAVE.color = +o.color || 0;
                SAVE.gold = +o.gold || 0;
                SAVE.double = +o.double || 0;
                if (o.snd === 0) sndOn = false;
                if (o.vib === 0) vibOn = false;
            }
        } catch (e) {}
    }

    function persist() {
        try {
            localStorage.setItem(KEY, JSON.stringify({
                done: SAVE.done,
                perfect: SAVE.perfect,
                rare: SAVE.rare,
                pidan: SAVE.pidan,
                color: SAVE.color,
                gold: SAVE.gold,
                double: SAVE.double,
                snd: sndOn ? 1 : 0,
                vib: vibOn ? 1 : 0
            }));
        } catch (e) {}
    }

    function vibrate(p) {
        if (!vibOn) return;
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

    function nowA() {
        return actx ? actx.currentTime : 0;
    }

    function envGain(g, t, a, s, hold, rel, peak) {
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + a);
        if (hold > 0) g.gain.setValueAtTime(peak * s, t + a + hold);
        g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
    }

    function noiseBuf(dur) {
        var n = Math.floor(actx.sampleRate * dur);
        var b = actx.createBuffer(1, n, actx.sampleRate);
        var d = b.getChannelData(0);
        for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        return b;
    }

    function playCrack() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var src = actx.createBufferSource();
        src.buffer = noiseBuf(0.12);
        var bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = rnd(1800, 2800);
        bp.Q.value = 1.6;
        var g = actx.createGain();
        envGain(g, t, 0.001, 0.3, 0.015, 0.08, 0.22);
        src.connect(bp);
        bp.connect(g);
        g.connect(master);
        src.start(t);
        src.stop(t + 0.14);
        var o = actx.createOscillator();
        o.type = 'square';
        o.frequency.setValueAtTime(900, t);
        o.frequency.exponentialRampToValueAtTime(200, t + 0.06);
        var og = actx.createGain();
        envGain(og, t, 0.001, 0.3, 0.01, 0.05, 0.06);
        o.connect(og);
        og.connect(master);
        o.start(t);
        o.stop(t + 0.08);
    }

    function playPeel() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var src = actx.createBufferSource();
        src.buffer = noiseBuf(0.25);
        var bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1400, t);
        bp.frequency.exponentialRampToValueAtTime(600, t + 0.2);
        bp.Q.value = 0.8;
        var g = actx.createGain();
        envGain(g, t, 0.005, 0.6, 0.08, 0.12, 0.16);
        src.connect(bp);
        bp.connect(g);
        g.connect(master);
        src.start(t);
        src.stop(t + 0.26);
    }

    function playReveal(kind) {
        if (!sndOn || !actx) return;
        var t = nowA();
        var notes = kind === 'gold' ? [523, 659, 784, 1046] : (kind === 'color' ? [392, 523, 659] : [440, 554, 659]);
        notes.forEach(function(f, i) {
            var o = actx.createOscillator();
            o.type = 'triangle';
            o.frequency.value = f;
            var g = actx.createGain();
            envGain(g, t + i * 0.1, 0.01, 0.6, 0.12, 0.2, 0.14);
            o.connect(g);
            g.connect(master);
            o.start(t + i * 0.1);
            o.stop(t + i * 0.1 + 0.4);
        });
    }

    function playChick() {
        if (!sndOn || !actx) return;
        var t = nowA();
        [880, 988, 880].forEach(function(f, i) {
            var o = actx.createOscillator();
            o.type = 'square';
            o.frequency.value = f;
            var g = actx.createGain();
            envGain(g, t + i * 0.09, 0.005, 0.5, 0.05, 0.08, 0.08);
            o.connect(g);
            g.connect(master);
            o.start(t + i * 0.09);
            o.stop(t + i * 0.09 + 0.2);
        });
    }

    function showHint(text, sec) {
        $('hint').textContent = text;
        $('hint').classList.add('show');
        G.hintT = sec || 2.4;
    }

    function hideHint() {
        $('hint').classList.remove('show');
        G.hintT = 0;
    }

    function ui() {
        $('nDone').textContent = String(SAVE.done);
        $('nPerfect').textContent = String(SAVE.perfect);
        $('nRare').textContent = String(SAVE.rare);
        $('btnSnd').className = 'mini' + (sndOn ? '' : ' off');
        $('btnSnd').textContent = sndOn ? '🔊' : '🔇';
        $('btnVib').className = 'mini' + (vibOn ? '' : ' off');
        $('btnNext').disabled = G.phase === 'menu' || G.phase === 'crack' || G.phase === 'peel';
        var best = $('best');
        if (SAVE.done > 0) best.textContent = T('已剥 ') + SAVE.done + T(' 颗 · 完美 ') + SAVE.perfect + T(' · 皮蛋 ') + SAVE.pidan + T(' · 彩蛋 ') + SAVE.color + T(' · 金蛋 ') + SAVE.gold;
        else best.textContent = '';
    }

    function resize() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var w = stage.clientWidth,
            h = stage.clientHeight;
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
        cv.style.width = w + 'px';
        cv.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        layout.w = w;
        layout.h = h;
        var topPad = 70,
            botPad = 90;
        var availH = Math.max(240, h - topPad - botPad);
        layout.ex = w * 0.48;
        layout.ey = topPad + availH * 0.52;
        layout.erx = Math.min(w * 0.2, availH * 0.22, 110);
        layout.ery = layout.erx * 1.28;
        layout.bowlX = Math.min(w - 70, layout.ex + layout.erx + Math.max(70, w * 0.14));
        layout.bowlY = layout.ey + layout.ery * 0.35;
        layout.boardW = Math.min(w * 0.7, layout.erx * 5);
        layout.boardH = Math.min(availH * 0.55, layout.ery * 2.6);
        layout.boardX = (w - layout.boardW) / 2;
        layout.boardY = layout.ey - layout.boardH * 0.45;
    }

    function pickType(force) {
        if (force) return force;
        var r = Math.random();
        if (r < 0.05) return 'gold';
        if (r < 0.12) return 'pidan';
        if (r < 0.22) return 'color';
        if (r < 0.28) return 'chick';
        return 'normal';
    }

    function shellColor() {
        if (G.eggType === 'gold') return {
            a: '#f0d56a',
            b: '#d4a017',
            speck: '#c49210'
        };
        if (G.eggType === 'color') return {
            a: '#f4e8ff',
            b: '#e0c8f4',
            speck: '#c090e0'
        };
        if (G.eggType === 'pidan') return {
            a: '#d8d0b8',
            b: '#c0b090',
            speck: '#8a7a58'
        };
        return {
            a: '#f3e2b8',
            b: '#e2c88a',
            speck: '#c8a868'
        };
    }

    function resetEgg(type) {
        G.eggType = pickType(type);
        G.phase = 'crack';
        G.cracks = 0;
        G.need = 10;
        G.clean = 1;
        G.piecesOff = 0;
        G.yolkOpen = 0;
        G.yolkTarget = 0;
        G.doubleYolk = Math.random() < 0.18;
        G.chickT = 0;
        G.shake = 0;
        cracks = [];
        pieces = [];
        shards = [];
        drag = null;
        showHint(T('围着鸡蛋敲一圈，磕出裂纹～'), 2.6);
        ui();
    }

    function startPlay() {
        initAudio();
        $('start').classList.remove('show');
        resetEgg();
    }

    function eggPoint(ang, rx, ry) {
        rx = rx == null ? layout.erx : rx;
        ry = ry == null ? layout.ery : ry;
        return {
            x: layout.ex + Math.cos(ang) * rx,
            y: layout.ey + Math.sin(ang) * ry
        };
    }

    function onEgg(x, y, pad) {
        var dx = (x - layout.ex) / (layout.erx + (pad || 8));
        var dy = (y - layout.ey) / (layout.ery + (pad || 8));
        return dx * dx + dy * dy <= 1;
    }

    function angOf(x, y) {
        return Math.atan2(y - layout.ey, x - layout.ex);
    }

    function addCrack(ang) {
        // reject if too close to existing
        for (var i = 0; i < cracks.length; i++) {
            var d = Math.abs(Math.atan2(Math.sin(ang - cracks[i].ang), Math.cos(ang - cracks[i].ang)));
            if (d < 0.28) {
                cracks[i].spread = Math.min(1, cracks[i].spread + 0.25);
                return false;
            }
        }
        var branches = [];
        var n = 2 + (Math.random() * 3) | 0;
        for (i = 0; i < n; i++) {
            branches.push({
                da: rnd(-0.25, 0.25),
                len: rnd(0.35, 0.85),
                jag: rnd(0.02, 0.08)
            });
        }
        cracks.push({
            ang: ang,
            spread: 0.4,
            branches: branches
        });
        G.cracks = cracks.length;
        playCrack();
        vibrate(14);
        G.shake = 0.35;
        G.tapFlash = 1;
        if (G.cracks >= G.need) beginPeel();
        else if (G.cracks === 1) showHint(T('继续围着敲，连成一圈'), 2);
        else if (G.cracks === 5) showHint(T('还差一半裂纹～'), 1.6);
        return true;
    }

    function beginPeel() {
        G.phase = 'peel';
        // generate 6-8 wedge pieces with jagged edges
        var n = 7;
        var offset = rnd(0, Math.PI * 2);
        pieces = [];
        for (var i = 0; i < n; i++) {
            var a0 = offset + (i / n) * Math.PI * 2;
            var a1 = offset + ((i + 1) / n) * Math.PI * 2;
            var pts = [];
            var steps = 8;
            // outer arc jagged
            for (var s = 0; s <= steps; s++) {
                var t = s / steps;
                var a = a0 + (a1 - a0) * t;
                var j = 1 + Math.sin(s * 2.7 + i) * 0.04;
                pts.push({
                    a: a,
                    r: j,
                    inner: false
                });
            }
            // inner (near middle but not to center - eggshell pieces)
            pts.push({
                a: a1,
                r: 0.62,
                inner: true
            });
            pts.push({
                a: (a0 + a1) / 2,
                r: 0.52,
                inner: true
            });
            pts.push({
                a: a0,
                r: 0.62,
                inner: true
            });
            var mid = (a0 + a1) / 2;
            pieces.push({
                a0: a0,
                a1: a1,
                mid: mid,
                pts: pts,
                off: false,
                x: 0,
                y: 0,
                rot: 0,
                vx: 0,
                vy: 0,
                rv: 0,
                hold: 0
            });
        }
        G.pieceCount = pieces.length;
        showHint(T('按住蛋壳往外拖，整片剥下来'), 2.6);
    }

    function hitPiece(x, y) {
        if (!onEgg(x, y, 16)) return null;
        var ang = angOf(x, y);
        var best = null,
            bd = 1e9;
        for (var i = 0; i < pieces.length; i++) {
            var p = pieces[i];
            if (p.off) continue;
            var d0 = Math.atan2(Math.sin(ang - p.a0), Math.cos(ang - p.a0));
            var span = Math.atan2(Math.sin(p.a1 - p.a0), Math.cos(p.a1 - p.a0));
            if (d0 >= -0.15 && d0 <= span + 0.15) {
                var dd = Math.abs(d0 - span / 2);
                if (dd < bd) {
                    bd = dd;
                    best = p;
                }
            }
        }
        return best;
    }

    function peelOff(p, vx, vy) {
        if (p.off) return;
        p.off = true;
        p.x = layout.ex;
        p.y = layout.ey;
        var midp = eggPoint(p.mid);
        var ox = midp.x - layout.ex,
            oy = midp.y - layout.ey;
        var len = Math.sqrt(ox * ox + oy * oy) + 0.1;
        p.vx = (vx || 0) + ox / len * rnd(160, 300) + rnd(-40, 40);
        p.vy = (vy || 0) + oy / len * rnd(40, 140) + rnd(80, 180);
        p.rv = rnd(-4, 4);
        G.piecesOff++;
        playPeel();
        vibrate(12);
        // leftover crumbs if piece is "messy" — we treat large pieces as clean
        var span = Math.abs(p.a1 - p.a0);
        if (span < 0.6) G.clean -= 0.08;
        addBowlBit(p);
        if (G.piecesOff >= G.pieceCount) finishPeel();
        else if (G.piecesOff === 1) showHint(T('真解压！继续剥完它'), 1.8);
    }

    function addBowlBit(p) {
        bowlBits.push({
            a0: p.a0,
            a1: p.a1,
            pts: p.pts,
            x: layout.bowlX + rnd(-12, 12),
            y: layout.bowlY - 8,
            rot: rnd(-1, 1),
            t: 0
        });
    }

    function finishPeel() {
        G.phase = 'reveal';
        var perfect = G.clean > 0.85 && G.pieceCount <= 8;
        SAVE.done++;
        if (perfect) SAVE.perfect++;
        if (G.eggType !== 'normal' && G.eggType !== 'chick') {
            SAVE.rare++;
            if (G.eggType === 'pidan') SAVE.pidan++;
            if (G.eggType === 'color') SAVE.color++;
            if (G.eggType === 'gold') SAVE.gold++;
        }
        persist();
        playReveal(G.eggType);
        vibrate([15, 30, 15]);
        var name = {
            normal: T('光滑蛋白！'),
            pidan: T('皮蛋！'),
            color: T('彩绘蛋！'),
            gold: T('金蛋！！'),
            chick: T('咦，有动静…')
        } [G.eggType] || T('剥好啦');
        if (perfect && G.eggType === 'normal') name = T('完美剥壳！');
        showHint(name + T('  点一下蛋可以掰开'), 3);
        if (G.eggType === 'chick') {
            G.chickT = 0.01;
            playChick();
        }
        ui();
    }

    function splitEgg() {
        if (G.phase !== 'reveal' && G.phase !== 'split') return;
        G.phase = 'split';
        G.yolkTarget = 1;
        if (G.doubleYolk) {
            SAVE.double++;
            persist();
            showHint(T('双黄！今天运气不错'), 2.4);
        } else showHint(T('金黄的蛋黄～'), 1.8);
        playPeel();
        ui();
    }

    function nextEgg() {
        initAudio();
        resetEgg();
    }

    function onDown(e) {
        if (G.phase === 'menu') return;
        initAudio();
        var r = cv.getBoundingClientRect();
        var x = e.clientX - r.left,
            y = e.clientY - r.top;
        if (G.phase === 'crack') {
            if (onEgg(x, y, 20)) addCrack(angOf(x, y));
            return;
        }
        if (G.phase === 'peel') {
            var p = hitPiece(x, y);
            if (p) {
                drag = {
                    p: p,
                    x: x,
                    y: y,
                    moved: false
                };
                try {
                    cv.setPointerCapture(e.pointerId);
                } catch (err) {}
            }
            return;
        }
        if (G.phase === 'reveal' || G.phase === 'split') {
            if (onEgg(x, y, 10)) {
                if (G.eggType === 'chick' && G.chickT >= 0) {
                    G.chickT = Math.max(G.chickT, 0.2);
                    playChick();
                    showHint(T('唧唧，一只玩具小鸡'), 2);
                } else splitEgg();
            }
        }
    }

    function onMove(e) {
        if (!drag) return;
        var r = cv.getBoundingClientRect();
        var x = e.clientX - r.left,
            y = e.clientY - r.top;
        var dx = x - drag.x,
            dy = y - drag.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > 6) drag.moved = true;
        drag.p.hold = Math.min(1, dist / 40);
        drag.p.x = dx;
        drag.p.y = dy;
        // if pulled outward enough, peel off
        var mid = eggPoint(drag.p.mid);
        var ox = mid.x - layout.ex,
            oy = mid.y - layout.ey;
        var outward = (dx * ox + dy * oy) / (Math.sqrt(ox * ox + oy * oy) + 0.1);
        if (outward > 36 || dist > 70) {
            peelOff(drag.p, dx * 4, dy * 4);
            drag = null;
        }
    }

    function onUp(e) {
        if (drag) {
            if (!drag.moved && drag.p) {
                // tap also starts loosening — second tap peels a bit; give a nudge
                var mid = eggPoint(drag.p.mid);
                peelOff(drag.p, (mid.x - layout.ex) * 2, (mid.y - layout.ey) * 2 + 20);
            } else if (drag.p && !drag.p.off) {
                drag.p.hold = 0;
                drag.p.x = 0;
                drag.p.y = 0;
            }
        }
        drag = null;
    }

    function addFloater(x, y, text, color) {
        floaters.push({
            x: x,
            y: y,
            text: text,
            color: color || '#5a3a22',
            t: 0,
            life: 0.9
        });
    }

    function step(dt) {
        G.shake = Math.max(0, G.shake - dt * 3);
        G.tapFlash = Math.max(0, G.tapFlash - dt * 4);
        G.yolkOpen = lerp(G.yolkOpen, G.yolkTarget, 1 - Math.pow(0.0008, dt));
        if (G.chickT > 0) G.chickT += dt;
        var floorY = layout.boardY + layout.boardH - layout.ery * 0.25;
        for (var i = 0; i < pieces.length; i++) {
            var p = pieces[i];
            if (!p.off) continue;
            p.vy += 520 * dt;
            p.x += (p.vx || 0) * dt;
            p.y += p.vy * dt;
            p.rot += p.rv * dt;
            if (p.y > floorY) {
                p.y = floorY;
                p.vy *= -0.15;
                p.vx *= 0.55;
                p.rv *= 0.6;
                if (Math.abs(p.vy) < 40) p.vy = 0;
            }
            p.x = clamp(p.x, layout.boardX + 30, layout.boardX + layout.boardW - 30);
        }
        for (i = floaters.length - 1; i >= 0; i--) {
            floaters[i].t += dt;
            floaters[i].y -= 28 * dt;
            if (floaters[i].t > floaters[i].life) floaters.splice(i, 1);
        }
        if (G.hintT > 0) {
            G.hintT -= dt;
            if (G.hintT <= 0) hideHint();
        }
    }

    function drawBg() {
        var c = ctx,
            w = layout.w,
            h = layout.h;
        var g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, '#f7ead4');
        g.addColorStop(1, '#e6d0b0');
        c.fillStyle = g;
        c.fillRect(0, 0, w, h);
        // table
        c.fillStyle = '#c9955a';
        c.fillRect(0, layout.boardY + layout.boardH * 0.7, w, h);
        c.fillStyle = '#d4a574';
        c.fillRect(0, layout.boardY + layout.boardH * 0.7, w, 16);
        // wood grain
        c.strokeStyle = 'rgba(120,70,30,.12)';
        c.lineWidth = 2;
        for (var y = layout.boardY + layout.boardH * 0.7 + 24; y < h; y += 18) {
            c.beginPath();
            c.moveTo(0, y + Math.sin(y) * 2);
            c.lineTo(w, y);
            c.stroke();
        }
        // board
        c.save();
        var bx = layout.boardX,
            by = layout.boardY,
            bw = layout.boardW,
            bh = layout.boardH;
        c.fillStyle = 'rgba(0,0,0,.12)';
        rr(c, bx + 6, by + 10, bw, bh, 18);
        c.fill();
        var bg = c.createLinearGradient(bx, by, bx + bw, by + bh);
        bg.addColorStop(0, '#f0d8b0');
        bg.addColorStop(1, '#d8b07a');
        c.fillStyle = bg;
        rr(c, bx, by, bw, bh, 18);
        c.fill();
        c.strokeStyle = '#c9a06a';
        c.lineWidth = 3;
        c.stroke();
        c.restore();
    }

    function drawBowl() {
        var c = ctx,
            x = layout.bowlX,
            y = layout.bowlY;
        c.fillStyle = 'rgba(0,0,0,.1)';
        c.beginPath();
        c.ellipse(x, y + 26, 44, 8, 0, 0, Math.PI * 2);
        c.fill();
        var g = c.createLinearGradient(x, y - 20, x, y + 28);
        g.addColorStop(0, '#f8f4ee');
        g.addColorStop(1, '#d8c8b4');
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(x - 40, y - 6);
        c.quadraticCurveTo(x - 46, y + 24, x, y + 28);
        c.quadraticCurveTo(x + 46, y + 24, x + 40, y - 6);
        c.closePath();
        c.fill();
        c.strokeStyle = '#c8b8a4';
        c.lineWidth = 2;
        c.stroke();
        var col = shellColor();
        for (var i = 0; i < bowlBits.length; i++) {
            var b = bowlBits[i];
            c.save();
            c.translate(b.x, b.y - 10 - (i % 3) * 3);
            c.rotate(b.rot + i * 0.3);
            c.fillStyle = col.a;
            c.beginPath();
            c.moveTo(-10, 0);
            c.quadraticCurveTo(0, -8, 10, 2);
            c.quadraticCurveTo(0, 8, -10, 0);
            c.fill();
            c.strokeStyle = 'rgba(80,50,20,.2)';
            c.lineWidth = 1;
            c.stroke();
            c.restore();
        }
        c.fillStyle = '#5a3a22';
        c.font = 'bold 12px sans-serif';
        c.textAlign = 'center';
        c.fillText(T('蛋壳'), x, y + 48);
    }

    function eggPath(c, rx, ry) {
        c.beginPath();
        c.ellipse(layout.ex, layout.ey, rx, ry, 0, 0, Math.PI * 2);
    }

    function fillEggBody(c, ex, ey, rx, ry) {
        if (G.eggType === 'pidan') {
            var g = c.createRadialGradient(ex - rx * 0.2, ey - ry * 0.2, 8, ex, ey, ry);
            g.addColorStop(0, '#5a6a48');
            g.addColorStop(0.5, '#2a3828');
            g.addColorStop(1, '#1a2418');
            c.fillStyle = g;
        } else if (G.eggType === 'color') {
            var g2 = c.createRadialGradient(ex - 10, ey - 16, 8, ex, ey, ry);
            g2.addColorStop(0, '#fff');
            g2.addColorStop(1, '#f0e8ff');
            c.fillStyle = g2;
        } else if (G.eggType === 'gold') {
            var g3 = c.createRadialGradient(ex - 16, ey - 20, 6, ex, ey, ry);
            g3.addColorStop(0, '#fff3b0');
            g3.addColorStop(0.4, '#f0d056');
            g3.addColorStop(1, '#c49210');
            c.fillStyle = g3;
        } else {
            var g4 = c.createRadialGradient(ex - 16, ey - 22, 6, ex, ey, ry);
            g4.addColorStop(0, '#ffffff');
            g4.addColorStop(0.6, '#f6f1e6');
            g4.addColorStop(1, '#e6dcc8');
            c.fillStyle = g4;
        }
    }

    function decorateEgg(c, ex, ey, rx, ry) {
        var i;
        if (G.eggType === 'pidan') {
            c.strokeStyle = 'rgba(180,200,160,.35)';
            c.lineWidth = 1.2;
            for (i = 0; i < 8; i++) {
                var a = i * 0.8 + 0.3;
                var px = ex + Math.cos(a) * rx * 0.45,
                    py = ey + Math.sin(a) * ry * 0.5;
                c.beginPath();
                for (var s = 0; s < 5; s++) {
                    var ang = s / 5 * Math.PI * 2;
                    c.lineTo(px + Math.cos(ang) * 10, py + Math.sin(ang) * 10);
                    c.lineTo(px + Math.cos(ang + 0.4) * 18, py + Math.sin(ang + 0.4) * 18);
                }
                c.closePath();
                c.stroke();
            }
        } else if (G.eggType === 'color') {
            var pal = ['#ff6b8a', '#ffd166', '#6ecb63', '#5aa8ff', '#c084fc'];
            for (i = 0; i < 6; i++) {
                c.fillStyle = pal[i % pal.length];
                c.beginPath();
                c.arc(ex + Math.cos(i * 1.1) * rx * 0.45, ey + Math.sin(i * 1.3) * ry * 0.4, 10 + i * 1.2, 0, Math.PI * 2);
                c.fill();
            }
        } else if (G.eggType === 'gold') {
            c.fillStyle = 'rgba(255,255,220,.5)';
            c.beginPath();
            c.ellipse(ex - rx * 0.25, ey - ry * 0.3, rx * 0.25, ry * 0.16, -0.5, 0, Math.PI * 2);
            c.fill();
        } else {
            c.fillStyle = 'rgba(255,255,255,.7)';
            c.beginPath();
            c.ellipse(ex - rx * 0.28, ey - ry * 0.32, rx * 0.22, ry * 0.14, -0.5, 0, Math.PI * 2);
            c.fill();
        }
    }

    function drawInnerEgg() {
        var c = ctx;
        var ex = layout.ex,
            ey = layout.ey,
            rx = layout.erx * 0.92,
            ry = layout.ery * 0.92;
        if (G.yolkOpen > 0.05) {
            var open = G.yolkOpen * rx * 0.55;

            function half(sign) {
                var hx = ex + sign * (rx * 0.15 + open);
                c.save();
                c.translate(hx, ey);
                c.rotate(sign * 0.12 * G.yolkOpen);
                // outer shell/white of this half
                c.save();
                c.beginPath();
                c.ellipse(-sign * rx * 0.05, 0, rx, ry, 0, 0, Math.PI * 2);
                c.clip();
                c.beginPath();
                if (sign < 0) c.rect(-rx - 4, -ry - 4, rx + 4, ry * 2 + 8);
                else c.rect(0, -ry - 4, rx + 4, ry * 2 + 8);
                c.clip();
                fillEggBody(c, -sign * rx * 0.05, 0, rx, ry);
                c.beginPath();
                c.ellipse(-sign * rx * 0.05, 0, rx, ry, 0, 0, Math.PI * 2);
                c.fill();
                decorateEgg(c, -sign * rx * 0.05, 0, rx, ry);
                c.restore();
                // cut face
                var face = c.createRadialGradient(-sign * 4, 0, 4, 0, 0, ry);
                face.addColorStop(0, '#fffdf6');
                face.addColorStop(1, '#efe6d4');
                if (G.eggType === 'pidan') {
                    face = c.createRadialGradient(0, 0, 4, 0, 0, ry);
                    face.addColorStop(0, '#3a4a30');
                    face.addColorStop(1, '#1a2418');
                }
                if (G.eggType === 'gold') {
                    face = c.createRadialGradient(0, 0, 4, 0, 0, ry);
                    face.addColorStop(0, '#ffe98a');
                    face.addColorStop(1, '#d4a017');
                }
                c.fillStyle = face;
                c.beginPath();
                c.ellipse(0, 0, rx * 0.22, ry * 0.92, 0, 0, Math.PI * 2);
                c.fill();
                c.strokeStyle = 'rgba(80,50,20,.15)';
                c.lineWidth = 1;
                c.stroke();
                // yolk on the cut face
                var yk = G.eggType === 'pidan' ? '#d8c86a' : (G.eggType === 'gold' ? '#fff0a0' : '#f0c020');
                var yk2 = G.eggType === 'pidan' ? '#6a5a20' : '#f8dc4a';
                var yx = sign * 2,
                    yy = 6;
                if (!(G.doubleYolk && sign > 0)) {
                    c.fillStyle = yk;
                    c.beginPath();
                    c.ellipse(yx, yy, rx * 0.28, ry * 0.26, 0, 0, Math.PI * 2);
                    c.fill();
                    c.fillStyle = yk2;
                    c.beginPath();
                    c.ellipse(yx - 3, yy - 4, rx * 0.12, ry * 0.11, 0, 0, Math.PI * 2);
                    c.fill();
                } else {
                    c.fillStyle = yk;
                    c.beginPath();
                    c.ellipse(-6, -8, rx * 0.22, ry * 0.2, 0, 0, Math.PI * 2);
                    c.fill();
                    c.beginPath();
                    c.ellipse(8, 12, rx * 0.22, ry * 0.2, 0, 0, Math.PI * 2);
                    c.fill();
                    c.fillStyle = yk2;
                    c.beginPath();
                    c.ellipse(-8, -11, rx * 0.08, ry * 0.07, 0, 0, Math.PI * 2);
                    c.fill();
                    c.beginPath();
                    c.ellipse(6, 9, rx * 0.08, ry * 0.07, 0, 0, Math.PI * 2);
                    c.fill();
                }
                c.restore();
            }
            half(-1);
            half(1);
            if ((G.eggType === 'chick' && (G.phase === 'reveal' || G.phase === 'split')) || G.chickT > 0) {
                var peek = clamp((G.chickT || 0) / 0.8, 0, 1);
                var cx = ex,
                    cy = ey - ry * 0.15 - peek * 10;
                c.fillStyle = '#ffd24a';
                c.beginPath();
                c.arc(cx, cy, 16, 0, Math.PI * 2);
                c.fill();
                c.fillStyle = '#f08a20';
                c.beginPath();
                c.moveTo(cx, cy + 2);
                c.lineTo(cx + 10, cy + 6);
                c.lineTo(cx, cy + 8);
                c.closePath();
                c.fill();
                c.fillStyle = '#222';
                c.beginPath();
                c.arc(cx - 5, cy - 3, 2, 0, Math.PI * 2);
                c.arc(cx + 5, cy - 3, 2, 0, Math.PI * 2);
                c.fill();
            }
            return;
        }
        if (G.eggType === 'pidan') {
            var g = c.createRadialGradient(ex - rx * 0.2, ey - ry * 0.2, 8, ex, ey, ry);
            g.addColorStop(0, '#5a6a48');
            g.addColorStop(0.5, '#2a3828');
            g.addColorStop(1, '#1a2418');
            c.fillStyle = g;
            eggPath(c, rx, ry);
            c.fill();
            // pine patterns
            c.strokeStyle = 'rgba(180,200,160,.35)';
            c.lineWidth = 1.2;
            for (var i = 0; i < 8; i++) {
                var a = i * 0.8 + 0.3;
                var px = ex + Math.cos(a) * rx * 0.45,
                    py = ey + Math.sin(a) * ry * 0.5;
                c.beginPath();
                for (var s = 0; s < 5; s++) {
                    var ang = s / 5 * Math.PI * 2;
                    var r1 = 10,
                        r2 = 18;
                    c.lineTo(px + Math.cos(ang) * r1, py + Math.sin(ang) * r1);
                    c.lineTo(px + Math.cos(ang + 0.4) * r2, py + Math.sin(ang + 0.4) * r2);
                }
                c.closePath();
                c.stroke();
            }
        } else if (G.eggType === 'color') {
            var g2 = c.createRadialGradient(ex - 10, ey - 16, 8, ex, ey, ry);
            g2.addColorStop(0, '#fff');
            g2.addColorStop(1, '#f0e8ff');
            c.fillStyle = g2;
            eggPath(c, rx, ry);
            c.fill();
            var pal = ['#ff6b8a', '#ffd166', '#6ecb63', '#5aa8ff', '#c084fc'];
            for (i = 0; i < 6; i++) {
                c.fillStyle = pal[i % pal.length];
                c.beginPath();
                c.arc(ex + Math.cos(i * 1.1) * rx * 0.45, ey + Math.sin(i * 1.3) * ry * 0.4, 10 + i * 1.2, 0, Math.PI * 2);
                c.fill();
            }
            c.strokeStyle = pal[0];
            c.lineWidth = 3;
            c.beginPath();
            c.moveTo(ex - rx * 0.5, ey);
            c.quadraticCurveTo(ex, ey - 20, ex + rx * 0.5, ey + 8);
            c.stroke();
        } else if (G.eggType === 'gold') {
            var g3 = c.createRadialGradient(ex - 16, ey - 20, 6, ex, ey, ry);
            g3.addColorStop(0, '#fff3b0');
            g3.addColorStop(0.4, '#f0d056');
            g3.addColorStop(1, '#c49210');
            c.fillStyle = g3;
            eggPath(c, rx, ry);
            c.fill();
            c.fillStyle = 'rgba(255,255,220,.5)';
            c.beginPath();
            c.ellipse(ex - rx * 0.25, ey - ry * 0.3, rx * 0.25, ry * 0.16, -0.5, 0, Math.PI * 2);
            c.fill();
        } else {
            var g4 = c.createRadialGradient(ex - 16, ey - 22, 6, ex, ey, ry);
            g4.addColorStop(0, '#ffffff');
            g4.addColorStop(0.6, '#f6f1e6');
            g4.addColorStop(1, '#e6dcc8');
            c.fillStyle = g4;
            eggPath(c, rx, ry);
            c.fill();
            c.fillStyle = 'rgba(255,255,255,.7)';
            c.beginPath();
            c.ellipse(ex - rx * 0.28, ey - ry * 0.32, rx * 0.22, ry * 0.14, -0.5, 0, Math.PI * 2);
            c.fill();
        }

        if (G.phase === 'split' || G.yolkOpen > 0.05) {
            var open = G.yolkOpen * rx * 0.85;
            // yolk in the gap
            c.fillStyle = G.eggType === 'pidan' ? '#d8c86a' : '#f0c020';
            c.beginPath();
            c.ellipse(ex, ey + 8, rx * 0.38, ry * 0.34, 0, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = G.eggType === 'pidan' ? '#6a5a20' : '#f8dc4a';
            c.beginPath();
            c.ellipse(ex - 4, ey + 2, rx * 0.18, ry * 0.16, 0, 0, Math.PI * 2);
            c.fill();
            if (G.doubleYolk) {
                c.fillStyle = G.eggType === 'pidan' ? '#d8c86a' : '#f0c020';
                c.beginPath();
                c.ellipse(ex + rx * 0.28, ey + 12, rx * 0.26, ry * 0.22, 0, 0, Math.PI * 2);
                c.fill();
                c.fillStyle = G.eggType === 'pidan' ? '#6a5a20' : '#f8dc4a';
                c.beginPath();
                c.ellipse(ex + rx * 0.24, ey + 6, rx * 0.1, ry * 0.09, 0, 0, Math.PI * 2);
                c.fill();
            }
        }
        if ((G.eggType === 'chick' && (G.phase === 'reveal' || G.phase === 'split')) || G.chickT > 0) {
            var peek = clamp((G.chickT || 0) / 0.8, 0, 1);
            var cx = ex,
                cy = ey - ry * 0.15 - peek * 10;
            c.fillStyle = '#ffd24a';
            c.beginPath();
            c.arc(cx, cy, 16, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#f08a20';
            c.beginPath();
            c.moveTo(cx, cy + 2);
            c.lineTo(cx + 10, cy + 6);
            c.lineTo(cx, cy + 8);
            c.closePath();
            c.fill();
            c.fillStyle = '#222';
            c.beginPath();
            c.arc(cx - 5, cy - 3, 2, 0, Math.PI * 2);
            c.arc(cx + 5, cy - 3, 2, 0, Math.PI * 2);
            c.fill();
        }
    }

    function drawShellPiece(p, attached) {
        var c = ctx;
        var col = shellColor();
        c.save();
        if (!attached && p.off) {
            var mid = eggPoint(p.mid);
            c.translate(mid.x + (p.x || 0) * 0.02 + (p.off ? (p.x - layout.ex) : 0), mid.y + (p.off ? (p.y - layout.ey) : 0));
            // wait, p.x when off is absolute after I set p.x = layout.ex then added vx*dt. Messy.
        }
        // Better approach: for attached pieces, draw in egg space with optional hold offset
        // for off pieces, translate to p.x, p.y and rotate
        c.restore();
        c.save();
        if (p.off) {
            c.translate(p.x, p.y);
            c.rotate(p.rot);
            c.translate(-layout.ex, -layout.ey);
        } else if (p.hold) {
            c.translate(p.x * 0.4 || 0, p.y * 0.4 || 0);
        }
        c.beginPath();
        for (var i = 0; i < p.pts.length; i++) {
            var pt = p.pts[i];
            var px = layout.ex + Math.cos(pt.a) * layout.erx * pt.r;
            var py = layout.ey + Math.sin(pt.a) * layout.ery * pt.r;
            if (i === 0) c.moveTo(px, py);
            else c.lineTo(px, py);
        }
        c.closePath();
        var g = c.createLinearGradient(layout.ex - layout.erx, layout.ey, layout.ex + layout.erx, layout.ey);
        g.addColorStop(0, col.a);
        g.addColorStop(1, col.b);
        c.fillStyle = g;
        c.fill();
        c.strokeStyle = 'rgba(80,50,20,.28)';
        c.lineWidth = 1.2;
        c.stroke();
        // inner membrane edge
        c.strokeStyle = 'rgba(255,255,255,.5)';
        c.lineWidth = 1;
        c.stroke();
        if (G.eggType === 'color' && !p.off) {
            c.fillStyle = 'rgba(255,107,138,.5)';
            var m = eggPoint(p.mid, layout.erx * 0.7, layout.ery * 0.7);
            c.beginPath();
            c.arc(m.x, m.y, 6, 0, Math.PI * 2);
            c.fill();
        }
        c.restore();
    }

    function drawWholeShell() {
        var c = ctx;
        var col = shellColor();
        var ex = layout.ex,
            ey = layout.ey;
        var g = c.createRadialGradient(ex - 18, ey - 24, 8, ex, ey, layout.ery);
        g.addColorStop(0, '#fff8e8');
        g.addColorStop(0.35, col.a);
        g.addColorStop(1, col.b);
        c.fillStyle = g;
        eggPath(c, layout.erx, layout.ery);
        c.fill();
        c.strokeStyle = 'rgba(80,50,20,.2)';
        c.lineWidth = 2;
        c.stroke();
        // speckles
        c.fillStyle = col.speck;
        c.globalAlpha = 0.35;
        for (var i = 0; i < 18; i++) {
            var a = i * 1.7,
                rr2 = 0.2 + (i * 0.037) % 0.7;
            c.beginPath();
            c.ellipse(ex + Math.cos(a) * layout.erx * rr2, ey + Math.sin(a * 1.3) * layout.ery * rr2, 1.6, 1.1, a, 0, Math.PI * 2);
            c.fill();
        }
        c.globalAlpha = 1;
        // highlight
        c.fillStyle = 'rgba(255,255,255,.5)';
        c.beginPath();
        c.ellipse(ex - layout.erx * 0.3, ey - layout.ery * 0.35, layout.erx * 0.22, layout.ery * 0.12, -0.5, 0, Math.PI * 2);
        c.fill();
        // cracks
        c.strokeStyle = 'rgba(60,40,20,.7)';
        for (i = 0; i < cracks.length; i++) {
            var cr = cracks[i];
            for (var b = 0; b < cr.branches.length; b++) {
                var br = cr.branches[b];
                c.lineWidth = 1.2 + cr.spread;
                c.beginPath();
                var p0 = eggPoint(cr.ang + br.da * 0.2, layout.erx * 0.98, layout.ery * 0.98);
                c.moveTo(p0.x, p0.y);
                var steps = 6;
                for (var s = 1; s <= steps; s++) {
                    var t = s / steps * br.len * cr.spread * 1.4;
                    t = Math.min(0.95, t);
                    var ang = cr.ang + br.da * t + Math.sin(s * 2.2) * br.jag;
                    var inward = 1 - t * 0.75;
                    var p1 = eggPoint(ang, layout.erx * inward, layout.ery * inward);
                    c.lineTo(p1.x, p1.y);
                }
                c.stroke();
            }
        }
    }

    function drawEggShadow() {
        var c = ctx;
        c.fillStyle = 'rgba(80,50,20,.18)';
        c.beginPath();
        c.ellipse(layout.ex + 4, layout.ey + layout.ery * 0.85, layout.erx * 0.85, layout.ery * 0.18, 0, 0, Math.PI * 2);
        c.fill();
    }

    function draw() {
        drawBg();
        drawBowl();
        var shx = G.shake ? Math.sin(G.t * 50) * G.shake * 4 : 0;
        ctx.save();
        ctx.translate(shx, 0);
        drawEggShadow();
        if (G.phase === 'crack') {
            drawWholeShell();
        } else {
            drawInnerEgg();
            // remaining attached pieces
            for (var i = 0; i < pieces.length; i++)
                if (!pieces[i].off) drawShellPiece(pieces[i], true);
        }
        ctx.restore();
        // flying pieces (no shake)
        for (i = 0; i < pieces.length; i++)
            if (pieces[i].off) drawShellPiece(pieces[i], false);

        if (floaters.length) {
            ctx.textAlign = 'center';
            for (i = 0; i < floaters.length; i++) {
                var f = floaters[i];
                ctx.globalAlpha = 1 - f.t / f.life;
                ctx.font = 'bold 16px sans-serif';
                ctx.fillStyle = f.color;
                ctx.strokeStyle = 'rgba(255,255,255,.85)';
                ctx.lineWidth = 4;
                ctx.strokeText(f.text, f.x, f.y);
                ctx.fillText(f.text, f.x, f.y);
            }
            ctx.globalAlpha = 1;
        }
    }

    function loop(ts) {
        if (!last) last = ts;
        var dt = Math.min(0.033, (ts - last) / 1000);
        last = ts;
        G.t += dt;
        if (G.phase !== 'menu') step(dt);
        draw();
        requestAnimationFrame(loop);
    }

    $('btnStart').addEventListener('click', startPlay);
    $('btnSnd').addEventListener('click', function() {
        initAudio();
        sndOn = !sndOn;
        persist();
        ui();
    });
    $('btnVib').addEventListener('click', function() {
        vibOn = !vibOn;
        if (vibOn) vibrate(20);
        persist();
        ui();
    });
    $('btnNext').addEventListener('click', nextEgg);
    cv.addEventListener('pointerdown', onDown);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerup', onUp);
    cv.addEventListener('pointercancel', onUp);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', function() {
        last = 0;
    });
    ['gesturestart', 'dblclick'].forEach(function(t) {
        document.addEventListener(t, function(e) {
            e.preventDefault();
        });
    });

    load();
    resize();
    ui();
    requestAnimationFrame(loop);

    window.__game = {
        start: startPlay,
        nextEgg: nextEgg,
        resetEgg: resetEgg,
        addCrack: addCrack,
        autoCrack: function() {
            for (var i = 0; i < G.need + 1; i++) addCrack(i / G.need * Math.PI * 2);
        },
        autoPeel: function() {
            if (G.phase === 'crack') this.autoCrack();
            pieces.forEach(function(p) {
                if (!p.off) peelOff(p, rnd(-80, 80), rnd(40, 120));
            });
        },
        splitEgg: splitEgg,
        state: function() {
            return {
                phase: G.phase,
                type: G.eggType,
                cracks: G.cracks,
                need: G.need,
                pieces: pieces.length,
                off: G.piecesOff,
                clean: G.clean,
                done: SAVE.done,
                perfect: SAVE.perfect,
                rare: SAVE.rare,
                yolkOpen: G.yolkOpen,
                doubleYolk: G.doubleYolk,
                chickT: G.chickT,
                layout: {
                    w: layout.w,
                    h: layout.h,
                    ex: layout.ex,
                    ey: layout.ey,
                    erx: layout.erx,
                    ery: layout.ery,
                    bowlX: layout.bowlX,
                    bowlY: layout.bowlY
                }
            };
        },
        initAudio: initAudio
    };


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
        file: "peel-egg",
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