(function() {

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

    "use strict";

    var $ = function(id) {
        return document.getElementById(id);
    };
    var cv = $("c");
    var ctx = cv.getContext("2d");
    var stage = $("stage");
    var toastEl = $("toast");
    var startEl = $("start");
    var actBtn = $("btnAct");

    var SAVE_KEY = "sg20-fry-egg";
    var save = {
        fried: 0,
        double: 0,
        chick: 0,
        snd: 1,
        vib: 1
    };
    var muted = false,
        vibOn = true,
        lastVib = 0;
    var master = null;
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    var actx = null,
        master = null,
        sizzle = null;

    var W = 800,
        H = 600,
        lastT = 0;
    var phase = "menu";
    var fried = 0,
        doubles = 0,
        chicks = 0;
    var egg = null; // current egg being handled
    var plate = []; // stacked cooked eggs
    var parts = []; // shell bits, oil bubbles, sparks
    var chickPet = null;
    var hintT = 0,
        shake = 0;
    var oilPhase = 0,
        stoveGlow = 0;
    var drag = null;
    var waitEgg = {
        x: 0,
        y: 0,
        ang: 0,
        bob: 0
    }; // egg waiting on the counter
    var hasWait = true;

    function clamp(v, a, b) {
        return v < a ? a : v > b ? b : v;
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

    function now() {
        return actx ? actx.currentTime : 0;
    }

    function loadSave() {
        try {
            var raw = localStorage.getItem(SAVE_KEY);
            if (!raw) return;
            var o = JSON.parse(raw);
            if (o) {
                save.fried = +o.fried || 0;
                save.double = +o.double || 0;
                save.chick = +o.chick || 0;
                if (o.snd === 0) muted = true;
                if (o.vib === 0) vibOn = false;
            }
        } catch (e) {}
    }

    function persist() {
        save.snd = muted ? 0 : 1;
        save.vib = vibOn ? 0 : 1;
        try {
            localStorage.setItem(SAVE_KEY, JSON.stringify(save));
        } catch (e) {}
    }

    function vibrate(ms) {
        if (!vibOn) return;
        var t = Date.now();
        if (t - lastVib < 80) return;
        lastVib = t;
        try {
            if (navigator.vibrate) navigator.vibrate(ms);
        } catch (e) {}
    }

    function ensureAudio() {
        if (!AudioCtx) return null;
        if (!actx) {
            try {
                actx = new AudioCtx();
                master = actx.createGain();
                master.gain.value = muted ? 0 : 0.95;
                master.connect(actx.destination);
            } catch (e) {
                return null;
            }
        }
        if (actx.state === "suspended") {
            try {
                actx.resume();
            } catch (e) {}
        }
        return actx;
    }

    function env(g, t, a, h, d, peak) {
        g.gain.cancelScheduledValues(t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + a);
        if (h > 0) g.gain.setValueAtTime(peak * 0.8, t + a + h);
        g.gain.exponentialRampToValueAtTime(0.0001, t + a + h + d);
    }

    function startSizzle() {
        if (!ensureAudio() || sizzle || muted) return;
        var n = 2 * actx.sampleRate;
        var buf = actx.createBuffer(1, n, actx.sampleRate);
        var data = buf.getChannelData(0);
        for (var i = 0; i < n; i++) data[i] = Math.random() * 2 - 1;
        var src = actx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        var hp = actx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 1800;
        var bp = actx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 4000;
        bp.Q.value = 0.7;
        var g = actx.createGain();
        g.gain.value = 0.0001;
        src.connect(hp);
        hp.connect(bp);
        bp.connect(g);
        g.connect(master);
        src.start();
        sizzle = {
            src: src,
            g: g,
            bp: bp
        };
    }

    function stopSizzle() {
        if (!sizzle || !actx) return;
        var t = now();
        try {
            sizzle.g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
            var old = sizzle;
            setTimeout(function() {
                try {
                    old.src.stop();
                } catch (e) {}
            }, 160);
        } catch (e) {}
        sizzle = null;
    }

    function setSizzle(level) {
        if (muted) {
            stopSizzle();
            return;
        }
        if (level <= 0.01) {
            if (sizzle) {
                try {
                    sizzle.g.gain.setTargetAtTime(0.0001, now(), 0.08);
                } catch (e) {}
            }
            return;
        }
        startSizzle();
        if (!sizzle) return;
        try {
            sizzle.g.gain.setTargetAtTime(0.04 + level * 0.12, now(), 0.08);
        } catch (e) {}
    }

    function sndCrack() {
        if (muted || !ensureAudio()) return;
        var t = now();
        var n = Math.floor(actx.sampleRate * 0.12);
        var buf = actx.createBuffer(1, n, actx.sampleRate);
        var data = buf.getChannelData(0);
        for (var i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5);
        var src = actx.createBufferSource();
        src.buffer = buf;
        var bp = actx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 2200;
        bp.Q.value = 1.1;
        var g = actx.createGain();
        env(g, t, 0.002, 0.015, 0.08, 0.5);
        src.connect(bp);
        bp.connect(g);
        g.connect(master);
        src.start(t);
        src.stop(t + 0.14);
        var o = actx.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(520, t);
        o.frequency.exponentialRampToValueAtTime(180, t + 0.08);
        var og = actx.createGain();
        env(og, t, 0.002, 0.01, 0.07, 0.18);
        o.connect(og);
        og.connect(master);
        o.start(t);
        o.stop(t + 0.12);
    }

    function sndFlip() {
        if (muted || !ensureAudio()) return;
        var t = now();
        var n = Math.floor(actx.sampleRate * 0.18);
        var buf = actx.createBuffer(1, n, actx.sampleRate);
        var data = buf.getChannelData(0);
        for (var i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.5);
        var src = actx.createBufferSource();
        src.buffer = buf;
        var bp = actx.createBiquadFilter();
        bp.type = "lowpass";
        bp.frequency.value = 1400;
        var g = actx.createGain();
        env(g, t, 0.01, 0.04, 0.1, 0.28);
        src.connect(bp);
        bp.connect(g);
        g.connect(master);
        src.start(t);
        src.stop(t + 0.2);
        var o = actx.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(360, t);
        o.frequency.exponentialRampToValueAtTime(140, t + 0.14);
        var og = actx.createGain();
        env(og, t, 0.005, 0.03, 0.1, 0.1);
        o.connect(og);
        og.connect(master);
        o.start(t);
        o.stop(t + 0.18);
    }

    function sndPlate() {
        if (muted || !ensureAudio()) return;
        var t = now();
        var o = actx.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(880, t);
        o.frequency.exponentialRampToValueAtTime(440, t + 0.2);
        var g = actx.createGain();
        env(g, t, 0.005, 0.04, 0.18, 0.16);
        o.connect(g);
        g.connect(master);
        o.start(t);
        o.stop(t + 0.28);
    }

    function sndPeep() {
        if (muted || !ensureAudio()) return;
        var t = now();
        [1320, 1480, 1320].forEach(function(f, i) {
            var o = actx.createOscillator();
            o.type = "sine";
            o.frequency.value = f;
            var g = actx.createGain();
            env(g, t + i * 0.1, 0.01, 0.04, 0.08, 0.14);
            o.connect(g);
            g.connect(master);
            o.start(t + i * 0.1);
            o.stop(t + i * 0.1 + 0.16);
        });
    }

    function sndYay() {
        if (muted || !ensureAudio()) return;
        var t = now();
        [523, 659, 784].forEach(function(f, i) {
            var o = actx.createOscillator();
            o.type = "triangle";
            o.frequency.value = f;
            var g = actx.createGain();
            env(g, t + i * 0.07, 0.01, 0.08, 0.16, 0.12);
            o.connect(g);
            g.connect(master);
            o.start(t + i * 0.07);
            o.stop(t + i * 0.07 + 0.3);
        });
    }

    function toast(msg, dur) {
        toastEl.style.opacity = "";
        toastEl.textContent = msg;
        toastEl.classList.add("show");
        hintT = dur || 2;
    }

    function hideToastNow() {
        hintT = 0;
        toastEl.classList.remove("show");
        toastEl.style.opacity = "0";
    }

    function layout() {
        var tall = H > W * 1.05;
        var panR = Math.min(W, H) * (tall ? 0.21 : 0.23);
        var plateX = tall ? clamp(72, 64, W - 80) : clamp(W * 0.16, 80, W * 0.3);
        var eggX = plateX;
        return {
            panX: W * (tall ? 0.58 : 0.54),
            panY: H * (tall ? 0.46 : 0.52),
            panR: panR,
            plateX: plateX,
            plateY: H * (tall ? 0.78 : 0.70),
            eggX: eggX,
            eggY: H * 0.58 - 6
        };
    }

    function resize() {
        W = stage.clientWidth;
        H = stage.clientHeight;
        var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        cv.width = Math.max(1, Math.floor(W * dpr));
        cv.height = Math.max(1, Math.floor(H * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var L = layout();
        waitEgg.x = L.eggX;
        waitEgg.y = L.eggY;
    }

    function rollSpecial(force) {
        if (force) return {
            doubleYolk: !!force.doubleYolk,
            chick: !!force.chick,
            face: !!force.face
        };
        var r = Math.random();
        if (r < 0.07) return {
            doubleYolk: false,
            chick: true,
            face: false
        };
        if (r < 0.19) return {
            doubleYolk: true,
            chick: false,
            face: Math.random() < 0.3
        };
        return {
            doubleYolk: false,
            chick: false,
            face: Math.random() < 0.18
        };
    }

    function newRawEgg(force) {
        var sp = rollSpecial(force);
        return {
            state: "raw", // raw | cracking | falling | cooking | flipping | done | plating
            x: waitEgg.x,
            y: waitEgg.y,
            ang: 0,
            cook: 0,
            side: 0, // 0 first side, 1 flipped
            spread: 0,
            doubleYolk: sp.doubleYolk,
            chick: sp.chick,
            face: sp.face,
            flipT: 0,
            crackT: 0,
            jiggle: 0,
            brown: 0
        };
    }

    function setAct(label, show) {
        if (!actBtn) return;
        actBtn.textContent = label;
        $("dock").classList.toggle("hidden", !show);
    }

    function startGame() {
        ensureAudio();
        startEl.classList.remove("show");
        $("dock").classList.remove("hidden");
        phase = "play";
        fried = 0;
        doubles = 0;
        chicks = 0;
        plate = [];
        parts = [];
        egg = null;
        hasWait = true;
        chickPet = null;
        var L = layout();
        waitEgg.x = L.eggX;
        waitEgg.y = L.eggY;
        setAct(T("磕一下"), true);
        toast(T("把鸡蛋往锅边一磕"), 2);
        syncHud();
    }

    function syncHud() {
        $("scoreN").textContent = String(fried);
        $("dblN").textContent = String(doubles);
        var best = $("best");
        if (best) {
            best.textContent = save.fried ? (T("累计煎好 ") + save.fried + T(" 个 · 双黄 ") + save.double + T(" · 小鸡 ") + save.chick) : "";
        }
        $("btnSnd").textContent = muted ? "🔇" : "🔊";
        $("btnSnd").classList.toggle("off", muted);
        $("btnVib").textContent = vibOn ? "📳" : "📴";
        $("btnVib").classList.toggle("off", !vibOn);
    }

    function crackEgg(force) {
        if (phase !== "play") return;
        if (egg && egg.state !== "raw") {
            if (egg.state === "cooking" && egg.cook > 0.42 && egg.side === 0) return flipEgg();
            if (egg.state === "cooking" && ((egg.side === 1 && egg.cook > 0.35) || egg.cook > 1.05)) return plateEgg();
            return;
        }
        ensureAudio();
        var L = layout();
        egg = newRawEgg(force);
        egg.state = "cracking";
        egg.x = L.panX + L.panR * 0.72;
        egg.y = L.panY - L.panR * 0.15;
        egg.crackT = 0;
        hasWait = false;
        sndCrack();
        vibrate(18);
        shake = 3;
        // shell bits
        for (var i = 0; i < 8; i++) {
            parts.push({
                type: "shell",
                x: egg.x,
                y: egg.y,
                vx: rand(-80, 140),
                vy: rand(-220, -40),
                rot: rand(0, 6),
                rv: rand(-8, 8),
                t: 0,
                life: rand(0.4, 0.8)
            });
        }
        setAct(T("煎着呢…"), true);
        actBtn.disabled = true;
    }

    function beginCooking() {
        var L = layout();
        egg.state = "cooking";
        egg.x = L.panX + rand(-12, 12);
        egg.y = L.panY + rand(-8, 8);
        egg.spread = 0.05;
        egg.cook = 0;
        egg.side = 0;
        startSizzle();
        if (egg.chick) {
            toast(T("等等，这枚蛋里有动静？"), 2);
        }
    }

    function flipEgg() {
        if (!egg || egg.state !== "cooking") return;
        if (egg.side !== 0 || egg.cook < 0.4) {
            toast(T("再煎一会儿再翻"), 1.2);
            return;
        }
        ensureAudio();
        egg.state = "flipping";
        egg.flipT = 0;
        sndFlip();
        vibrate(12);
        setAct(T("翻面中"), true);
        actBtn.disabled = true;
    }

    function plateEgg() {
        if (!egg) return;
        if (egg.state !== "cooking" && egg.state !== "done") return;
        ensureAudio();
        var L = layout();
        egg.state = "plating";
        egg.flipT = 0;
        sndPlate();
        vibrate(10);
    }

    function finishPlate() {
        var L = layout();
        var cooked = {
            x: L.plateX,
            y: L.plateY - plate.length * 7,
            doubleYolk: egg.doubleYolk,
            face: egg.face,
            brown: Math.min(1, egg.brown || egg.cook),
            ang: rand(-0.2, 0.2)
        };
        plate.push(cooked);
        fried++;
        save.fried++;
        if (egg.doubleYolk) {
            doubles++;
            save.double++;
            sndYay();
            toast(T("双黄！今日手气不错"), 2);
        } else toast(T("煎好了，再来一枚？"), 1.6);
        persist();
        egg = null;
        hasWait = true;
        waitEgg.x = L.eggX;
        waitEgg.y = L.eggY;
        setAct(T("磕一下"), true);
        actBtn.disabled = false;
        syncHud();
        setSizzle(0);
    }

    function hatchChick() {
        var L = layout();
        chickPet = {
            x: egg.x,
            y: egg.y,
            vx: rand(-40, 40),
            vy: -80,
            hop: 0,
            t: 0,
            life: 6,
            blink: 0
        };
        chicks++;
        save.chick++;
        persist();
        sndPeep();
        toast(T("蹦出一只小鸡！快把它请出锅…"), 2.4);
        // remove the egg, don't fry the chick
        egg = null;
        hasWait = true;
        setAct(T("磕一下"), true);
        actBtn.disabled = false;
        setSizzle(0);
        syncHud();
    }

    function update(dt) {
        if (hintT > 0) {
            hintT -= dt;
            if (hintT <= 0) toastEl.classList.remove("show");
        }
        oilPhase += dt;
        stoveGlow += dt;
        shake *= Math.pow(0.05, dt);
        waitEgg.bob += dt;
        var L = layout();

        for (var i = parts.length - 1; i >= 0; i--) {
            var p = parts[i];
            p.t += dt;
            if (p.type === "shell") {
                p.vy += 700 * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.rot += p.rv * dt;
            } else if (p.type === "bubble") {
                p.y -= p.sp * dt;
                p.x += Math.sin(p.t * 8 + p.ph) * 10 * dt;
            }
            if (p.t >= p.life) parts.splice(i, 1);
        }

        if (egg) {
            if (egg.state === "cracking") {
                egg.crackT += dt;
                egg.ang = Math.sin(egg.crackT * 40) * 0.15;
                if (egg.crackT > 0.28) beginCooking();
            } else if (egg.state === "cooking") {
                egg.cook += dt / 4.2;
                egg.spread = Math.min(1, egg.spread + dt * 1.4);
                egg.jiggle += dt;
                if (egg.side === 1) egg.brown = Math.min(1, (egg.brown || 0.35) + dt * 0.25);
                else egg.brown = Math.min(0.7, egg.cook * 0.7);
                setSizzle(egg.cook < 0.2 ? 0.9 : 0.45);
                if (Math.random() < dt * 8) {
                    parts.push({
                        type: "bubble",
                        x: egg.x + rand(-40, 40) * egg.spread,
                        y: egg.y + rand(-20, 24) * egg.spread,
                        sp: rand(10, 24),
                        ph: rand(0, 6),
                        r: rand(1.5, 3.5),
                        t: 0,
                        life: rand(0.3, 0.7)
                    });
                }
                if (egg.chick && egg.cook > 0.22 && egg.side === 0) {
                    hatchChick();
                } else if (egg.side === 0 && egg.cook > 0.45) {
                    setAct(T("翻面"), true);
                    actBtn.disabled = false;
                } else if (egg.side === 1 && egg.cook > 0.35) {
                    egg.state = "done";
                    setAct(T("盛出来"), true);
                    actBtn.disabled = false;
                }
            } else if (egg.state === "flipping") {
                egg.flipT += dt;
                if (egg.flipT >= 0.45) {
                    egg.state = "cooking";
                    egg.side = 1;
                    egg.cook = 0.05;
                    egg.flipT = 0;
                    setAct(T("再煎一会儿"), true);
                    actBtn.disabled = true;
                }
            } else if (egg.state === "done") {
                egg.jiggle += dt;
                setSizzle(0.2);
            } else if (egg.state === "plating") {
                egg.flipT += dt;
                var k = Math.min(1, egg.flipT / 0.45);
                egg.x = lerp(egg.x, L.plateX, 1 - Math.pow(1 - k, 2));
                egg.y = lerp(egg.y, L.plateY - plate.length * 7, 1 - Math.pow(1 - k, 2));
                if (k >= 1) finishPlate();
            }
        } else {
            setSizzle(0.05);
        }

        if (chickPet) {
            chickPet.t += dt;
            chickPet.hop += dt;
            chickPet.vy += 400 * dt;
            chickPet.x += chickPet.vx * dt;
            chickPet.y += chickPet.vy * dt;
            if (chickPet.y > L.panY + 40) {
                chickPet.y = L.panY + 40;
                chickPet.vy = -220;
                chickPet.vx = rand(-80, 80);
                sndPeep();
            }
            if (chickPet.x < 20 || chickPet.x > W - 20) chickPet.vx *= -1;
            if (chickPet.t > chickPet.life) chickPet = null;
        }
    }

    function roundRect(c, x, y, w, h, r) {
        r = Math.min(r, w / 2, h / 2);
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

    function drawKitchen() {
        var g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#f6e0b8");
        g.addColorStop(0.5, "#efc992");
        g.addColorStop(1, "#d9a56a");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        // back wall tiles
        var tile = 42;
        ctx.strokeStyle = "rgba(180,120,70,.2)";
        ctx.lineWidth = 1;
        for (var y = 0; y < H * 0.46; y += tile) {
            for (var x = 0; x < W; x += tile) {
                roundRect(ctx, x + 1, y + 1, tile - 2, tile - 2, 4);
                ctx.fillStyle = (Math.floor(x / tile) + Math.floor(y / tile)) % 2 ? "rgba(255,244,220,.55)" : "rgba(255,255,240,.35)";
                ctx.fill();
            }
        }
        // counter
        var cy = H * 0.58;
        ctx.fillStyle = "#8a5340";
        ctx.fillRect(0, cy, W, H - cy);
        ctx.fillStyle = "#c48a5a";
        ctx.fillRect(0, cy, W, 16);
        ctx.fillStyle = "#6e3e2e";
        ctx.fillRect(0, cy + 16, W, 8);
        // stove
        var L = layout();
        ctx.fillStyle = "#3a3a42";
        roundRect(ctx, L.panX - L.panR * 1.35, L.panY - 20, L.panR * 2.7, L.panR * 1.7, 16);
        ctx.fill();
        ctx.fillStyle = "#2a2a30";
        ctx.beginPath();
        ctx.arc(L.panX, L.panY, L.panR * 0.95, 0, Math.PI * 2);
        ctx.fill();
        // burner glow
        var glow = 0.5 + Math.sin(stoveGlow * 6) * 0.08;
        var rg = ctx.createRadialGradient(L.panX, L.panY, 10, L.panX, L.panY, L.panR * 0.9);
        rg.addColorStop(0, "rgba(255,140,40," + (0.35 * glow) + ")");
        rg.addColorStop(0.6, "rgba(220,40,20," + (0.18 * glow) + ")");
        rg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(L.panX, L.panY, L.panR * 0.9, 0, Math.PI * 2);
        ctx.fill();
        // knobs
        ctx.fillStyle = "#c0c4cc";
        ctx.beginPath();
        ctx.arc(L.panX - L.panR * 1.05, L.panY + L.panR * 1.15, 10, 0, Math.PI * 2);
        ctx.arc(L.panX - L.panR * 0.7, L.panY + L.panR * 1.15, 10, 0, Math.PI * 2);
        ctx.fill();

        // pan
        drawPan(L);
        drawPlate(L);
        if (hasWait && (!egg || egg.state === "plating" || egg.state === "raw")) drawWholeEgg(waitEgg.x, waitEgg.y + Math.sin(waitEgg.bob * 2) * 3, 1, 0);
    }

    function drawPan(L) {
        var x = L.panX,
            y = L.panY,
            r = L.panR;
        // handle
        ctx.save();
        ctx.translate(x + r * 0.85, y);
        ctx.rotate(-0.15);
        ctx.fillStyle = "#2a2a30";
        roundRect(ctx, 0, -10, r * 1.15, 20, 8);
        ctx.fill();
        ctx.fillStyle = "#5a3a22";
        roundRect(ctx, r * 0.35, -9, r * 0.8, 18, 8);
        ctx.fill();
        ctx.restore();
        // body
        ctx.fillStyle = "#2e3036";
        ctx.beginPath();
        ctx.ellipse(x, y + 8, r * 1.08, r * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#4a4e56";
        ctx.beginPath();
        ctx.ellipse(x, y, r * 1.05, r * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
        // inner
        var ig = ctx.createRadialGradient(x - r * 0.2, y - r * 0.15, 10, x, y, r * 0.92);
        ig.addColorStop(0, "#6a6054");
        ig.addColorStop(1, "#3a322c");
        ctx.fillStyle = ig;
        ctx.beginPath();
        ctx.ellipse(x, y, r * 0.88, r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        // oil
        var og = ctx.createRadialGradient(x - 8, y - 6, 6, x, y, r * 0.72);
        og.addColorStop(0, "rgba(255,230,130,.5)");
        og.addColorStop(0.55, "rgba(240,190,70,.32)");
        og.addColorStop(1, "rgba(200,140,50,.10)");
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.ellipse(x, y + 2, r * 0.72, r * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        // oil shimmer
        ctx.save();
        ctx.globalAlpha = 0.25 + Math.sin(oilPhase * 5) * 0.08;
        ctx.strokeStyle = "rgba(255,230,140,.6)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x - 6, y - 4, r * 0.4, r * 0.18, oilPhase * 0.2, 0, Math.PI * 1.2);
        ctx.stroke();
        ctx.restore();
        // rim highlight
        ctx.strokeStyle = "rgba(220,220,230,.55)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(x, y, r * 1.05, r * 0.68, 0, Math.PI * 1.1, Math.PI * 1.9);
        ctx.stroke();
    }

    function drawPlate(L) {
        ctx.fillStyle = "rgba(0,0,0,.12)";
        ctx.beginPath();
        ctx.ellipse(L.plateX, L.plateY + 18, 70, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f4f0ea";
        ctx.beginPath();
        ctx.ellipse(L.plateX, L.plateY + 8, 72, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#d4c8b8";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(L.plateX, L.plateY + 8, 58, 14, 0, 0, Math.PI * 2);
        ctx.stroke();
        for (var i = 0; i < plate.length; i++) {
            var pe = plate[i];
            drawFriedEgg(pe.x, pe.y - i * 8, 0.9, 1, 0, pe.doubleYolk, pe.face, Math.max(0.35, pe.brown * 0.5), pe.ang, 0);
        }
    }

    function eggEdge(spread, jiggle, steps) {
        var pts = [];
        for (var i = 0; i < steps; i++) {
            var a = (i / steps) * Math.PI * 2;
            var wob = 1 + Math.sin(a * 3 + jiggle * 2) * 0.08 + Math.sin(a * 5 + 1) * 0.05;
            var rx = 52 * spread * wob;
            var ry = 36 * spread * wob;
            pts.push({
                x: Math.cos(a) * rx,
                y: Math.sin(a) * ry
            });
        }
        return pts;
    }

    function drawFriedEgg(x, y, spread, cook, side, doubleYolk, face, brown, ang, flipT) {
        ctx.save();
        ctx.translate(x, y);
        if (flipT > 0) {
            var k = flipT / 0.45;
            ctx.scale(1, Math.cos(k * Math.PI));
            ctx.translate(0, -Math.sin(k * Math.PI) * 60);
        }
        ctx.rotate(ang || 0);
        var whiteA = 0.35 + clamp(cook, 0, 1) * 0.65;
        var pts = eggEdge(spread, (ang || 0) + cook, 22);
        // shadow
        ctx.fillStyle = "rgba(80,40,10,.18)";
        ctx.beginPath();
        ctx.ellipse(2, 6, 50 * spread, 32 * spread, 0, 0, Math.PI * 2);
        ctx.fill();
        // white
        var edgeBrown = clamp(brown || 0, 0, 1);
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.closePath();
        if (side >= 1) {
            var bg = ctx.createRadialGradient(-8, -6, 8, 0, 0, 56 * spread);
            bg.addColorStop(0, "#f3e6a8");
            bg.addColorStop(0.7, "#e8c46a");
            bg.addColorStop(1, "#c47a2a");
            ctx.fillStyle = bg;
            ctx.fill();
        } else {
            ctx.fillStyle = "rgba(255,255,252," + whiteA + ")";
            ctx.fill();
            if (edgeBrown > 0.15) {
                ctx.save();
                ctx.clip();
                ctx.strokeStyle = "rgba(196,122,42," + (edgeBrown * 0.85) + ")";
                ctx.lineWidth = 7;
                ctx.stroke();
                ctx.restore();
            }
        }

        function yolk(ox, oy, r) {
            var yg = ctx.createRadialGradient(ox - r * 0.3, oy - r * 0.3, 2, ox, oy, r);
            var cooked = clamp(cook, 0, 1);
            yg.addColorStop(0, "#ffe27a");
            yg.addColorStop(0.6, "#f0c03a");
            yg.addColorStop(1, cooked > 0.5 ? "#d4891a" : "#e8a028");
            ctx.fillStyle = yg;
            ctx.beginPath();
            ctx.ellipse(ox, oy, r, r * 0.92, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "rgba(255,255,255,.55)";
            ctx.beginPath();
            ctx.ellipse(ox - r * 0.3, oy - r * 0.35, r * 0.22, r * 0.14, -0.4, 0, Math.PI * 2);
            ctx.fill();
            if (face && cooked > 0.25 && side < 1) {
                ctx.fillStyle = "#5a3a22";
                ctx.beginPath();
                ctx.arc(ox - 5, oy - 2, 1.6, 0, Math.PI * 2);
                ctx.arc(ox + 5, oy - 2, 1.6, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = "#5a3a22";
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.arc(ox, oy + 3, 4, 0.15, Math.PI - 0.15);
                ctx.stroke();
            }
        }
        if (side < 1) {
            if (doubleYolk) {
                yolk(-10, 0, 13);
                yolk(12, 2, 12);
            } else {
                yolk(0, 0, 16);
            }
        }
        ctx.restore();
    }

    function drawWholeEgg(x, y, sc, ang) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(ang || 0);
        ctx.scale(sc, sc);
        ctx.fillStyle = "rgba(0,0,0,.12)";
        ctx.beginPath();
        ctx.ellipse(2, 18, 16, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        var g = ctx.createRadialGradient(-8, -10, 4, 0, 0, 26);
        g.addColorStop(0, "#fffdf6");
        g.addColorStop(0.7, "#f3ecd4");
        g.addColorStop(1, "#e0d3b0");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(0, 2, 18, 23, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.7)";
        ctx.beginPath();
        ctx.ellipse(-6, -8, 5, 8, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    function drawChick(ch) {
        ctx.save();
        ctx.translate(ch.x, ch.y);
        var sq = 1 + Math.sin(ch.hop * 12) * 0.06;
        ctx.scale(1, sq);
        ctx.fillStyle = "#ffd24a";
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(10, -8, 10, 0, Math.PI * 2);
        ctx.fill();
        // wing
        ctx.fillStyle = "#f0b820";
        ctx.beginPath();
        ctx.ellipse(-10, 2, 7, 5, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#222";
        ctx.beginPath();
        ctx.arc(8, -10, 1.6, 0, Math.PI * 2);
        ctx.arc(13, -10, 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f08a20";
        ctx.beginPath();
        ctx.moveTo(16, -7);
        ctx.lineTo(24, -6);
        ctx.lineTo(16, -3);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function draw() {
        ctx.save();
        if (shake > 0.4) ctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);
        drawKitchen();
        if (egg && (egg.state === "cooking" || egg.state === "flipping" || egg.state === "done" || egg.state === "plating")) {
            drawFriedEgg(egg.x, egg.y, 0.62 + egg.spread * 0.7, clamp(egg.cook, 0, 1), egg.side, egg.doubleYolk, egg.face, egg.brown, Math.sin(egg.jiggle * 3) * 0.04, egg.state === "flipping" ? egg.flipT : 0);
        }
        if (egg && egg.state === "cracking") {
            drawWholeEgg(egg.x - 8, egg.y - 6, 1, -0.6 + egg.ang);
            drawWholeEgg(egg.x + 10, egg.y - 4, 0.9, 0.5 - egg.ang);
        }
        for (var i = 0; i < parts.length; i++) {
            var p = parts[i];
            ctx.save();
            ctx.globalAlpha = 1 - p.t / p.life;
            ctx.translate(p.x, p.y);
            if (p.type === "shell") {
                ctx.rotate(p.rot);
                ctx.fillStyle = "#f4ecd0";
                ctx.fillRect(-5, -3, 10, 6);
                ctx.strokeStyle = "#d8c8a0";
                ctx.strokeRect(-5, -3, 10, 6);
            } else {
                ctx.strokeStyle = "rgba(255,255,255,.7)";
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(0, 0, p.r, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.restore();
        }
        if (chickPet) drawChick(chickPet);
        ctx.restore();
    }

    function loop(ts) {
        var dt = Math.min(0.05, (ts - (lastT || ts)) / 1000);
        lastT = ts;
        update(dt);
        draw();
        requestAnimationFrame(loop);
    }

    function posFromEvent(e) {
        var r = cv.getBoundingClientRect();
        return {
            x: e.clientX - r.left,
            y: e.clientY - r.top
        };
    }

    function nearWait(p) {
        var L = layout();
        var dx = p.x - waitEgg.x,
            dy = p.y - waitEgg.y;
        return dx * dx + dy * dy < 55 * 55;
    }

    function nearPanRim(p) {
        var L = layout();
        var dx = p.x - L.panX,
            dy = p.y - L.panY;
        var d = Math.sqrt(dx * dx + dy * dy);
        return d > L.panR * 0.7 && d < L.panR * 1.25;
    }

    cv.addEventListener("pointerdown", function(e) {
        if (phase !== "play") return;
        if (e.target && e.target.closest && e.target.closest("#sbtns,.ov,#dock,#toast")) return;
        var p = posFromEvent(e);
        if (hasWait && !egg && nearWait(p)) {
            drag = {
                x: p.x,
                y: p.y
            };
            waitEgg.x = p.x;
            waitEgg.y = p.y;
            try {
                cv.setPointerCapture(e.pointerId);
            } catch (err) {}
            return;
        }
        if (!egg || egg.state === "raw") {
            if (nearPanRim(p) && hasWait) crackEgg();
        }
    });
    window.addEventListener("pointermove", function(e) {
        if (!drag) return;
        var p = posFromEvent(e);
        waitEgg.x = p.x;
        waitEgg.y = p.y;
    });
    window.addEventListener("pointerup", function(e) {
        if (!drag) return;
        var p = posFromEvent(e);
        drag = null;
        if (nearPanRim(p) || (function() {
                var L = layout();
                var dx = p.x - L.panX,
                    dy = p.y - L.panY;
                return dx * dx + dy * dy < L.panR * L.panR;
            })()) crackEgg();
        else {
            var L = layout();
            waitEgg.x = L.eggX;
            waitEgg.y = L.eggY;
        }
    });

    $("btnStart").addEventListener("click", function() {
        ensureAudio();
        startGame();
    });
    actBtn.addEventListener("click", function() {
        ensureAudio();
        if (!egg || egg.state === "raw") crackEgg();
        else if (egg.state === "cooking" && egg.side === 0) flipEgg();
        else if (egg.state === "cooking" || egg.state === "done") plateEgg();
    });
    $("btnSnd").addEventListener("click", function() {
        ensureAudio();
        muted = !muted;
        if (master) master.gain.setTargetAtTime(muted ? 0 : 0.95, now(), 0.05);
        if (muted) stopSizzle();
        persist();
        syncHud();
    });
    $("btnVib").addEventListener("click", function() {
        vibOn = !vibOn;
        persist();
        syncHud();
        if (vibOn) vibrate(20);
    });
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", function() {
        setTimeout(resize, 80);
    });
    cv.addEventListener("contextmenu", function(e) {
        e.preventDefault();
    });
    document.addEventListener("visibilitychange", function() {
        if (document.hidden) stopSizzle();
    });
    document.addEventListener("keydown", function(e) {
        if (e.code !== "Space" && e.key !== " ") return;
        e.preventDefault();
        if (phase === "menu") {
            ensureAudio();
            startGame();
            return;
        }
        if (!egg || egg.state === "raw") crackEgg();
        else if (egg.state === "cooking" && egg.side === 0 && egg.cook > 0.4) flipEgg();
        else if ((egg.state === "cooking" && egg.side === 1 && egg.cook > 0.3) || egg.state === "done") plateEgg();
    });

    window.__game = {
        start: function() {
            ensureAudio();
            startGame();
        },
        state: function() {
            return {
                phase: phase,
                fried: fried,
                doubles: doubles,
                chicks: chicks,
                egg: egg ? {
                    state: egg.state,
                    cook: egg.cook,
                    side: egg.side,
                    doubleYolk: egg.doubleYolk,
                    chick: egg.chick
                } : null,
                plate: plate.length,
                hasWait: hasWait,
                chickPet: !!chickPet,
                W: W,
                H: H
            };
        },
        crack: function(opts) {
            crackEgg(opts || {});
        },
        flip: flipEgg,
        plate: plateEgg,
        cookFast: function() {
            if (!egg) return;
            if (egg.state === "cracking" || egg.state === "raw") beginCooking();
            if (egg.chick && egg.side === 0) {
                hatchChick();
                return;
            }
            if (egg && (egg.state === "cooking" || egg.state === "done" || egg.state === "flipping")) {
                if (egg.state === "flipping") {
                    egg.state = "cooking";
                    egg.side = 1;
                }
                egg.cook = 1;
                egg.spread = 1;
                egg.brown = egg.side ? 0.8 : 0.5;
                if (egg.side === 0) {
                    setAct(T("翻面"), true);
                    actBtn.disabled = false;
                } else {
                    egg.state = "done";
                    setAct(T("盛出来"), true);
                    actBtn.disabled = false;
                }
            }
        },
        initAudio: ensureAudio,
        hideToast: hideToastNow
    };

    loadSave();
    resize();
    syncHud();
    setAct(T("磕一下"), false);
    requestAnimationFrame(loop);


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
        file: "fry-egg",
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