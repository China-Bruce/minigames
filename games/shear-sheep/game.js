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
    var KEY = 'stress-shear-sheep-v1';
    var SAVE = {
        total: 0,
        rare: 0,
        snd: 1,
        vib: 1
    };
    var sndOn = true,
        vibOn = true;

    var PAL = [{
            id: 'white',
            name: T('雪白绵羊'),
            wool: '#f4f1ea',
            dark: '#ddd4c6',
            skin: '#f6dac9',
            rare: false,
            w: 28
        },
        {
            id: 'cream',
            name: T('奶油绵羊'),
            wool: '#f3e0b8',
            dark: '#e0c88a',
            skin: '#f3d2c0',
            rare: false,
            w: 16
        },
        {
            id: 'pink',
            name: T('粉棉花羊'),
            wool: '#f7c4d4',
            dark: '#e8a0b8',
            skin: '#f3d2c0',
            rare: false,
            w: 12
        },
        {
            id: 'coffee',
            name: T('咖啡绵羊'),
            wool: '#c4a07a',
            dark: '#a07850',
            skin: '#e8c4a0',
            rare: false,
            w: 10
        },
        {
            id: 'grey',
            name: T('灰灰绵羊'),
            wool: '#c8c8d0',
            dark: '#a0a0aa',
            skin: '#f3d2c0',
            rare: false,
            w: 10
        },
        {
            id: 'sky',
            name: T('天空蓝羊'),
            wool: '#a8d8f0',
            dark: '#7ab8d8',
            skin: '#f3d2c0',
            rare: true,
            w: 7
        },
        {
            id: 'mint',
            name: T('薄荷羊'),
            wool: '#b8e8c8',
            dark: '#7ec89a',
            skin: '#f3d2c0',
            rare: true,
            w: 5
        },
        {
            id: 'gold',
            name: T('金色绵羊'),
            wool: '#f0d060',
            dark: '#d4a020',
            skin: '#f3d2c0',
            rare: true,
            w: 3
        },
        {
            id: 'rainbow',
            name: T('彩虹羊'),
            wool: 'rainbow',
            dark: '#c0a0e0',
            skin: '#f3d2c0',
            rare: true,
            w: 3
        },
        {
            id: 'wolf',
            name: T('想理发的狼'),
            wool: '#d8d0c8',
            dark: '#b0a8a0',
            skin: '#d8c0a8',
            rare: true,
            w: 4
        },
        {
            id: 'cloud',
            name: T('云朵羊'),
            wool: '#ffffff',
            dark: '#e8f0ff',
            skin: '#f3d2c0',
            rare: true,
            w: 3
        }
    ];
    var RAINBOW = ['#ff6b8a', '#ffb347', '#ffe566', '#7ed957', '#6ec8ff', '#c9a0ff'];

    var G = {
        phase: 'menu',
        sheepNo: 1,
        pal: PAL[0],
        tufts: [],
        cut: 0,
        totalT: 0,
        shy: 0,
        done: false,
        buzz: false,
        clip: null,
        blinkT: 1.2,
        lid: 0,
        breath: 0,
        chew: 0,
        hintT: 0,
        cloudT: 0,
        shake: 0,
        flip: 1,
        tm: 0,
        doneT: 0,
        hop: 0,
        earT: 2,
        earFlick: 0,
        earSide: 0,
        spd: 0,
        clipV: 0
    };
    var sparks = [];
    var falling = [];
    var pile = [];
    var layout = {};
    var last = 0;
    var master = null;
    var AC = window.AudioContext || window.webkitAudioContext;
    var actx = null;
    var noiseBuf = null;
    var buzzNodes = null;
    var lastVib = 0;
    var lastBuzzCut = 0;

    function hexRGB(h) {
        h = String(h).replace('#', '');
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
    }

    function mix(a, b, t) {
        var A = hexRGB(a),
            B = hexRGB(b),
            o = '#';
        for (var i = 0; i < 3; i++) {
            var v = Math.round(A[i] + (B[i] - A[i]) * t);
            o += (v < 16 ? '0' : '') + v.toString(16);
        }
        return o;
    }

    function rgba(h, a) {
        var c = hexRGB(h);
        return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
    }

    function seeded(n) {
        var a = n >>> 0;
        return function() {
            a = (a + 0x6D2B79F5) >>> 0;
            var t = a;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    // 每个品种的脸/腿/皮肤颜色（真实绵羊：黑脸、奶油脸、棕脸……）
    var BREED = {
        white: { face: '#3b322e', leg: '#3b322e', skin: '#f6dccb', nose: '#6b5450' },
        cream: { face: '#cdae84', leg: '#cdae84', skin: '#f6ddc4', nose: '#c28f84' },
        pink: { face: '#f3d6c6', leg: '#f3d6c6', skin: '#f7dacf', nose: '#e3a0a0' },
        coffee: { face: '#59402f', leg: '#59402f', skin: '#e9c4a4', nose: '#7a5a4c' },
        grey: { face: '#55565d', leg: '#55565d', skin: '#f4d9ca', nose: '#7d6a68' },
        wolf: { face: '#8c8782', leg: '#706b67', skin: '#cdb9a6', nose: '#2c2422' },
        fancy: { face: '#f2d9c6', leg: '#f2d9c6', skin: '#f3d2c0', nose: '#e3a0a0' }
    };

    function breedOf(pal) {
        return BREED[pal.id] || BREED.fancy;
    }

    // ---- 毛团精灵图（离屏缓存：卷曲纹理 + 立体光影 + 自阴影） ----
    var SPR = { q: 0, map: {} };

    function sprQ() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        return Math.max(1.5, Math.min(3, (layout.u || 1) * dpr * 1.15));
    }

    function getSprite(col, shade, vi) {
        var q = sprQ();
        if (Math.abs(q - SPR.q) > 0.3) {
            SPR.q = q;
            SPR.map = {};
        }
        var key = col + '|' + shade + '|' + vi;
        var s = SPR.map[key];
        if (s) return s;
        var R = 24,
            S = Math.ceil(R * 2 * SPR.q);
        var c = document.createElement('canvas');
        c.width = c.height = S;
        var g = c.getContext('2d');
        g.scale(SPR.q, SPR.q);
        g.translate(R, R);
        var rnd = seeded(vi * 977 + shade * 131 + parseInt(col.substr(1), 16));
        var lobes = [
            [0, 0, 13.5]
        ];
        var k, a, d, rr;
        for (k = 0; k < 10; k++) {
            a = k / 10 * Math.PI * 2 + rnd() * 0.4;
            d = 8.5 + rnd() * 2.6;
            rr = 7.4 + rnd() * 2.6;
            lobes.push([Math.cos(a) * d, Math.sin(a) * d, rr]);
        }
        var light = mix(col, '#ffffff', 0.46 - shade * 0.05);
        var dark = mix(col, '#7a6a80', 0.2 + shade * 0.06);
        var edge = mix(col, '#5a4a60', 0.3 + shade * 0.04);
        // 外轮廓
        g.fillStyle = rgba(edge, 0.46);
        lobes.forEach(function(l) {
            g.beginPath();
            g.arc(l[0], l[1], l[2] + 1.2, 0, 6.2832);
            g.fill();
        });
        var gr = g.createLinearGradient(-5, -19, 4, 20);
        gr.addColorStop(0, light);
        gr.addColorStop(0.42, col);
        gr.addColorStop(1, dark);
        g.fillStyle = gr;
        lobes.forEach(function(l) {
            g.beginPath();
            g.arc(l[0], l[1], l[2], 0, 6.2832);
            g.fill();
        });
        // 每个小球的下沿自阴影
        g.fillStyle = rgba(dark, 0.22);
        lobes.forEach(function(l) {
            g.beginPath();
            g.arc(l[0] + 1, l[1] + l[2] * 0.42, l[2] * 0.7, 0, 6.2832);
            g.fill();
        });
        // 卷曲纹理
        g.lineCap = 'round';
        g.lineWidth = 0.95;
        for (k = 0; k < 8; k++) {
            a = rnd() * 6.28;
            d = rnd() * 11;
            g.strokeStyle = rgba(dark, 0.38);
            g.beginPath();
            g.arc(Math.cos(a) * d, Math.sin(a) * d + 1, 2.3 + rnd() * 2.2, rnd() * 6, rnd() * 6 + 4.2);
            g.stroke();
        }
        g.lineWidth = 1.1;
        for (k = 0; k < 6; k++) {
            a = 3.4 + rnd() * 2.2;
            d = 3 + rnd() * 9;
            g.strokeStyle = 'rgba(255,255,255,0.55)';
            g.beginPath();
            g.arc(Math.cos(a) * d - 1, Math.sin(a) * d - 1, 2 + rnd() * 2, rnd() * 6, rnd() * 6 + 3.6);
            g.stroke();
        }
        // 顶部柔光
        var hg = g.createRadialGradient(-5, -9, 1, -5, -9, 12);
        hg.addColorStop(0, 'rgba(255,255,255,' + (0.42 - shade * 0.07) + ')');
        hg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = hg;
        g.beginPath();
        g.arc(-5, -9, 12, 0, 6.2832);
        g.fill();
        SPR.map[key] = c;
        return c;
    }

    // 剪过后皮肤上的短茬纹理
    var STUB = null;

    function getStubble() {
        if (STUB) return STUB;
        var c = document.createElement('canvas');
        c.width = c.height = 128;
        var g = c.getContext('2d');
        var rnd = seeded(77);
        g.lineCap = 'round';
        for (var i = 0; i < 520; i++) {
            var x = rnd() * 128,
                y = rnd() * 128,
                a = 0.5 + rnd() * 1.6,
                l = 1.6 + rnd() * 2.4;
            g.strokeStyle = rnd() < 0.62 ? 'rgba(170,115,100,0.26)' : 'rgba(255,255,255,0.4)';
            g.lineWidth = 0.9 + rnd() * 0.5;
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
            g.stroke();
        }
        var p = ctx.createPattern(c, 'repeat');
        try {
            if (p && p.setTransform && window.DOMMatrix) p.setTransform(new DOMMatrix().scale(0.5, 0.5));
        } catch (e) {}
        STUB = p;
        return p;
    }

    function tuftWorld(t) {
        var L = layout,
            hop = G.hop || 0;
        return {
            x: L.ox + G.flip * t.lx * L.u,
            y: L.oy + t.ly * L.u - hop
        };
    }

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
        if (t - lastVib < 70) return;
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

    function startBuzz() {
        if (!sndOn || !actx || buzzNodes) return;
        var t = nowA();
        var g = actx.createGain();
        g.gain.value = 0.0001;
        g.connect(master);
        // 电机嗡鸣：两根略失谐的锯齿波 + 低通
        var o1 = actx.createOscillator(),
            o2 = actx.createOscillator();
        o1.type = 'sawtooth';
        o2.type = 'sawtooth';
        o1.frequency.value = 98;
        o2.frequency.value = 148;
        var lp = actx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 780;
        lp.Q.value = 1.2;
        var og = actx.createGain();
        og.gain.value = 0.55;
        o1.connect(lp);
        o2.connect(lp);
        lp.connect(og);
        og.connect(g);
        // 刀片往复的"嗒嗒嗒"：噪声被 ~46Hz 方波调制
        var src = actx.createBufferSource();
        src.buffer = getNoise();
        src.loop = true;
        var bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 3400;
        bp.Q.value = 1.1;
        var cg = actx.createGain();
        cg.gain.value = 0.5;
        var lfo = actx.createOscillator();
        lfo.type = 'square';
        lfo.frequency.value = 46;
        var lg = actx.createGain();
        lg.gain.value = 0.5;
        lfo.connect(lg);
        lg.connect(cg.gain);
        var chat = actx.createGain();
        chat.gain.value = 0.5;
        src.connect(bp);
        bp.connect(cg);
        cg.connect(chat);
        chat.connect(g);
        o1.start(t);
        o2.start(t);
        src.start(t);
        lfo.start(t);
        g.gain.setTargetAtTime(0.06, t, 0.04);
        buzzNodes = {
            src: src,
            o: o1,
            o2: o2,
            lfo: lfo,
            g: g,
            chat: chat
        };
    }

    function tuneBuzz() {
        if (!buzzNodes || !actx) return;
        var t = nowA(),
            v = G.spd || 0;
        try {
            buzzNodes.o.frequency.setTargetAtTime(98 + v * 34, t, 0.05);
            buzzNodes.o2.frequency.setTargetAtTime(148 + v * 52, t, 0.05);
            buzzNodes.lfo.frequency.setTargetAtTime(46 + v * 14, t, 0.05);
            buzzNodes.chat.gain.setTargetAtTime(0.35 + v * 0.9, t, 0.05);
        } catch (e) {}
    }


    function stopBuzz() {
        if (!buzzNodes) return;
        var t = nowA();
        var n = buzzNodes;
        try {
            n.g.gain.setTargetAtTime(0.0001, t, 0.04);
            setTimeout(function() {
                try {
                    n.src.stop();
                    n.o.stop();
                    if (n.o2) n.o2.stop();
                    if (n.lfo) n.lfo.stop();
                } catch (e) {}
            }, 120);
        } catch (e) {}
        buzzNodes = null;
    }

    function playSnip() {
        if (!sndOn || !actx) return;
        var t = nowA();
        // 剪刀咬合的"咔"：短促高频噪声 + 刀片金属共振
        var src = actx.createBufferSource();
        src.buffer = getNoise();
        var hp = actx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 2200 + Math.random() * 1200;
        var bp = actx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 4200 + Math.random() * 1500;
        bp.Q.value = 1.4;
        var g = actx.createGain();
        envGain(g, t, 0.001, 0.3, 0.004, 0.035, 0.07);
        src.connect(hp);
        hp.connect(bp);
        bp.connect(g);
        g.connect(master);
        src.start(t, Math.random() * 0.5);
        src.stop(t + 0.06);
        // 羊毛断开的"噗"：很轻的低频软响
        var o = actx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(170 + Math.random() * 40, t);
        o.frequency.exponentialRampToValueAtTime(70, t + 0.07);
        var g2 = actx.createGain();
        envGain(g2, t, 0.003, 0.3, 0.01, 0.06, 0.05);
        o.connect(g2);
        g2.connect(master);
        o.start(t);
        o.stop(t + 0.1);
        // 软软的毛团摩擦
        var s2 = actx.createBufferSource();
        s2.buffer = getNoise();
        var lp = actx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 1100;
        var g3 = actx.createGain();
        envGain(g3, t, 0.006, 0.4, 0.02, 0.09, 0.035);
        s2.connect(lp);
        lp.connect(g3);
        g3.connect(master);
        s2.start(t, Math.random() * 0.5);
        s2.stop(t + 0.14);
    }


    function playBaa(shy) {
        if (!sndOn || !actx) return;
        var t = nowA();
        var f0 = shy ? 400 : 330;
        var f1 = shy ? 270 : 215;
        var dur = shy ? 0.95 : 0.85;
        var out = actx.createGain();
        envGain(out, t, 0.04, 0.7, dur * 0.5, 0.3, shy ? 0.2 : 0.24);
        out.connect(master);
        // 咩叫的"粗糙感"：~30Hz 的幅度颤动
        var trem = actx.createGain();
        trem.gain.value = 0.65;
        var tl = actx.createOscillator();
        tl.frequency.value = 29;
        var tg = actx.createGain();
        tg.gain.value = 0.35;
        tl.connect(tg);
        tg.connect(trem.gain);
        trem.connect(out);
        // 两个共振峰（鼻音）
        var fa = actx.createBiquadFilter(),
            fb = actx.createBiquadFilter();
        fa.type = 'bandpass';
        fa.frequency.value = 780;
        fa.Q.value = 3.2;
        fb.type = 'bandpass';
        fb.frequency.value = 1750;
        fb.Q.value = 4;
        var ga = actx.createGain(),
            gb = actx.createGain();
        ga.gain.value = 1;
        gb.gain.value = 0.55;
        fa.connect(ga);
        fb.connect(gb);
        ga.connect(trem);
        gb.connect(trem);
        var vib = actx.createOscillator();
        vib.frequency.value = 6.5;
        var vg = actx.createGain();
        vg.gain.value = 9;
        vib.connect(vg);
        [0, 1].forEach(function(k) {
            var o = actx.createOscillator();
            o.type = 'sawtooth';
            o.detune.value = k ? 14 : -10;
            o.frequency.setValueAtTime(f0 * 0.85, t);
            o.frequency.exponentialRampToValueAtTime(f0, t + 0.07);
            o.frequency.setValueAtTime(f0, t + 0.1);
            o.frequency.exponentialRampToValueAtTime(f1 * 1.2, t + 0.3);
            o.frequency.setValueAtTime(f1 * 1.2, t + 0.45);
            o.frequency.exponentialRampToValueAtTime(f1 * 0.8, t + dur);
            vg.connect(o.frequency);
            o.connect(fa);
            o.connect(fb);
            o.start(t);
            o.stop(t + dur + 0.05);
        });
        vib.start(t);
        vib.stop(t + dur + 0.05);
        tl.start(t);
        tl.stop(t + dur + 0.05);
    }


    function playCheer() {
        if (!sndOn || !actx) return;
        var t = nowA();
        var notes = [523.25, 659.25, 783.99];
        for (var i = 0; i < notes.length; i++) {
            var o = actx.createOscillator();
            o.type = 'triangle';
            o.frequency.value = notes[i];
            var g = actx.createGain();
            envGain(g, t + i * 0.09, 0.01, 0.6, 0.08, 0.2, 0.12);
            o.connect(g);
            g.connect(master);
            o.start(t + i * 0.09);
            o.stop(t + i * 0.09 + 0.36);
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
        $('lvl').textContent = T('第 ') + G.sheepNo + T(' 只 · ') + (G.pal ? G.pal.name : T('绵羊'));
        $('rareN').textContent = String(SAVE.total);
        var left = G.totalT ? (G.totalT - G.cut) : 0;
        var pct = G.totalT ? Math.round(G.cut / G.totalT * 100) : 0;
        $('fillMilk').style.width = pct + '%';
        $('fillWord').textContent = G.done ? T('剪光啦') : (pct === 0 ? T('开始剪') : (T('还剩 ') + left + T(' 团')));
        $('btnSnd').textContent = sndOn ? '🔊' : '🔇';
        $('btnSnd').className = 'mini' + (sndOn ? '' : ' off');
        $('btnVib').textContent = vibOn ? '📳' : '📴';
        $('btnVib').className = 'mini' + (vibOn ? '' : ' off');
    }

    function showBest() {
        var parts = [];
        if (SAVE.total) parts.push(T('累计已剪 ') + SAVE.total + T(' 只'));
        if (SAVE.rare) parts.push(T('稀有 ') + SAVE.rare + T(' 只'));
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
        // 羊在自己的坐标里宽约 290 单位（头尖到屁股），高约 190；按屏幕宽高取能放下的最大尺寸
        var u = land ? Math.min(w * 0.94 / 312, h / 480) : Math.min(w * 0.94 / 312, h / 620);
        var groundY = land ? h * 0.88 : h * 0.76;
        var cx = w * 0.5;
        layout = {
            w: w,
            h: h,
            land: land,
            s: s,
            u: u,
            groundY: groundY,
            cx: cx,
            cy: groundY - 108 * u,
            ox: cx + 25 * u * (G.flip || 1),
            oy: groundY - 108 * u,
            pileX: cx,
            pileY: groundY - 8
        };
    }


    function pickPal() {
        var sum = 0,
            i;
        for (i = 0; i < PAL.length; i++) sum += PAL[i].w;
        var r = Math.random() * sum;
        for (i = 0; i < PAL.length; i++) {
            r -= PAL[i].w;
            if (r <= 0) return PAL[i];
        }
        return PAL[0];
    }

    function tuftColor(pal, i) {
        if (pal.id === 'rainbow') return RAINBOW[i % RAINBOW.length];
        return (i % 3 === 0) ? mix(pal.wool, pal.dark, 0.45) : pal.wool;
    }

    function makeTufts() {
        var tufts = [];
        var i, j, x, y;
        for (j = -7; j <= 5; j++) {
            for (i = -11; i <= 11; i++) {
                x = 5 + (i + (j & 1 ? 0.5 : 0)) * 14.2;
                y = -8 + j * 12.4;
                var a = (x - 5) / 112,
                    b = (y + 8) / 70,
                    c = (x + 92) / 26,
                    d = (y + 18) / 40;
                if (a * a + b * b > 1 && c * c + d * d > 1) continue;
                if (y > 60) continue;
                var ly = y + rand(-2.5, 2.5);
                tufts.push({
                    lx: x + rand(-2.5, 2.5),
                    ly: ly,
                    r: rand(13.5, 18),
                    cut: false,
                    head: false,
                    ph: rand(0, Math.PI * 2),
                    colI: tufts.length,
                    sh: clamp(Math.floor((ly + 78) / 150 * 4), 0, 3),
                    vi: (Math.random() * 3) | 0
                });
            }
        }
        // 头顶刘海 + 尾巴上的毛
        [
            [-120, -38, 11],
            [-131, -35, 10],
            [-110, -37, 10]
        ].forEach(function(p) {
            tufts.push({ lx: p[0], ly: p[1], r: p[2], cut: false, head: true, ph: rand(0, 6), colI: tufts.length, sh: 0, vi: (Math.random() * 3) | 0 });
        });
        [
            [105, -27, 10],
            [110, -17, 9]
        ].forEach(function(p) {
            tufts.push({ lx: p[0], ly: p[1], r: p[2], cut: false, head: false, ph: rand(0, 6), colI: tufts.length, sh: 1, vi: (Math.random() * 3) | 0 });
        });
        return tufts;
    }


    function startSheep(keepPile) {
        G.phase = 'play';
        G.pal = pickPal();
        G.flip = Math.random() < 0.5 ? -1 : 1;
        resize();
        G.tufts = makeTufts();
        G.tid = (G.tid || 0) + 1;
        G.cut = 0;
        G.totalT = G.tufts.length;
        G.shy = 0;
        G.done = false;
        G.doneT = 0;
        G.hop = 0;
        G.buzz = false;
        G.clip = null;
        G.shake = 0;
        G.chew = 0;
        if (!keepPile) pile.length = 0;
        else if (pile.length > 70) pile.splice(0, pile.length - 70);
        pileVer++;
        falling.length = 0;
        sparks.length = 0;
        $('start').classList.remove('show');
        $('result').classList.remove('show');
        updateHud();
        hint(T('按住，用电推子在羊毛上滑过～'), 2.4);
    }


    function nextSheep() {
        G.sheepNo += 1;
        startSheep(true);
    }

    function shearDone() {
        if (G.done) return;
        G.done = true;
        G.doneT = 0;
        G.phase = 'result';
        G.shy = 1;
        G.clip = null;
        stopBuzz();
        SAVE.total += 1;
        if (G.pal.rare) SAVE.rare += 1;
        persist();
        showBest();
        updateHud();
        playBaa(true);
        playCheer();
        vib([18, 40, 18]);
        var L = layout,
            k;
        for (k = 0; k < 22; k++) {
            sparks.push({
                kind: k % 3 === 0 ? 'heart' : 'star',
                x: L.ox + rand(-120, 120) * L.u,
                y: L.oy + rand(-60, 40) * L.u,
                vx: rand(-30, 30),
                vy: rand(-120, -40),
                life: rand(1.1, 1.9),
                age: 0,
                r: rand(4, 8) * L.u
            });
        }
        var lg0 = (window.PK_I18N && PK_I18N.lang && PK_I18N.lang()) || 'zh';
        var title = G.pal.id === 'wolf' ? T('剪完才发现……是狼？') : (G.pal.name + (lg0 === 'en' ? ' ' : '') + T('剪光啦！'));
        $('resT').textContent = title;
        $('resStars').textContent = G.pal.rare ? '✨🐑✨' : '🐑✂️☁️';
        var msg = G.pal.id === 'wolf' ?
            T('它红着脸说：我、我也只是想理个发……') :
            T('小羊变得光秃秃的，害羞地咩了一声。已剪 ') + SAVE.total + T(' 只。');
        $('resTxt').textContent = msg;
        setTimeout(function() {
            if (G.phase === 'result') $('result').classList.add('show');
        }, 1500);
        hint(G.pal.id === 'wolf' ? T('是一只想理发的狼') : T('剪光啦，它好害羞'), 2);
    }


    function cutTuft(t, cx, cy) {
        if (t.cut) return;
        t.cut = true;
        G.cut += 1;
        G.shake = 0.5;
        var L = layout,
            u = L.u;
        var col = tuftColor(G.pal, t.colI);
        var dirx = cx < L.cx ? -1 : 1;
        // 整块羊毛团脱落：先被推子顶起一点，再打着旋飘落
        falling.push({
            x: cx,
            y: cy,
            vx: dirx * rand(10, 70) * u + rand(-40, 40),
            vy: rand(-170, -50),
            r: t.r * u * 0.85,
            rot: rand(0, 6.28),
            vr: rand(-5, 5),
            col: col,
            sh: t.sh,
            vi: t.vi,
            ph: rand(0, 6.28),
            floorY: L.groundY + (Math.random() < 0.15 ? rand(9, 13) : rand(-7, 6)) * u,
            settled: false
        });
        // 细小的绒毛飞散
        for (var k = 0; k < 3 && sparks.length < 90; k++) {
            sparks.push({
                kind: 'fluff',
                x: cx + rand(-8, 8),
                y: cy + rand(-8, 8),
                vx: rand(-60, 60),
                vy: rand(-80, 10),
                life: rand(0.6, 1.1),
                age: 0,
                r: rand(1.3, 2.8) * u,
                col: col
            });
        }
        var now = performance.now();
        if (now - lastBuzzCut > 70) {
            lastBuzzCut = now;
            playSnip();
            vib(6);
        }
        updateHud();
        if (G.cut >= G.totalT) shearDone();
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
        if (G.phase !== 'play' || G.done) return;
        var p = canvasPos(e);
        G.clip = {
            x: p.x,
            y: p.y,
            id: p.id
        };
        G.buzz = true;
        startBuzz();
        try {
            cv.setPointerCapture(e.pointerId);
        } catch (err) {}
        shearAt(p.x, p.y);
        e.preventDefault();
    }

    function pointerMove(e) {
        if (!G.clip || G.clip.id !== e.pointerId) return;
        var p = canvasPos(e);
        var now = performance.now();
        var dtm = Math.max(8, now - (G.clip.t || now - 16));
        var d = Math.hypot(p.x - G.clip.x, p.y - G.clip.y);
        G.clipV = Math.max(G.clipV, d / dtm * 1000);
        G.clip.t = now;
        G.clip.x = p.x;
        G.clip.y = p.y;
        shearAt(p.x, p.y);
        e.preventDefault();
    }


    function pointerUp(e) {
        if (G.clip && G.clip.id === e.pointerId) {
            G.clip = null;
            G.buzz = false;
            stopBuzz();
        }
    }

    function shearAt(x, y) {
        var L = layout,
            u = L.u;
        var rad = 25 * u;
        for (var i = 0; i < G.tufts.length; i++) {
            var t = G.tufts[i];
            if (t.cut) continue;
            var w = tuftWorld(t);
            var dx = x - w.x,
                dy = y - w.y;
            var rr = rad + t.r * u * 0.4;
            if (dx * dx + dy * dy < rr * rr) {
                cutTuft(t, w.x, w.y);
            }
        }
    }


    function update(dt) {
        G.breath += dt * 2;
        G.tm += dt;
        G.cloudT += dt * 0.1;
        G.chew += dt * 3;
        G.blinkT -= dt;
        if (G.blinkT < 0) {
            G.lid = 1;
            G.blinkT = 1.8 + Math.random() * 2.8;
            if (Math.random() < 0.25) G.blinkT = 0.25; // 偶尔连眨两下
        }
        if (G.lid > 0) {
            G.lid -= dt * 7;
            if (G.lid < 0) G.lid = 0;
        }
        // 耳朵偶尔抖一下、尾巴摇
        G.earT -= dt;
        if (G.earT < 0) {
            G.earFlick = 1;
            G.earSide = Math.random() < 0.5 ? 0 : 1;
            G.earT = 1.6 + Math.random() * 3.4;
        }
        if (G.earFlick > 0) G.earFlick = Math.max(0, G.earFlick - dt * 2.4);
        if (G.hintT > 0) {
            G.hintT -= dt;
            if (G.hintT <= 0) hint('');
        }
        if (G.shake > 0) G.shake = Math.max(0, G.shake - dt * 3);
        if (G.shy > 0 && G.shy < 8) G.shy += dt;
        if (G.done) {
            G.doneT += dt;
            // 剪完开心地蹦两下
            G.hop = G.doneT < 1.5 ? Math.abs(Math.sin(G.doneT * 7.5)) * 11 * layout.u * Math.exp(-G.doneT * 1.7) : 0;
        }
        // 推子移动速度（平滑）→ 影响电机声
        var sp = G.clip ? Math.min(1, G.clipV / 1400) : 0;
        G.spd += (sp - G.spd) * Math.min(1, dt * 10);
        G.clipV *= 0.8;
        tuneBuzz();
        var L = layout,
            i, f;
        for (i = falling.length - 1; i >= 0; i--) {
            f = falling[i];
            f.vy += 760 * dt;
            f.vy *= (1 - 1.1 * dt);
            f.x += (f.vx + Math.sin(G.tm * 7 + f.ph) * 26) * dt;
            f.y += f.vy * dt;
            f.rot += f.vr * dt;
            f.vx *= (1 - 0.8 * dt);
            if (f.x < 18) f.x = 18;
            if (f.x > L.w - 18) f.x = L.w - 18;
            var floor = f.floorY - pileHeightAt(f.x, f.floorY);
            if (f.y + f.r * 0.45 > floor) {
                f.y = floor - f.r * 0.45;
                f.settled = true;
                f.front = f.floorY > L.groundY + 8 * L.u && Math.abs(f.x - L.ox) > 120 * L.u;
                pile.push(f);
                falling.splice(i, 1);
                if (pile.length > 170) pile.shift();
                pileVer++;
            }
        }
        for (i = sparks.length - 1; i >= 0; i--) {
            f = sparks[i];
            f.age += dt;
            if (f.age >= f.life) {
                sparks.splice(i, 1);
                continue;
            }
            f.x += f.vx * dt;
            f.y += f.vy * dt;
            if (f.kind === 'fluff') {
                f.vy += 90 * dt;
                f.vx *= (1 - 1.5 * dt);
            } else {
                f.vy += 20 * dt;
            }
        }
    }


    function pileHeightAt(x, fy) {
        var n = 0,
            r = layout.u * 14;
        for (var i = pile.length - 1; i >= 0; i--) {
            var p = pile[i];
            if (Math.abs(p.x - x) < r && Math.abs(p.floorY - fy) < 9 * layout.u) n++;
        }
        return Math.min(n * r * 0.14, 16 * layout.u);
    }


    function ellipse(x, cx, cy, rx, ry) {
        x.beginPath();
        x.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, Math.PI * 2);
    }

    var BGB = false,
        BGL = { c: null, key: '' };

    function drawBgCached() {
        var L = layout,
            dpr = Math.min(window.devicePixelRatio || 1, 2);
        var key = L.w + '|' + L.h + '|' + L.groundY + '|' + L.s + '|' + dpr;
        if (BGL.key !== key || !BGL.c) {
            if (!BGL.c) BGL.c = document.createElement('canvas');
            BGL.c.width = Math.ceil(L.w * dpr);
            BGL.c.height = Math.ceil(L.h * dpr);
            var g2 = BGL.c.getContext('2d');
            g2.setTransform(dpr, 0, 0, dpr, 0, 0);
            var old = ctx;
            ctx = g2;
            BGB = true;
            try {
                drawBg();
            } finally {
                BGB = false;
                ctx = old;
            }
            BGL.key = key;
        }
        ctx.drawImage(BGL.c, 0, 0, L.w, L.h);
        // 云（会动，所以不进缓存）
        var x = ctx,
            t = G.cloudT;
        x.fillStyle = 'rgba(255,255,255,0.9)';

        function cl(cx, cy, sc) {
            x.save();
            x.translate(cx, cy);
            x.scale(sc, sc);
            ellipse(x, 0, 0, 30, 16);
            x.fill();
            ellipse(x, 24, 4, 20, 13);
            x.fill();
            ellipse(x, -22, 5, 18, 12);
            x.fill();
            x.restore();
        }
        cl((t * 30 + 80) % (L.w + 160) - 80, L.h * 0.14, L.s);
        cl((t * 22 + L.w * 0.55) % (L.w + 160) - 80, L.h * 0.2, L.s * 0.9);
    }

    function drawBg() {
        var L = layout,
            x = ctx;
        var g = x.createLinearGradient(0, 0, 0, L.h);
        g.addColorStop(0, '#b8e0ff');
        g.addColorStop(0.55, '#e8f6ff');
        g.addColorStop(1, '#b8e080');
        x.fillStyle = g;
        x.fillRect(0, 0, L.w, L.h);
        x.fillStyle = 'rgba(255,255,255,0.9)';

        function cloud(cx, cy, sc) {
            x.save();
            x.translate(cx, cy);
            x.scale(sc, sc);
            ellipse(x, 0, 0, 30, 16);
            x.fill();
            ellipse(x, 24, 4, 20, 13);
            x.fill();
            ellipse(x, -22, 5, 18, 12);
            x.fill();
            x.restore();
        }
        var t = G.cloudT;
        if (!BGB) {
            cloud((t * 30 + 80) % (L.w + 160) - 80, L.h * 0.14, L.s);
            cloud((t * 22 + L.w * 0.55) % (L.w + 160) - 80, L.h * 0.2, L.s * 0.9);
        }
        // hills + meadow
        x.fillStyle = '#8ed45e';
        x.beginPath();
        x.moveTo(0, L.groundY - 70 * L.s);
        x.quadraticCurveTo(L.w * 0.3, L.groundY - 140 * L.s, L.w * 0.55, L.groundY - 60 * L.s);
        x.quadraticCurveTo(L.w * 0.8, L.groundY - 10 * L.s, L.w, L.groundY - 80 * L.s);
        x.lineTo(L.w, L.h);
        x.lineTo(0, L.h);
        x.fill();
        x.fillStyle = '#7bc84a';
        x.fillRect(0, L.groundY, L.w, L.h - L.groundY + 2);
        x.fillStyle = '#6aaa3c';
        var i, seed = 3;
        for (i = 0; i < 50; i++) {
            seed = (seed * 1103515245 + 12345) & 0x7fffffff;
            var gx = (seed % 1000) / 1000 * L.w;
            seed = (seed * 1103515245 + 12345) & 0x7fffffff;
            var gy = L.groundY + 4 + (seed % 1000) / 1000 * 16 * L.s;
            x.fillRect(gx, gy, 2, 7 * L.s);
        }
        // fence far
        x.strokeStyle = 'rgba(120,80,40,0.35)';
        x.lineWidth = 3 * L.s;
        x.beginPath();
        x.moveTo(0, L.groundY - 28 * L.s);
        x.lineTo(L.w, L.groundY - 28 * L.s);
        x.stroke();
    }

    // 地上的毛堆：画到离屏画布缓存，有新毛团落地才重画
    var PC = [{ c: null, key: '' }, { c: null, key: '' }];
    var pileVer = 0;

    function drawClump(x, p) {
        var sp = getSprite(p.col, p.sh, p.vi);
        var hs = p.r * 1.45;
        x.save();
        x.translate(p.x, p.y);
        x.rotate(p.rot);
        x.drawImage(sp, -hs, -hs, hs * 2, hs * 2);
        x.restore();
    }

    function drawPile(front) {
        var x = ctx,
            L = layout,
            i;
        if (front === 'fall') {
            for (i = 0; i < falling.length; i++) drawClump(x, falling[i]);
            return;
        }
        var P = PC[front ? 1 : 0];
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var y0 = Math.max(0, L.groundY - 70 * L.u),
            y1 = Math.min(L.h, L.groundY + 40 * L.u);
        var key = pileVer + '|' + L.w + '|' + L.h + '|' + L.u.toFixed(3) + '|' + dpr;
        if (P.key !== key || !P.c) {
            if (!P.c) P.c = document.createElement('canvas');
            P.c.width = Math.ceil(L.w * dpr);
            P.c.height = Math.ceil((y1 - y0) * dpr);
            var g2 = P.c.getContext('2d');
            g2.setTransform(dpr, 0, 0, dpr, 0, -y0 * dpr);
            g2.clearRect(0, y0, L.w, y1 - y0);
            for (i = 0; i < pile.length; i++)
                if (!!pile[i].front === !!front) drawClump(g2, pile[i]);
            P.key = key;
        }
        x.drawImage(P.c, 0, y0, L.w, y1 - y0);
    }

    function drawSparks() {
        var x = ctx,
            i, f, a;
        for (i = 0; i < sparks.length; i++) {
            f = sparks[i];
            a = 1 - f.age / f.life;
            if (f.kind === 'fluff') {
                x.fillStyle = rgba(f.col, Math.min(1, a * 1.4));
                x.beginPath();
                x.arc(f.x, f.y, f.r, 0, 6.2832);
                x.fill();
            } else if (f.kind === 'star') {
                x.save();
                x.translate(f.x, f.y);
                x.rotate(f.age * 2);
                x.globalAlpha = Math.min(1, a * 1.6);
                x.fillStyle = '#ffe36a';
                x.beginPath();
                for (var k = 0; k < 8; k++) {
                    var rr = k % 2 ? f.r * 0.38 : f.r;
                    x.lineTo(Math.cos(k * Math.PI / 4) * rr, Math.sin(k * Math.PI / 4) * rr);
                }
                x.closePath();
                x.fill();
                x.restore();
            } else {
                x.save();
                x.translate(f.x, f.y);
                x.globalAlpha = Math.min(1, a * 1.6);
                x.fillStyle = '#ff7f9f';
                var h = f.r;
                x.beginPath();
                x.moveTo(0, h * 0.9);
                x.bezierCurveTo(-h * 1.5, -h * 0.1, -h * 0.5, -h * 1.1, 0, -h * 0.35);
                x.bezierCurveTo(h * 0.5, -h * 1.1, h * 1.5, -h * 0.1, 0, h * 0.9);
                x.fill();
                x.restore();
            }
        }
    }


    function woolCol(t) {
        return tuftColor(G.pal, t.colI);
    }

    // 皮肤身体（脖子 + 躯干）画到离屏画布里缓存，换羊/换尺寸才重画
    var SK = { x0: -130, y0: -70, x1: 120, y1: 72, c: null, key: '' };

    function bodyPathOn(x) {
        x.beginPath();
        x.moveTo(-76, -46);
        x.bezierCurveTo(-50, -57, -28, -50, -6, -48);
        x.bezierCurveTo(26, -46, 50, -54, 80, -58);
        x.bezierCurveTo(100, -60, 112, -40, 110, -12);
        x.bezierCurveTo(109, 12, 102, 28, 90, 38);
        x.bezierCurveTo(78, 46, 66, 40, 52, 42);
        x.bezierCurveTo(24, 48, -6, 62, -40, 60);
        x.bezierCurveTo(-70, 58, -90, 44, -98, 16);
        x.bezierCurveTo(-103, -10, -98, -34, -76, -46);
        x.closePath();
    }

    function getSkinLayer(skin) {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var q = clamp(layout.u * dpr, 1, 3);
        var key = skin + '|' + q.toFixed(2);
        if (SK.key === key && SK.c) return SK;
        if (!SK.c) SK.c = document.createElement('canvas');
        SK.c.width = Math.ceil((SK.x1 - SK.x0) * q);
        SK.c.height = Math.ceil((SK.y1 - SK.y0) * q);
        var x = SK.c.getContext('2d');
        x.setTransform(q, 0, 0, q, -SK.x0 * q, -SK.y0 * q);
        var skinLight = mix(skin, '#ffffff', 0.42),
            skinDark = mix(skin, '#c9a08c', 0.34);
        x.save();
        var ng = x.createLinearGradient(0, -48, 0, 34);
        ng.addColorStop(0, skinLight);
        ng.addColorStop(0.5, skin);
        ng.addColorStop(1, skinDark);
        x.fillStyle = ng;
        x.beginPath();
        x.moveTo(-66, -44);
        x.bezierCurveTo(-88, -42, -104, -34, -113, -26);
        x.lineTo(-116, 12);
        x.bezierCurveTo(-108, 22, -96, 30, -82, 34);
        x.lineTo(-62, 30);
        x.closePath();
        x.fill();
        x.restore();

        // ---- 身体（皮肤，这是剪光后看到的主体）----
        x.save();
        x.translate(5, 58);
        x.scale(0.93, 1);
        x.translate(-5, -58);
        bodyPathOn(x);
        var bg = x.createLinearGradient(0, -56, 0, 60);
        bg.addColorStop(0, skinLight);
        bg.addColorStop(0.38, skin);
        bg.addColorStop(1, skinDark);
        x.fillStyle = bg;
        x.fill();
        x.save();
        bodyPathOn(x);
        x.clip();
        // 肩、臀的体积高光
        var rg = x.createRadialGradient(-48, -14, 4, -48, -14, 46);
        rg.addColorStop(0, 'rgba(255,255,255,0.30)');
        rg.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = rg;
        x.fillRect(-100, -60, 120, 120);
        rg = x.createRadialGradient(62, -10, 4, 62, -10, 48);
        rg.addColorStop(0, 'rgba(255,255,255,0.30)');
        rg.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = rg;
        x.fillRect(10, -60, 110, 120);
        // 肋骨、肩与大腿的褶皱阴影
        x.lineCap = 'round';
        x.strokeStyle = rgba(skinDark, 0.3);
        x.lineWidth = 2.2;
        for (var rb = 0; rb < 5; rb++) {
            x.beginPath();
            x.moveTo(-26 + rb * 11, -26);
            x.quadraticCurveTo(-18 + rb * 11, 8, -30 + rb * 11, 40);
            x.stroke();
        }
        // 肩胛与大腿的肌肉块
        var mg = x.createRadialGradient(-62, 2, 2, -62, 4, 38);
        mg.addColorStop(0, 'rgba(255,255,255,0.20)');
        mg.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = mg;
        x.beginPath();
        x.ellipse(-62, 6, 26, 36, 0.1, 0, 6.2832);
        x.fill();
        mg = x.createRadialGradient(80, 4, 2, 80, 6, 44);
        mg.addColorStop(0, 'rgba(255,255,255,0.22)');
        mg.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = mg;
        x.beginPath();
        x.ellipse(80, 8, 28, 42, -0.12, 0, 6.2832);
        x.fill();
        x.strokeStyle = rgba(skinDark, 0.5);
        x.lineWidth = 3;
        x.beginPath();
        x.moveTo(-40, -36);
        x.quadraticCurveTo(-34, -4, -50, 38);
        x.stroke();
        x.beginPath();
        x.moveTo(50, -46);
        x.quadraticCurveTo(46, -4, 58, 40);
        x.stroke();
        x.strokeStyle = rgba(skinDark, 0.28);
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(88, -28);
        x.quadraticCurveTo(70, 6, 84, 36);
        x.stroke();
        // 脊背线
        x.strokeStyle = rgba(skinDark, 0.3);
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(-72, -46);
        x.quadraticCurveTo(0, -50, 82, -56);
        x.stroke();
        // 腹部阴影
        var ag = x.createLinearGradient(0, 14, 0, 56);
        ag.addColorStop(0, 'rgba(150,95,80,0)');
        ag.addColorStop(1, 'rgba(150,95,80,0.30)');
        x.fillStyle = ag;
        x.fillRect(-100, 14, 210, 50);
        // 两端边缘暗角（圆筒感）
        var eg = x.createLinearGradient(-96, 0, 106, 0);
        eg.addColorStop(0, 'rgba(150,95,80,0.22)');
        eg.addColorStop(0.12, 'rgba(150,95,80,0)');
        eg.addColorStop(0.88, 'rgba(150,95,80,0)');
        eg.addColorStop(1, 'rgba(150,95,80,0.22)');
        x.fillStyle = eg;
        x.fillRect(-100, -60, 210, 120);
        // 短茬
        var stub = getStubble();
        if (stub) {
            x.fillStyle = stub;
            x.fillRect(-100, -60, 210, 120);
        }
        x.restore();
        bodyPathOn(x);
        x.strokeStyle = rgba(mix(skin, '#9a6a5a', 0.5), 0.42);
        x.lineWidth = 1.5;
        x.stroke();
        x.restore();

        SK.key = key;
        return SK;
    }

    // 羊毛层：只在有毛团被剪掉/换羊/换尺寸时重画
    var WL = { x0: -148, y0: -104, x1: 148, y1: 84, c: null, key: '' };

    function getWoolLayer() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var q = clamp(layout.u * dpr, 1, 3);
        var key = G.cut + '|' + G.tufts.length + '|' + G.tid + '|' + G.pal.id + '|' + q.toFixed(2);
        if (WL.key === key && WL.c) return WL;
        if (!WL.c) WL.c = document.createElement('canvas');
        WL.c.width = Math.ceil((WL.x1 - WL.x0) * q);
        WL.c.height = Math.ceil((WL.y1 - WL.y0) * q);
        var x = WL.c.getContext('2d');
        x.setTransform(q, 0, 0, q, -WL.x0 * q, -WL.y0 * q);
        x.clearRect(WL.x0, WL.y0, WL.x1 - WL.x0, WL.y1 - WL.y0);
        var list = G.tufts;
        var ord = G._ord;
        if (!ord || ord.length !== list.length || G._ordTid !== G.tid) {
            G._ordTid = G.tid;
            ord = G._ord = list.map(function(t, i) {
                return i;
            }).sort(function(a, b) {
                return list[b].ly - list[a].ly;
            });
        }
        // 从下往上画，上面的毛团把下沿阴影投到下一排上
        for (var oi = 0; oi < ord.length; oi++) {
            var t = list[ord[oi]];
            if (t.cut || t.head) continue;
            var h2 = t.r * 1.45;
            x.drawImage(getSprite(tuftColor(G.pal, t.colI), t.sh, t.vi), t.lx - h2, t.ly - h2, h2 * 2, h2 * 2);
        }
        WL.key = key;
        return WL;
    }

    function drawSheep() {
        var L = layout,
            x = ctx,
            u = L.u;
        var br = breedOf(G.pal);
        var face = br.face,
            leg = br.leg,
            skin = br.skin;
        var legFar = mix(leg, '#000000', 0.28);
        var shy = G.done ? Math.min(1, G.doneT * 1.4) : 0;
        var leftover = G.totalT - G.cut;
        var fluffy = leftover / Math.max(1, G.totalT);
        var tm = G.tm;
        var shakeX = Math.sin(G.shake * 22) * 2.2 * G.shake * u;
        var bre = Math.sin(G.breath);
        var wolfDone = G.pal.id === 'wolf' && G.done;

        // 地面阴影
        x.fillStyle = 'rgba(40,60,20,0.22)';
        ellipse(x, L.ox + shakeX, L.groundY + 1 * u, (86 + 34 * fluffy) * u, 11 * u);
        x.fill();

        x.save();
        x.translate(L.ox + shakeX, L.oy - G.hop);
        x.scale(u * G.flip, u);

        function hoof(px, py, col) {
            x.fillStyle = col;
            x.beginPath();
            x.moveTo(px - 4.6, py - 8);
            x.lineTo(px + 3.6, py - 8);
            x.lineTo(px + 4.6, py);
            x.quadraticCurveTo(px - 1, py + 1.6, px - 6.4, py);
            x.closePath();
            x.fill();
            x.fillStyle = 'rgba(255,255,255,0.18)';
            x.fillRect(px - 3.6, py - 7, 1.6, 5);
        }

        function limb(pts, w, col) {
            x.strokeStyle = col;
            x.lineCap = 'round';
            x.lineJoin = 'round';
            x.lineWidth = w;
            x.beginPath();
            x.moveTo(pts[0], pts[1]);
            for (var i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]);
            x.stroke();
        }

        function legTop(kind, px, col, w) {
            if (kind === 'f') limb([px + 1, 28, px + 0.5, 60], w * 1.7, col);
            else limb([px - 2, 20, px + 6, 50], w * 2.4, col);
        }

        function legLow(kind, px, col, hc, w) {
            if (kind === 'f') {
                limb([px + 0.8, 52, px, 78, px + 1.5, 99], w, col);
                x.fillStyle = col;
                ellipse(x, px + 0.5, 79, w * 0.6, 5);
                x.fill();
                hoof(px - 0.5, 108, hc);
            } else {
                limb([px + 6, 48, px + 9, 62, px + 5, 80, px + 3, 99], w, col);
                x.fillStyle = col;
                ellipse(x, px + 8.6, 68, w * 0.66, 6);
                x.fill();
                hoof(px + 2.5, 108, hc);
            }
        }
        var hoofCol = G.pal.id === 'wolf' ? '#2c2422' : '#2b2320';
        // 远侧的腿（更暗）
        var skinFar = mix(skin, '#8a5a4a', 0.28);
        var hoofFar = mix(hoofCol, '#000000', 0.3);
        legTop('f', -44, skinFar, 9.4);
        legTop('h', 44, skinFar, 10);
        legLow('f', -44, legFar, hoofFar, 9.4);
        legLow('h', 44, legFar, hoofFar, 10);
        legTop('f', -64, skin, 10.6);
        legTop('h', 62, skin, 11.6);

        // 尾巴
        var sw = Math.sin(tm * 2.1) * 0.12 + Math.sin(tm * 5.3) * 0.04 + (G.done ? Math.sin(tm * 9) * 0.14 : 0) + (G.buzz ? Math.sin(tm * 16) * 0.12 : 0);
        x.save();
        x.translate(101, -28);
        x.rotate(sw + (G.done ? 0.1 : 0));
        if (wolfDone) {
            limb([0, 0, 8, 16, 7, 38], 12, face);
            limb([6, 24, 7, 40], 9, mix(face, '#fff', 0.25));
        } else {
            limb([0, 0, 5, 14, 6, 27], 6.4, skin);
            limb([5.5, 22, 6.2, 29], 7.4, face);
        }
        x.restore();

        // 远侧的耳朵（在头后面）
        var hx = -132,
            hy = -8,
            HS = 1.24;
        var headRot = Math.sin(tm * 0.8) * 0.012 - 0.16 * shy + (G.buzz ? Math.sin(tm * 14) * 0.012 : 0);
        var pivX = -88,
            pivY = -16;

        function headTransform() {
            x.translate(pivX, pivY);
            x.rotate(headRot);
            x.translate(-pivX, -pivY);
            x.translate(hx, hy);
            x.scale(HS, HS);
        }

        function earShape(inner, flick, col) {
            col = col || face;
            // 以耳根为原点，向后（+x）略向下伸出
            if (wolfDone) {
                x.fillStyle = col;
                x.beginPath();
                x.moveTo(-3, 2);
                x.quadraticCurveTo(2, -22, 11, -36 + flick * 3);
                x.quadraticCurveTo(16, -16, 17, 4);
                x.closePath();
                x.fill();
                x.fillStyle = '#d9a39a';
                x.beginPath();
                x.moveTo(3, -2);
                x.quadraticCurveTo(7, -16, 11, -26);
                x.quadraticCurveTo(13, -14, 13, -2);
                x.fill();
                return;
            }
            x.fillStyle = col;
            x.beginPath();
            x.moveTo(-4, -4);
            x.bezierCurveTo(8, -12, 26, -9, 38, 1);
            x.bezierCurveTo(28, 10, 10, 10, -4, 5);
            x.closePath();
            x.fill();
            x.fillStyle = inner;
            x.beginPath();
            x.moveTo(1, -1);
            x.bezierCurveTo(10, -6, 22, -4, 30, 1);
            x.bezierCurveTo(21, 5, 10, 5, 1, 3);
            x.closePath();
            x.fill();
        }
        var earInner = (G.pal.id === 'white' || G.pal.id === 'coffee' || G.pal.id === 'grey' || G.pal.id === 'wolf') ? '#9b6663' : '#eaa7a2';
        var flick0 = (G.earSide === 0 ? Math.sin(G.earFlick * Math.PI * 3) * G.earFlick : 0);
        var flick1 = (G.earSide === 1 ? Math.sin(G.earFlick * Math.PI * 3) * G.earFlick : 0);
        var droop = 0.35 * shy;
        x.save();
        headTransform();
        x.save();
        x.translate(10, -17);
        x.rotate(wolfDone ? 0.3 : -0.55 + flick0 * -0.45 + droop * 0.6);
        earShape(mix(earInner, '#000000', 0.25), flick0, mix(face, '#000000', 0.25));
        x.restore();
        x.restore();

        // ---- 皮肤身体（离屏缓存）----
        var skl = getSkinLayer(skin);
        x.save();
        x.translate(5, 58);
        x.scale(1, 1 + bre * 0.012);
        x.translate(-5, -58);
        x.drawImage(skl.c, skl.x0, skl.y0, skl.x1 - skl.x0, skl.y1 - skl.y0);
        if (shy > 0) {
            x.translate(5, 58);
            x.scale(0.93, 1);
            x.translate(-5, -58);
            bodyPathOn(x);
            x.fillStyle = 'rgba(255,120,140,' + (0.13 * shy) + ')';
            x.fill();
        }
        x.restore();

        // 近侧的腿
        legLow('f', -64, leg, hoofCol, 10.6);
        legLow('h', 62, leg, hoofCol, 11.6);
        // 大腿根部与身体的衔接阴影
        x.fillStyle = 'rgba(120,70,55,0.14)';
        ellipse(x, 66, 44, 15, 8);
        x.fill();

        // ---- 头 ----
        x.save();
        headTransform();
        var fg = x.createLinearGradient(0, -24, 0, 22);
        fg.addColorStop(0, mix(face, '#ffffff', 0.16));
        fg.addColorStop(0.55, face);
        fg.addColorStop(1, mix(face, '#000000', 0.3));
        x.fillStyle = fg;
        x.beginPath();
        x.moveTo(14, -16);
        x.bezierCurveTo(4, -24, -14, -23, -24, -14);
        x.bezierCurveTo(-32, -8, -40, -2, -39, 6);
        x.bezierCurveTo(-38, 13, -30, 16, -22, 16);
        x.bezierCurveTo(-10, 20, 6, 22, 14, 16);
        x.bezierCurveTo(22, 10, 22, -8, 14, -16);
        x.closePath();
        x.fill();
        if (wolfDone) {
            x.fillStyle = fg;
            ellipse(x, -42, 6, 11, 8);
            x.fill();
        }
        // 面部立体：额头与颧骨高光、口鼻暗部
        var hg2 = x.createRadialGradient(-6, -12, 1, -6, -12, 20);
        hg2.addColorStop(0, 'rgba(255,255,255,0.20)');
        hg2.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = hg2;
        x.fillRect(-30, -26, 52, 46);
        // 鼻垫与鼻孔
        x.fillStyle = br.nose;
        var nx = wolfDone ? -50 : -35.5;
        ellipse(x, nx, 3.5, wolfDone ? 4.8 : 5.4, wolfDone ? 3.8 : 6);
        x.fill();
        x.fillStyle = 'rgba(30,15,12,0.75)';
        ellipse(x, nx - 1.2, 2, 1.1, 1.9);
        x.fill();
        ellipse(x, nx + 2, 6.8, 1, 1.6);
        x.fill();
        // 嘴
        x.strokeStyle = 'rgba(30,15,12,0.7)';
        x.lineWidth = 1.2;
        x.lineCap = 'round';
        var mo = Math.sin(G.chew) * 0.6 * (G.done ? 0 : 1);
        x.beginPath();
        x.moveTo(wolfDone ? -50 : -37.5, 10.5);
        x.quadraticCurveTo(-27, 14 + mo + (G.done ? -1.5 : 0), -17, 9.5 + (G.done ? -2 : 0));
        x.stroke();
        // 眼睛
        var ex = -9,
            ey = -8;
        if (G.done) {
            // 害羞：弯弯的闭眼 + 腮红
            x.strokeStyle = '#1e1512';
            x.lineWidth = 1.8;
            x.beginPath();
            x.arc(ex, ey - 1, 4.2, 0.15 * Math.PI, 0.85 * Math.PI);
            x.stroke();
            x.fillStyle = 'rgba(255,120,140,0.5)';
            ellipse(x, -14, 5, 6.5, 3.6);
            x.fill();
        } else {
            var open = G.lid > 0.12 ? Math.max(0.12, 1 - G.lid) : 1;
            x.fillStyle = 'rgba(0,0,0,0.25)';
            ellipse(x, ex, ey + 0.5, 6.6, 5.2 * open + 0.6);
            x.fill();
            x.fillStyle = '#c9923a';
            ellipse(x, ex, ey, 5, 4.2 * open);
            x.fill();
            x.fillStyle = '#16100d';
            ellipse(x, ex, ey, 3.7, 1.55 * open);
            x.fill();
            if (open > 0.5) {
                x.fillStyle = 'rgba(255,255,255,0.9)';
                x.beginPath();
                x.arc(ex - 1.8, ey - 1.5, 1, 0, 6.2832);
                x.fill();
            }
            // 上眼睑
            x.strokeStyle = 'rgba(0,0,0,0.45)';
            x.lineWidth = 1.2;
            x.beginPath();
            x.arc(ex, ey + 0.6, 5.2, Math.PI * 1.05, Math.PI * 1.95);
            x.stroke();
        }
        // 刘海毛团跟着头一起动
        var hl = G.tufts.filter(function(t) {
            return t.head && !t.cut;
        });
        if (hl.length) {
            x.save();
            x.scale(1 / HS, 1 / HS);
            x.translate(-hx, -hy);
            for (var hi = 0; hi < hl.length; hi++) {
                var ht = hl[hi];
                var hs2 = ht.r * 1.45;
                x.drawImage(getSprite(tuftColor(G.pal, ht.colI), ht.sh, ht.vi), ht.lx - hs2, ht.ly - hs2 + Math.sin(G.breath * 2 + ht.ph) * 0.6, hs2 * 2, hs2 * 2);
            }
            x.restore();
        }
        x.restore();

        // ---- 剩余的羊毛（离屏缓存 + 整体呼吸起伏）----
        if (!G.done) {
            var wl = getWoolLayer();
            x.save();
            x.translate(0, 40);
            x.scale(1 + bre * 0.004, 1 + bre * 0.011);
            x.translate(0, -40 + bre * 0.5);
            x.drawImage(wl.c, wl.x0, wl.y0, wl.x1 - wl.x0, wl.y1 - wl.y0);
            x.restore();
        }

        // 近侧的耳朵放最上层（从毛里伸出来）
        x.save();
        headTransform();
        x.save();
        x.translate(11, -15);
        x.rotate(wolfDone ? -0.1 : 0.12 + flick1 * -0.5 + droop);
        earShape(earInner, flick1);
        x.restore();
        x.restore();
        x.restore();
    }


    function drawClippers() {
        if (!G.clip) return;
        var x = ctx,
            s = layout.u * 0.85,
            p = G.clip;
        var buzz = Math.sin(performance.now() / 22) * 1.3 * s;
        x.save();
        x.translate(p.x + buzz, p.y);
        x.rotate(-0.5);
        // 投影
        x.fillStyle = 'rgba(0,0,0,0.18)';
        x.beginPath();
        x.ellipse(5 * s, 30 * s, 14 * s, 26 * s, 0, 0, 6.2832);
        x.fill();
        var w = 22 * s,
            h = 48 * s;
        var gr = x.createLinearGradient(-w / 2, 0, w / 2, 0);
        gr.addColorStop(0, '#79858f');
        gr.addColorStop(0.45, '#5a6570');
        gr.addColorStop(1, '#3f4850');
        x.fillStyle = gr;
        x.beginPath();
        x.moveTo(-w / 2, 8 * s);
        x.lineTo(-w / 2, h);
        x.quadraticCurveTo(0, h + 6 * s, w / 2, h);
        x.lineTo(w / 2, 8 * s);
        x.closePath();
        x.fill();
        x.fillStyle = '#2f363c';
        x.fillRect(-w / 2, 16 * s, w, 8 * s);
        // 刀头与刀齿
        x.fillStyle = '#d0d6dc';
        x.fillRect(-w / 2 - 2 * s, -6 * s, w + 4 * s, 16 * s);
        x.fillStyle = '#9aa2aa';
        for (var i = 0; i < 6; i++) {
            x.fillRect(-w / 2 - 2 * s + i * 4.4 * s, -12 * s, 2.6 * s, 8 * s);
        }
        x.fillStyle = 'rgba(255,255,255,0.55)';
        x.fillRect(-w / 2 - 2 * s, -6 * s, w + 4 * s, 2 * s);
        // LED
        x.fillStyle = '#7dff8a';
        x.beginPath();
        x.arc(0, 32 * s, 3 * s, 0, Math.PI * 2);
        x.fill();
        x.restore();
    }


    function render() {
        if (!layout.w) return;
        drawBgCached();
        drawPile(false);
        drawSheep();
        drawPile(true);
        drawPile('fall');
        drawSparks();
        drawClippers();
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
        G.pal = PAL[0];
        G.tufts = makeTufts();
        G.totalT = G.tufts.length;
        showBest();
        updateHud();
        $('btnStart').addEventListener('click', function() {
            initAudio();
            startSheep(false);
        });
        $('btnNext').addEventListener('click', function() {
            initAudio();
            nextSheep();
        });
        $('btnSnd').addEventListener('click', function() {
            initAudio();
            sndOn = !sndOn;
            if (!sndOn) stopBuzz();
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
        window.addEventListener('resize', function() {
            var old = G.tufts;
            resize();
            if (!old || !old.length) G.tufts = makeTufts();
        });
        window.addEventListener('orientationchange', function() {
            setTimeout(resize, 80);
        });
        document.addEventListener('visibilitychange', function() {
            last = performance.now();
            if (document.hidden) stopBuzz();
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
            startSheep(false);
        },
        next: function() {
            initAudio();
            nextSheep();
        },
        shearAll: function() {
            G.tufts.forEach(function(t) {
                var w = tuftWorld(t);
                if (!t.cut) cutTuft(t, w.x, w.y);
            });
        },
        shearFrac: function(f) {
            var want = Math.floor(G.tufts.length * f);
            G.tufts.slice().sort(function(a, b) {
                return a.lx - b.lx;
            }).forEach(function(t) {
                if (G.cut < want && !t.cut) {
                    var w = tuftWorld(t);
                    cutTuft(t, w.x, w.y);
                }
            });
        },
        setPal: function(id) {
            for (var i = 0; i < PAL.length; i++)
                if (PAL[i].id === id) G.pal = PAL[i];
        },
        state: function() {
            return {
                phase: G.phase,
                cut: G.cut,
                total: G.totalT,
                done: G.done,
                pal: G.pal && G.pal.id,
                sheepNo: G.sheepNo,
                saved: SAVE.total,
                layout: {
                    w: layout.w,
                    h: layout.h,
                    s: layout.s,
                    cx: layout.cx,
                    cy: layout.cy,
                    u: layout.u,
                    ox: layout.ox,
                    oy: layout.oy,
                    flip: G.flip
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
        file: "shear-sheep",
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