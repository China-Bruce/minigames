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
    var KEY = 'stress-pull-radish-v1';
    var SAVE = {
        total: 0,
        rare: 0,
        snd: 1,
        vib: 1
    };
    var sndOn = true,
        vibOn = true;

    var KINDS = [{
            id: 'normal',
            name: T('大萝卜'),
            desc: T('又大又甜的红萝卜！'),
            rare: false,
            w: 26
        },
        {
            id: 'long',
            name: T('超级长萝卜'),
            desc: T('这根长得也太离谱了吧……'),
            rare: false,
            w: 16
        },
        {
            id: 'chain',
            name: T('一串萝卜'),
            desc: T('一根连着一根，根本拔不完！'),
            rare: true,
            w: 10
        },
        {
            id: 'rabbit',
            name: T('小兔子'),
            desc: T('萝卜下面竟然藏着一只小兔！'),
            rare: true,
            w: 10
        },
        {
            id: 'boot',
            name: T('一只长靴'),
            desc: T('谁把靴子种地里了？'),
            rare: true,
            w: 8
        },
        {
            id: 'duck',
            name: T('小黄鸭'),
            desc: T('嘎！它也是来拔萝卜的吗？'),
            rare: true,
            w: 7
        },
        {
            id: 'gold',
            name: T('黄金萝卜'),
            desc: T('金光闪闪，今晚加菜！'),
            rare: true,
            w: 4
        },
        {
            id: 'family',
            name: T('拔萝卜帮手'),
            desc: T('嘿呦嘿呦拔萝卜，大家都来帮忙！'),
            rare: true,
            w: 5
        },
        {
            id: 'alien',
            name: T('小外星人'),
            desc: T('它说这根萝卜在它们星球是飞船。'),
            rare: true,
            w: 3
        },
        {
            id: 'dino',
            name: T('迷你恐龙'),
            desc: T('原来萝卜地里还能挖到这个！'),
            rare: true,
            w: 4
        }
    ];

    var G = {
        phase: 'menu',
        hold: false,
        pull: 0,
        stretch: 0,
        handX: 0,
        handY: 0,
        grabDX: 0,
        grabDY: 0,
        target: 280,
        kind: 'normal',
        kindInfo: KINDS[0],
        wobble: 0,
        sprout: 1,
        popT: 0,
        hintT: 0,
        blinkT: 1.4,
        lid: 0,
        breath: 0,
        cloudT: 0,
        strain: 0,
        fly: null,
        resultName: '',
        resultDesc: '',
        isRare: false,
        planted: 0
    };
    var dirt = [];
    var spark = [];
    var layout = {};
    var pointers = {};
    var last = 0;
    var master = null;
    var AC = window.AudioContext || window.webkitAudioContext;
    var actx = null;
    var noiseBuf = null;
    var lastVib = 0;

    function clamp(v, a, b) {
        return v < a ? a : (v > b ? b : v);
    }

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function rand(a, b) {
        return a + Math.random() * (b - a);
    }

    function pick(arr) {
        return arr[(Math.random() * arr.length) | 0];
    }

    function nowA() {
        return actx ? actx.currentTime : 0;
    }

    function loadSave() {
        try {
            var t = localStorage.getItem(KEY);
            if (!t) return;
            var d = JSON.parse(t);
            SAVE.total = +d.total || 0;
            SAVE.rare = +d.rare || 0;
            if (d.snd === 0) sndOn = false;
            if (d.vib === 0) vibOn = false;
        } catch (e) {}
    }

    function persist() {
        try {
            localStorage.setItem(KEY, JSON.stringify({
                total: SAVE.total,
                rare: SAVE.rare,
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
        var n = actx.sampleRate * 1;
        var b = actx.createBuffer(1, n, actx.sampleRate);
        var d = b.getChannelData(0);
        for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        noiseBuf = b;
        return b;
    }

    function playPop() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var o = actx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(460, t);
        o.frequency.exponentialRampToValueAtTime(88, t + 0.18);
        var g = actx.createGain();
        envGain(g, t, 0.004, 0.4, 0.03, 0.16, 0.3);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.24);
        var o2 = actx.createOscillator();
        o2.type = 'triangle';
        o2.frequency.setValueAtTime(240, t);
        o2.frequency.exponentialRampToValueAtTime(70, t + 0.14);
        var g2 = actx.createGain();
        envGain(g2, t, 0.003, 0.5, 0.02, 0.12, 0.12);
        o2.connect(g2);
        g2.connect(master);
        o2.start(t);
        o2.stop(t + 0.2);
        var src = actx.createBufferSource();
        src.buffer = getNoise();
        var bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 500;
        bp.Q.value = 0.7;
        var ng = actx.createGain();
        envGain(ng, t, 0.002, 0.3, 0.02, 0.14, 0.2);
        src.connect(bp);
        bp.connect(ng);
        ng.connect(master);
        src.start(t);
        src.stop(t + 0.22);
    }

    function playCreak(lv) {
        if (!sndOn || !actx) return;
        var t = nowA();
        var o = actx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(70 + lv * 40, t);
        o.frequency.linearRampToValueAtTime(50 + lv * 20, t + 0.08);
        var f = actx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 400;
        var g = actx.createGain();
        envGain(g, t, 0.01, 0.5, 0.02, 0.08, 0.04 + lv * 0.05);
        o.connect(f);
        f.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.14);
    }

    function playSprout() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var notes = [392, 494, 587];
        for (var i = 0; i < notes.length; i++) {
            var o = actx.createOscillator();
            o.type = 'sine';
            o.frequency.value = notes[i];
            var g = actx.createGain();
            envGain(g, t + i * 0.06, 0.01, 0.5, 0.05, 0.12, 0.08);
            o.connect(g);
            g.connect(master);
            o.start(t + i * 0.06);
            o.stop(t + i * 0.06 + 0.22);
        }
    }

    function playCheer() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var notes = [523.25, 659.25, 783.99, 1046.5];
        for (var i = 0; i < notes.length; i++) {
            var o = actx.createOscillator();
            o.type = 'triangle';
            o.frequency.value = notes[i];
            var g = actx.createGain();
            envGain(g, t + i * 0.08, 0.01, 0.6, 0.1, 0.22, 0.14);
            o.connect(g);
            g.connect(master);
            o.start(t + i * 0.08);
            o.stop(t + i * 0.08 + 0.4);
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
        $('lvl').textContent = T('已拔 ') + SAVE.total + T(' 根');
        $('rareN').textContent = String(SAVE.rare);
        var pct = Math.round(clamp(G.pull, 0, 1) * 100);
        $('fillMilk').style.width = pct + '%';
        var word = T('抓住叶子');
        if (G.phase === 'popping' || G.phase === 'result') word = T('拔出来啦');
        else if (pct >= 90) word = T('就快出来了');
        else if (pct >= 50) word = T('继续用力');
        else if (pct > 0) word = pct + '%';
        $('fillWord').textContent = word;
        $('btnSnd').textContent = sndOn ? '🔊' : '🔇';
        $('btnSnd').className = 'mini' + (sndOn ? '' : ' off');
        $('btnVib').textContent = vibOn ? '📳' : '📴';
        $('btnVib').className = 'mini' + (vibOn ? '' : ' off');
    }

    function showBest() {
        var parts = [];
        if (SAVE.total) parts.push(T('累计已拔 ') + SAVE.total + T(' 根'));
        if (SAVE.rare) parts.push(T('稀有惊喜 ') + SAVE.rare + T(' 次'));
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
        var s = land ? Math.min(w / 980, h / 720) : Math.min(w / 420, h / 860);
        s = Math.max(0.55, s);
        var groundY = land ? h * 0.78 : h * 0.72;
        var mx = w * 0.5;
        var my = groundY - 18 * s;
        layout = {
            w: w,
            h: h,
            land: land,
            s: s,
            groundY: groundY,
            mx: mx,
            my: my
        };
    }

    function pickKind() {
        var sum = 0,
            i;
        for (i = 0; i < KINDS.length; i++) sum += KINDS[i].w;
        var r = Math.random() * sum;
        for (i = 0; i < KINDS.length; i++) {
            r -= KINDS[i].w;
            if (r <= 0) return KINDS[i];
        }
        return KINDS[0];
    }

    function plant() {
        G.phase = 'play';
        G.hold = false;
        G.pull = 0;
        G.stretch = 0;
        G.target = rand(240, 520) * (layout.s || 1);
        if (Math.random() < 0.25) G.target = rand(520, 780) * (layout.s || 1);
        G.kindInfo = pickKind();
        G.kind = G.kindInfo.id;
        G.wobble = 0;
        G.sprout = 0;
        G.popT = 0;
        G.strain = 0;
        G.fly = null;
        G.isRare = !!G.kindInfo.rare;
        G.planted += 1;
        dirt.length = 0;
        spark.length = 0;
        $('result').classList.remove('show');
        $('start').classList.remove('show');
        updateHud();
        hint(T('抓住叶子，用力往上拔～'), 2.4);
        playSprout();
    }

    function burstDirt(x, y, n, pow) {
        for (var i = 0; i < n; i++) {
            var a = rand(-Math.PI, 0);
            var sp = rand(0.3, 1) * (pow || 280);
            dirt.push({
                x: x + rand(-16, 16),
                y: y + rand(-6, 8),
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                r: rand(5, 14),
                life: rand(0.7, 1.4),
                c: pick(['#6b4423', '#8a5a2b', '#5a3318', '#a07440', '#7a4a22'])
            });
        }
    }

    function doPop() {
        if (G.phase !== 'play') return;
        G.phase = 'popping';
        G.hold = false;
        G.pull = 1;
        G.popT = 0;
        G.wobble = 1;
        pointers = {};
        var k = G.kindInfo;
        G.resultName = k.name;
        G.resultDesc = k.desc;
        G.isRare = !!k.rare;
        SAVE.total += 1;
        if (k.rare) SAVE.rare += 1;
        persist();
        updateHud();
        showBest();
        playPop();
        playCheer();
        vib([20, 30, 40]);
        var L = layout;
        burstDirt(L.mx, L.my, 42, 520);
        var leafY = L.my - G.stretch;
        G.fly = {
            x: L.mx,
            y: leafY,
            vx: rand(-40, 40),
            vy: -420 * L.s,
            rot: 0,
            vr: rand(-2, 2),
            scale: 1,
            t: 0
        };
        hint(k.rare ? (T('稀有！') + k.name) : k.name, 2.2);
    }

    function showResult() {
        G.phase = 'result';
        $('resT').textContent = (G.isRare ? T('稀有惊喜！') : T('拔出来啦！')) + G.resultName;
        $('resStars').textContent = G.isRare ? '✨🎁✨' : '🎉🥬🎉';
        $('resTxt').textContent = G.resultDesc + T('  已拔 ') + SAVE.total + T(' 根，稀有 ') + SAVE.rare + T(' 次。');
        $('result').classList.add('show');
    }

    function canvasPos(e) {
        var r = cv.getBoundingClientRect();
        return {
            x: e.clientX - r.left,
            y: e.clientY - r.top,
            id: e.pointerId
        };
    }

    function leafPos() {
        var L = layout;
        var y = L.my - Math.max(16 * L.s, G.stretch) * (G.sprout < 1 && G.phase === 'play' ? G.sprout : 1);
        if (G.fly) return {
            x: G.fly.x,
            y: G.fly.y
        };
        return {
            x: L.mx + Math.sin(G.wobble * 8) * 4 * L.s,
            y: y
        };
    }

    function hitLeaves(x, y) {
        var p = leafPos();
        var s = layout.s;
        var dx = x - p.x,
            dy = y - p.y;
        return dx * dx + dy * dy < (70 * s) * (70 * s);
    }

    function pointerDown(e) {
        if (e.button != null && e.button !== 0) return;
        initAudio();
        if (G.phase !== 'play') return;
        var p = canvasPos(e);
        if (!hitLeaves(p.x, p.y) && p.y > layout.groundY - 20) return;
        if (!hitLeaves(p.x, p.y) && Math.abs(p.x - layout.mx) > 90 * layout.s) return;
        var lp = leafPos();
        pointers[p.id] = {
            x: p.x,
            y: p.y,
            gx: lp.x,
            gy: lp.y
        };
        G.hold = true;
        G.grabDX = lp.x - p.x;
        G.grabDY = lp.y - p.y;
        G.handX = p.x + G.grabDX;
        G.handY = p.y + G.grabDY;
        try {
            cv.setPointerCapture(e.pointerId);
        } catch (err) {}
        e.preventDefault();
        vib(10);
        playCreak(G.pull);
    }

    function pointerMove(e) {
        if (!pointers[e.pointerId] || G.phase !== 'play') return;
        var p = canvasPos(e);
        pointers[e.pointerId].x = p.x;
        pointers[e.pointerId].y = p.y;
        G.handX = p.x + G.grabDX;
        G.handY = p.y + G.grabDY;
        e.preventDefault();
    }

    function pointerUp(e) {
        if (!pointers[e.pointerId]) return;
        delete pointers[e.pointerId];
        if (Object.keys(pointers).length === 0) G.hold = false;
    }

    function update(dt) {
        G.breath += dt * 2;
        G.cloudT += dt * 0.12;
        G.blinkT -= dt;
        if (G.blinkT < 0) {
            G.lid = 1;
            G.blinkT = 1.6 + Math.random() * 2.4;
        }
        if (G.lid > 0) {
            G.lid -= dt * 8;
            if (G.lid < 0) G.lid = 0;
        }
        if (G.hintT > 0) {
            G.hintT -= dt;
            if (G.hintT <= 0) hint('');
        }
        if (G.sprout < 1 && (G.phase === 'play' || G.phase === 'menu')) {
            G.sprout = clamp(G.sprout + dt * 2.2, 0, 1);
        }
        var L = layout;
        if (G.phase === 'play') {
            var want = G.stretch;
            if (G.hold) {
                var hy = clamp(G.handY, 40, L.my - 8 * L.s);
                want = L.my - hy;
                if (want < 0) want = 0;
                if (want > G.stretch + 8) {
                    G.wobble += dt * 8;
                    G.strain += dt;
                    if (G.strain > 0.16) {
                        G.strain = 0;
                        playCreak(G.pull);
                        vib(8);
                        if (Math.random() < 0.5) burstDirt(L.mx, L.my, 2, 80);
                    }
                }
            } else {
                want = G.stretch * Math.pow(0.55, dt);
                if (want < 8 * L.s) want = Math.max(0, want - dt * 20);
            }
            G.stretch = lerp(G.stretch, want, G.hold ? 0.45 : 0.12);
            var maxS = L.h * 0.62;
            var visual = Math.min(G.stretch, maxS);
            var overflow = Math.max(0, G.stretch - maxS);
            G.pull = clamp((visual + overflow * 0.55) / G.target, 0, 1);
            G.wobble *= Math.pow(0.2, dt);
            G.wobble += G.pull * dt * 1.5;
            if (G.pull >= 1) doPop();
            updateHud();
        } else if (G.phase === 'popping') {
            G.popT += dt;
            G.wobble += dt * 6;
            if (G.fly) {
                G.fly.t += dt;
                G.fly.vy += 900 * dt;
                G.fly.x += G.fly.vx * dt;
                G.fly.y += G.fly.vy * dt;
                G.fly.rot += G.fly.vr * dt;
                if (G.fly.y > L.groundY - 90 * L.s && G.fly.vy > 0) {
                    G.fly.y = L.groundY - 90 * L.s;
                    G.fly.vy *= -0.38;
                    G.fly.vr *= 0.6;
                    G.fly.vx *= 0.7;
                    if (Math.abs(G.fly.vy) < 60) G.fly.vy = 0;
                }
            }
            if (G.popT > 1.6) showResult();
        }
        var i;
        for (i = dirt.length - 1; i >= 0; i--) {
            var d = dirt[i];
            d.vy += 900 * dt;
            d.x += d.vx * dt;
            d.y += d.vy * dt;
            d.life -= dt;
            if (d.y > L.h + 20 || d.life <= 0) dirt.splice(i, 1);
        }
        for (i = spark.length - 1; i >= 0; i--) {
            spark[i].life -= dt;
            spark[i].y -= 20 * dt;
            if (spark[i].life <= 0) spark.splice(i, 1);
        }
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

    function ellipse(x, cx, cy, rx, ry) {
        x.beginPath();
        x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    }

    function drawSky() {
        var L = layout,
            x = ctx;
        var g = x.createLinearGradient(0, 0, 0, L.h);
        g.addColorStop(0, '#7ec8f5');
        g.addColorStop(0.55, '#c8ebff');
        g.addColorStop(1, '#b4d978');
        x.fillStyle = g;
        x.fillRect(0, 0, L.w, L.h);
        // sun
        var sx = L.land ? L.w * 0.86 : L.w * 0.82;
        var sy = L.land ? L.h * 0.18 : L.h * 0.14;
        var sr = 36 * L.s;
        var sg = x.createRadialGradient(sx, sy, 4, sx, sy, sr * 2.2);
        sg.addColorStop(0, 'rgba(255,240,160,1)');
        sg.addColorStop(0.4, 'rgba(255,210,80,0.85)');
        sg.addColorStop(1, 'rgba(255,210,80,0)');
        x.fillStyle = sg;
        x.beginPath();
        x.arc(sx, sy, sr * 2.2, 0, Math.PI * 2);
        x.fill();
        x.fillStyle = '#ffe566';
        x.beginPath();
        x.arc(sx, sy, sr, 0, Math.PI * 2);
        x.fill();
        // clouds
        x.fillStyle = 'rgba(255,255,255,0.88)';

        function cloud(cx, cy, sc) {
            x.save();
            x.translate(cx, cy);
            x.scale(sc, sc);
            ellipse(x, 0, 0, 28, 16);
            x.fill();
            ellipse(x, 22, 4, 20, 13);
            x.fill();
            ellipse(x, -20, 4, 18, 12);
            x.fill();
            x.restore();
        }
        var t = G.cloudT;
        cloud((t * 40 + 40) % (L.w + 160) - 80, L.h * 0.16, L.s);
        cloud((t * 28 + L.w * 0.45) % (L.w + 160) - 80, L.h * 0.22, L.s * 0.85);
        cloud((t * 22 + L.w * 0.75) % (L.w + 160) - 80, L.h * 0.13, L.s * 1.15);
        // hills
        x.fillStyle = '#8ecf62';
        x.beginPath();
        x.moveTo(0, L.groundY - 80 * L.s);
        x.quadraticCurveTo(L.w * 0.25, L.groundY - 160 * L.s, L.w * 0.5, L.groundY - 90 * L.s);
        x.quadraticCurveTo(L.w * 0.75, L.groundY - 20 * L.s, L.w, L.groundY - 110 * L.s);
        x.lineTo(L.w, L.h);
        x.lineTo(0, L.h);
        x.fill();
        x.fillStyle = '#7bc24e';
        x.beginPath();
        x.moveTo(0, L.groundY - 20 * L.s);
        x.quadraticCurveTo(L.w * 0.3, L.groundY - 70 * L.s, L.w * 0.6, L.groundY - 16 * L.s);
        x.quadraticCurveTo(L.w * 0.8, L.groundY + 10 * L.s, L.w, L.groundY - 30 * L.s);
        x.lineTo(L.w, L.h);
        x.lineTo(0, L.h);
        x.fill();
    }

    function drawGround() {
        var L = layout,
            x = ctx;
        x.fillStyle = '#c9a46c';
        x.fillRect(0, L.groundY, L.w, L.h - L.groundY + 2);
        x.fillStyle = '#b48a4e';
        x.beginPath();
        x.moveTo(0, L.groundY);
        for (var i = 0; i <= 16; i++) {
            var gx = L.w * i / 16;
            x.lineTo(gx, L.groundY + (i % 2 === 0 ? 8 : 3) * L.s);
        }
        x.lineTo(L.w, L.h);
        x.lineTo(0, L.h);
        x.fill();
        // soil texture
        x.fillStyle = 'rgba(90,50,20,0.18)';
        var seed = 7;
        for (i = 0; i < 40; i++) {
            seed = (seed * 1103515245 + 12345) & 0x7fffffff;
            var px = (seed % 1000) / 1000 * L.w;
            seed = (seed * 1103515245 + 12345) & 0x7fffffff;
            var py = L.groundY + 12 + (seed % 1000) / 1000 * (L.h - L.groundY - 12);
            x.beginPath();
            x.arc(px, py, 1.6 * L.s, 0, Math.PI * 2);
            x.fill();
        }
        // flowers
        function flower(fx, fy, c) {
            x.fillStyle = c;
            for (var k = 0; k < 5; k++) {
                var a = k * 1.256;
                x.beginPath();
                x.arc(fx + Math.cos(a) * 5 * L.s, fy + Math.sin(a) * 5 * L.s, 3.2 * L.s, 0, Math.PI * 2);
                x.fill();
            }
            x.fillStyle = '#ffe566';
            x.beginPath();
            x.arc(fx, fy, 2.4 * L.s, 0, Math.PI * 2);
            x.fill();
        }
        flower(L.w * 0.12, L.groundY - 8 * L.s, '#ff8ab0');
        flower(L.w * 0.22, L.groundY - 4 * L.s, '#fff2a0');
        flower(L.w * 0.84, L.groundY - 6 * L.s, '#ff8ab0');
        flower(L.w * 0.92, L.groundY - 10 * L.s, '#c9a0ff');
        // mound
        var open = 14 * L.s + G.pull * 22 * L.s;
        x.fillStyle = '#8a5a2b';
        x.beginPath();
        x.ellipse(L.mx, L.my + 8 * L.s, 70 * L.s, 22 * L.s, 0, 0, Math.PI * 2);
        x.fill();
        x.fillStyle = '#6b4423';
        x.beginPath();
        x.ellipse(L.mx, L.my + 6 * L.s, open, 10 * L.s, 0, 0, Math.PI * 2);
        x.fill();
        // cracks
        if (G.pull > 0.2 && G.phase === 'play') {
            x.strokeStyle = 'rgba(60,30,10,0.45)';
            x.lineWidth = 1.5 * L.s;
            x.beginPath();
            x.moveTo(L.mx - 50 * L.s, L.my + 4 * L.s);
            x.lineTo(L.mx - 80 * L.s, L.my + 18 * L.s);
            x.moveTo(L.mx + 50 * L.s, L.my + 4 * L.s);
            x.lineTo(L.mx + 86 * L.s, L.my + 16 * L.s);
            if (G.pull > 0.5) {
                x.moveTo(L.mx - 20 * L.s, L.my + 8 * L.s);
                x.lineTo(L.mx - 40 * L.s, L.my + 28 * L.s);
                x.moveTo(L.mx + 16 * L.s, L.my + 8 * L.s);
                x.lineTo(L.mx + 36 * L.s, L.my + 30 * L.s);
            }
            x.stroke();
        }
    }

    function drawLeaves(x, y, s, rot, shake) {
        var c = ctx;
        c.save();
        c.translate(x, y);
        c.rotate(rot);
        var leaves = [{
                a: -0.95,
                l: 48,
                w: 15,
                col: '#2e8a32'
            },
            {
                a: -0.55,
                l: 62,
                w: 18,
                col: '#3daa3c'
            },
            {
                a: -0.15,
                l: 72,
                w: 20,
                col: '#4cbe4a'
            },
            {
                a: 0.22,
                l: 66,
                w: 18,
                col: '#3daa3c'
            },
            {
                a: 0.62,
                l: 52,
                w: 16,
                col: '#2e8a32'
            },
            {
                a: 1.02,
                l: 38,
                w: 13,
                col: '#247028'
            }
        ];
        for (var i = 0; i < leaves.length; i++) {
            var L = leaves[i];
            c.save();
            c.rotate(L.a + Math.sin(shake + i * 1.3) * 0.1);
            c.scale(s, s);
            c.beginPath();
            c.moveTo(0, 0);
            c.quadraticCurveTo(L.w, -L.l * 0.45, 0, -L.l);
            c.quadraticCurveTo(-L.w, -L.l * 0.45, 0, 0);
            c.fillStyle = L.col;
            c.fill();
            c.strokeStyle = 'rgba(255,255,255,0.28)';
            c.lineWidth = 1.2;
            c.beginPath();
            c.moveTo(0, -4);
            c.lineTo(0, -L.l * 0.85);
            c.stroke();
            c.restore();
        }
        c.restore();
    }

    function radishColor(kind, gold) {
        if (kind === 'gold' || gold) return {
            a: '#ffe566',
            b: '#e0a020',
            hi: '#fff6b0'
        };
        if (kind === 'boot') return {
            a: '#4a6aa8',
            b: '#2a3e70',
            hi: '#9eb4d8'
        };
        if (kind === 'duck') return {
            a: '#ffe066',
            b: '#f0b400',
            hi: '#fff3a8'
        };
        if (kind === 'alien') return {
            a: '#8ee08a',
            b: '#3aa04a',
            hi: '#d4ffd0'
        };
        if (kind === 'dino') return {
            a: '#7cc46a',
            b: '#3a7a38',
            hi: '#c8f0b8'
        };
        return {
            a: '#ff7a5c',
            b: '#e03a28',
            hi: '#ffd0c4'
        };
    }

    function drawRadishBody(xTop, yTop, len, width, kind, face, rot, s) {
        var x = ctx;
        var col = radishColor(kind, false);
        x.save();
        x.translate(xTop, yTop);
        x.rotate(rot || 0);
        var wob = Math.sin(G.wobble * 6) * Math.min(14, len * 0.04);
        // wavy long body
        var segs = Math.max(8, Math.floor(len / (18 * s)));
        var grd = x.createLinearGradient(-width, 0, width, 0);
        grd.addColorStop(0, col.b);
        grd.addColorStop(0.35, col.a);
        grd.addColorStop(0.5, col.hi);
        grd.addColorStop(0.7, col.a);
        grd.addColorStop(1, col.b);
        x.fillStyle = grd;
        x.beginPath();
        var i, t, px, py, w;
        x.moveTo(0, -6 * s);
        for (i = 0; i <= segs; i++) {
            t = i / segs;
            w = width * (0.55 + Math.sin(t * Math.PI) * 0.55) * (1 - t * 0.25);
            if (t > 0.85) w *= (1 - (t - 0.85) / 0.15) * 0.6 + 0.15;
            px = Math.sin(t * 6 + G.wobble * 3) * wob * t + w;
            py = t * len;
            x.lineTo(px, py);
        }
        for (i = segs; i >= 0; i--) {
            t = i / segs;
            w = width * (0.55 + Math.sin(t * Math.PI) * 0.55) * (1 - t * 0.25);
            if (t > 0.85) w *= (1 - (t - 0.85) / 0.15) * 0.6 + 0.15;
            px = Math.sin(t * 6 + G.wobble * 3) * wob * t - w;
            py = t * len;
            x.lineTo(px, py);
        }
        x.closePath();
        x.fill();
        // shoulder
        x.fillStyle = col.a;
        x.beginPath();
        x.ellipse(0, 2 * s, width * 0.55, 10 * s, 0, 0, Math.PI * 2);
        x.fill();
        // rings
        x.strokeStyle = 'rgba(255,255,255,0.18)';
        x.lineWidth = 1.5 * s;
        for (i = 1; i < segs; i++) {
            t = i / segs;
            if (t > 0.9) continue;
            w = width * (0.55 + Math.sin(t * Math.PI) * 0.55) * (1 - t * 0.25) * 0.85;
            py = t * len;
            px = Math.sin(t * 6 + G.wobble * 3) * wob * t;
            x.beginPath();
            x.ellipse(px, py, w, 4 * s, 0, 0, Math.PI * 2);
            x.stroke();
        }
        if (face && len > 40 * s) {
            var fy = Math.min(56 * s, len * 0.28);
            drawFace(0, fy, width * 0.7, s, kind);
        }
        // root tip
        x.strokeStyle = col.b;
        x.lineWidth = 1.5 * s;
        x.beginPath();
        x.moveTo(0, len);
        x.quadraticCurveTo(6 * s, len + 10 * s, 2 * s, len + 16 * s);
        x.stroke();
        x.restore();
    }

    function drawFace(cx, cy, w, s, kind) {
        var x = ctx;
        var eyeH = G.lid > 0.15 ? 1.2 * s : 5.5 * s;
        var sweat = G.pull > 0.7 && G.phase === 'play';
        x.fillStyle = '#2a2018';
        x.beginPath();
        x.ellipse(cx - w * 0.28, cy - 2 * s, 4.2 * s, eyeH, 0, 0, Math.PI * 2);
        x.fill();
        x.beginPath();
        x.ellipse(cx + w * 0.28, cy - 2 * s, 4.2 * s, eyeH, 0, 0, Math.PI * 2);
        x.fill();
        if (G.lid <= 0.15) {
            x.fillStyle = '#fff';
            x.beginPath();
            x.arc(cx - w * 0.28 - 1 * s, cy - 4 * s, 1.6 * s, 0, Math.PI * 2);
            x.arc(cx + w * 0.28 - 1 * s, cy - 4 * s, 1.6 * s, 0, Math.PI * 2);
            x.fill();
        }
        x.strokeStyle = '#2a2018';
        x.lineWidth = 1.8 * s;
        x.lineCap = 'round';
        x.beginPath();
        if (sweat) {
            x.arc(cx, cy + 8 * s, 5 * s, 0.15 * Math.PI, 0.85 * Math.PI);
        } else if (G.phase === 'popping' || G.phase === 'result') {
            x.arc(cx, cy + 6 * s, 6 * s, 0.1 * Math.PI, 0.9 * Math.PI);
        } else {
            x.moveTo(cx - 5 * s, cy + 8 * s);
            x.quadraticCurveTo(cx, cy + 11 * s, cx + 5 * s, cy + 8 * s);
        }
        x.stroke();
        if (sweat) {
            x.fillStyle = 'rgba(180,220,255,0.8)';
            x.beginPath();
            x.ellipse(cx + w * 0.55, cy - 8 * s, 3 * s, 5 * s, 0.3, 0, Math.PI * 2);
            x.fill();
        }
        if (kind === 'gold') {
            x.fillStyle = 'rgba(255,230,80,0.5)';
            x.beginPath();
            x.arc(cx, cy, w * 0.9, 0, Math.PI * 2);
            x.fill();
        }
    }

    function drawRabbit(x, y, s, rot) {
        var c = ctx;
        c.save();
        c.translate(x, y);
        c.rotate(rot || 0);
        c.fillStyle = '#f4f0ea';
        // ears
        c.beginPath();
        c.ellipse(-10 * s, -28 * s, 6 * s, 18 * s, -0.2, 0, Math.PI * 2);
        c.ellipse(10 * s, -28 * s, 6 * s, 18 * s, 0.2, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#ffb0c4';
        c.beginPath();
        c.ellipse(-10 * s, -26 * s, 3 * s, 10 * s, -0.2, 0, Math.PI * 2);
        c.ellipse(10 * s, -26 * s, 3 * s, 10 * s, 0.2, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#f4f0ea';
        c.beginPath();
        c.ellipse(0, 0, 22 * s, 20 * s, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#2a2018';
        c.beginPath();
        c.arc(-8 * s, -2 * s, 2.4 * s, 0, Math.PI * 2);
        c.arc(8 * s, -2 * s, 2.4 * s, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#ff9ab0';
        c.beginPath();
        c.ellipse(0, 6 * s, 4 * s, 3 * s, 0, 0, Math.PI * 2);
        c.fill();
        c.restore();
    }

    function drawBoot(x, y, s, rot) {
        var c = ctx;
        c.save();
        c.translate(x, y);
        c.rotate(rot || 0);
        c.fillStyle = '#2f4d8a';
        rr(c, -14 * s, -40 * s, 28 * s, 50 * s, 8 * s);
        c.fill();
        rr(c, -14 * s, 0, 48 * s, 18 * s, 8 * s);
        c.fill();
        c.fillStyle = '#c45c26';
        c.fillRect(-14 * s, -8 * s, 28 * s, 6 * s);
        // flower in boot
        c.fillStyle = '#4cbe4a';
        c.fillRect(4 * s, -58 * s, 3 * s, 18 * s);
        c.fillStyle = '#ff8ab0';
        for (var k = 0; k < 5; k++) {
            var a = k * 1.256;
            c.beginPath();
            c.arc(5.5 * s + Math.cos(a) * 5 * s, -60 * s + Math.sin(a) * 5 * s, 3 * s, 0, Math.PI * 2);
            c.fill();
        }
        c.restore();
    }

    function drawDuck(x, y, s, rot) {
        var c = ctx;
        c.save();
        c.translate(x, y);
        c.rotate(rot || 0);
        c.fillStyle = '#ffe066';
        c.beginPath();
        c.ellipse(0, 8 * s, 22 * s, 16 * s, 0, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.arc(16 * s, -6 * s, 12 * s, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#ff9a1e';
        c.beginPath();
        c.ellipse(28 * s, -4 * s, 10 * s, 5 * s, 0, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#2a2018';
        c.beginPath();
        c.arc(18 * s, -8 * s, 2.2 * s, 0, Math.PI * 2);
        c.fill();
        c.restore();
    }

    function drawAlien(x, y, s, rot) {
        var c = ctx;
        c.save();
        c.translate(x, y);
        c.rotate(rot || 0);
        c.fillStyle = '#7ad86e';
        c.beginPath();
        c.ellipse(0, 0, 18 * s, 24 * s, 0, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.moveTo(-10 * s, -20 * s);
        c.lineTo(-16 * s, -36 * s);
        c.lineTo(-4 * s, -22 * s);
        c.moveTo(10 * s, -20 * s);
        c.lineTo(16 * s, -36 * s);
        c.lineTo(4 * s, -22 * s);
        c.fill();
        c.fillStyle = '#2a2018';
        c.beginPath();
        c.ellipse(-7 * s, -4 * s, 5 * s, 7 * s, -0.2, 0, Math.PI * 2);
        c.ellipse(7 * s, -4 * s, 5 * s, 7 * s, 0.2, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(-6 * s, -6 * s, 1.6 * s, 0, Math.PI * 2);
        c.arc(8 * s, -6 * s, 1.6 * s, 0, Math.PI * 2);
        c.fill();
        c.restore();
    }

    function drawDino(x, y, s, rot) {
        var c = ctx;
        c.save();
        c.translate(x, y);
        c.rotate(rot || 0);
        c.fillStyle = '#6bb85a';
        c.beginPath();
        c.ellipse(0, 6 * s, 26 * s, 14 * s, 0, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.arc(22 * s, -4 * s, 12 * s, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#4a9a3c';
        for (var i = -1; i < 3; i++) {
            c.beginPath();
            c.moveTo(i * 8 * s, -6 * s);
            c.lineTo(i * 8 * s + 4 * s, -16 * s);
            c.lineTo(i * 8 * s + 8 * s, -6 * s);
            c.fill();
        }
        c.fillStyle = '#2a2018';
        c.beginPath();
        c.arc(26 * s, -6 * s, 2 * s, 0, Math.PI * 2);
        c.fill();
        c.strokeStyle = '#6bb85a';
        c.lineWidth = 5 * s;
        c.beginPath();
        c.moveTo(-24 * s, 8 * s);
        c.quadraticCurveTo(-40 * s, 0, -36 * s, 16 * s);
        c.stroke();
        c.restore();
    }

    function drawHelper(x, y, s, who) {
        var c = ctx;
        c.save();
        c.translate(x, y);
        var colors = {
            girl: {
                skin: '#ffd2b0',
                cloth: '#ff7aaa',
                hair: '#3a2410'
            },
            grandpa: {
                skin: '#f0c8a0',
                cloth: '#4a7ad0',
                hair: '#e8e0d4'
            },
            dog: {
                skin: '#d4944a',
                cloth: '#d4944a',
                hair: '#c07830'
            },
            mouse: {
                skin: '#c8c0b8',
                cloth: '#c8c0b8',
                hair: '#a8a098'
            }
        };
        var k = colors[who] || colors.girl;
        if (who === 'dog' || who === 'mouse') {
            c.fillStyle = k.skin;
            c.beginPath();
            c.ellipse(0, 6 * s, 16 * s, 12 * s, 0, 0, Math.PI * 2);
            c.fill();
            c.beginPath();
            c.arc(12 * s, -4 * s, 8 * s, 0, Math.PI * 2);
            c.fill();
            c.beginPath();
            c.arc(6 * s, -12 * s, 4 * s, 0, Math.PI * 2);
            c.arc(16 * s, -12 * s, 4 * s, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#2a2018';
            c.beginPath();
            c.arc(14 * s, -5 * s, 1.6 * s, 0, Math.PI * 2);
            c.fill();
        } else {
            c.fillStyle = k.cloth;
            rr(c, -10 * s, 6 * s, 20 * s, 22 * s, 6 * s);
            c.fill();
            c.fillStyle = k.skin;
            c.beginPath();
            c.arc(0, 0, 10 * s, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = k.hair;
            c.beginPath();
            c.arc(0, -4 * s, 10 * s, Math.PI, 0);
            c.fill();
            c.fillStyle = '#2a2018';
            c.beginPath();
            c.arc(-3.5 * s, -1 * s, 1.5 * s, 0, Math.PI * 2);
            c.arc(3.5 * s, -1 * s, 1.5 * s, 0, Math.PI * 2);
            c.fill();
        }
        c.restore();
    }

    function drawSurprise(kind, x, y, s, rot) {
        s = s * 1.25;
        if (kind === 'rabbit') {
            drawRadishBody(x, y - 30 * s, 70 * s, 20 * s, 'normal', true, rot, s);
            drawLeaves(x, y - 30 * s, s * 0.75, rot, G.wobble);
            drawRabbit(x, y + 20 * s, s, rot);
        } else if (kind === 'boot') {
            drawBoot(x, y, s * 1.15, rot);
        } else if (kind === 'duck') {
            drawRadishBody(x, y - 24 * s, 60 * s, 18 * s, 'normal', true, rot, s);
            drawLeaves(x, y - 24 * s, s * 0.7, rot, G.wobble);
            drawDuck(x + 10 * s, y + 28 * s, s, rot);
        } else if (kind === 'alien') {
            drawRadishBody(x, y - 18 * s, 70 * s, 20 * s, 'alien', true, rot, s);
            drawLeaves(x, y - 18 * s, s * 0.7, rot, G.wobble);
            drawAlien(x + 26 * s, y + 10 * s, s, rot + 0.2);
        } else if (kind === 'dino') {
            drawRadishBody(x, y - 20 * s, 55 * s, 18 * s, 'dino', true, rot, s);
            drawLeaves(x, y - 20 * s, s * 0.7, rot, G.wobble);
            drawDino(x, y + 30 * s, s, rot);
        } else if (kind === 'chain') {
            drawRadishBody(x, y - 20 * s, 70 * s, 18 * s, 'normal', true, rot, s);
            drawRadishBody(x + 8 * s, y + 55 * s, 60 * s, 16 * s, 'normal', true, rot + 0.15, s);
            drawRadishBody(x - 6 * s, y + 118 * s, 55 * s, 15 * s, 'normal', true, rot - 0.1, s);
        } else if (kind === 'family') {
            drawRadishBody(x, y, 80 * s, 22 * s, 'normal', true, rot, s);
            drawHelper(x + 28 * s, y + 30 * s, s, 'girl');
            drawHelper(x - 30 * s, y + 55 * s, s, 'grandpa');
            drawHelper(x + 24 * s, y + 85 * s, s * 0.9, 'dog');
            drawHelper(x - 18 * s, y + 110 * s, s * 0.75, 'mouse');
        } else {
            drawRadishBody(x, y, kind === 'long' ? 160 * s : 90 * s, kind === 'gold' ? 26 * s : 22 * s, kind, true, rot, s);
            drawLeaves(x, y, s * 0.85, rot, G.wobble);
        }
    }

    function drawPlayRadish() {
        var L = layout;
        var sprout = G.phase === 'menu' ? 1 : G.sprout;
        var p = leafPos();
        var stretch = Math.max(18 * L.s, G.stretch) * sprout;
        if (G.phase === 'menu') stretch = 22 * L.s;
        var len = stretch + 36 * L.s + G.pull * 40 * L.s;
        // body is clipped by ground: draw only the emerging part, tip still underground
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, L.w, L.my + 8 * L.s);
        ctx.clip();
        var extra = 0;
        if (G.stretch > L.h * 0.55) extra = G.stretch - L.h * 0.55;
        // packed folds when extra long
        var bodyLen = len + extra * 0.35;
        drawRadishBody(p.x, p.y, bodyLen, 22 * L.s + G.pull * 6 * L.s, G.kind === 'gold' ? 'gold' : 'normal', stretch > 36 * L.s, Math.sin(G.wobble * 5) * 0.08, L.s);
        ctx.restore();
        drawLeaves(p.x, p.y, L.s * (0.85 + 0.15 * sprout), Math.sin(G.wobble * 5) * 0.1, G.breath * 2 + G.wobble);
    }

    function drawFly() {
        if (!G.fly) return;
        var L = layout,
            f = G.fly,
            s = L.s;
        drawSurprise(G.kind, f.x, f.y, s, f.rot);
        if (G.kind !== 'chain' && G.kind !== 'family' && G.kind !== 'rabbit' && G.kind !== 'boot' && G.kind !== 'duck' && G.kind !== 'alien' && G.kind !== 'dino') {
            // leaves already drawn in drawSurprise for radish kinds
        }
    }

    function drawDirt() {
        var x = ctx;
        for (var i = 0; i < dirt.length; i++) {
            var d = dirt[i];
            x.globalAlpha = clamp(d.life * 1.4, 0, 1);
            x.fillStyle = d.c;
            x.beginPath();
            x.ellipse(d.x, d.y, d.r, d.r * 0.75, 0.3, 0, Math.PI * 2);
            x.fill();
        }
        x.globalAlpha = 1;
    }

    function render() {
        if (!layout.w) return;
        drawSky();
        drawGround();
        if (G.phase === 'popping' || (G.phase === 'result' && G.fly)) {
            drawFly();
        } else if (G.phase === 'menu' || G.phase === 'play') {
            drawPlayRadish();
        }
        drawDirt();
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
            plant();
        });
        $('btnNext').addEventListener('click', function() {
            initAudio();
            plant();
        });
        $('btnSnd').addEventListener('click', function() {
            initAudio();
            sndOn = !sndOn;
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
        window.addEventListener('pointermove', pointerMove, {
            passive: false
        });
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
            plant();
        },
        next: function() {
            initAudio();
            plant();
        },
        pop: function() {
            initAudio();
            doPop();
        },
        setKind: function(id) {
            for (var i = 0; i < KINDS.length; i++)
                if (KINDS[i].id === id) {
                    G.kindInfo = KINDS[i];
                    G.kind = id;
                }
        },
        setPull: function(v) {
            G.pull = clamp(v, 0, 1);
            G.stretch = G.pull * G.target;
            updateHud();
        },
        state: function() {
            return {
                phase: G.phase,
                pull: G.pull,
                stretch: G.stretch,
                kind: G.kind,
                total: SAVE.total,
                rare: SAVE.rare,
                sprout: G.sprout,
                leaf: leafPos(),
                layout: {
                    w: layout.w,
                    h: layout.h,
                    s: layout.s,
                    mx: layout.mx,
                    my: layout.my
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
        file: "pull-radish",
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