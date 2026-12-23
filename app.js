const pdfMigrationSpecies = [
  {
    name: "德州藍帽花（德州羽扇豆）",
    sci: "Lupinus texensis",
    tag: "P.1 · 德州州花",
    img: "images/bluebonnet.jpg",
    desc: "美國德州州花（<mark class='hl-yellow'>Bluebonnet</mark>），筆記特別以箭頭連結台灣電影《<mark class='hl-pink'>魯冰花</mark>》（同屬羽扇豆屬 <em>Lupinus</em> 植物）。"
  },
  {
    name: "無尾蝙蝠",
    sci: "Tadarida brasiliensis",
    tag: "P.1 · 會遷徙物種",
    img: "images/mexican_free_tailed_bat.jpg",
    desc: "筆記列為「會遷徙」代表之一（墨西哥無尾蝙蝠），成群長距離季節性遷徙，常見於德州洞穴與橋下。"
  },
  {
    name: "帝王斑蝶",
    sci: "Danaus plexippus",
    tag: "P.1 · 手繪遷徙物種",
    img: "images/monarch.jpg",
    desc: "筆記第 1 頁手繪插圖主角，為北美著名跨世代長距離遷徙蝴蝶，往返美加與墨西哥度冬區。"
  },
  {
    name: "紫斑蝶（與候鳥）",
    sci: "Euploea spp.",
    tag: "P.1 · 台灣遷徙蝶類",
    img: "images/purple_crow.jpg",
    desc: "台灣代表性遷徙蝴蝶，秋冬南遷至高雄茂林等地越冬、春季北返；與<mark class='hl-green'>候鳥</mark>同列筆記中會遷徙的物種。"
  }
];

const pdfWaterbirds = [
  {
    name: "白冠雞",
    sci: "Fulica atra",
    tag: "P.1 · 都市公園水鳥",
    img: "images/eurasian_coot.jpg",
    desc: "額頭具顯著白色額板、全身黑灰，常見於都市湖泊與公園濕地。"
  },
  {
    name: "琵嘴鴨（筆記：埤嘴鴨）",
    sci: "Spatula clypeata",
    tag: "P.1 · 都市公園水鳥",
    img: "images/northern_shoveler.jpg",
    desc: "擁有寬扁如湯匙般的嘴喙，擅長於水面濾食浮游生物，為台灣常見冬候鴨類。"
  },
  {
    name: "黑鵯（筆記手繪特徵）",
    sci: "Turdus merula（對照參考）",
    tag: "P.2 · 筆記手繪鳥類",
    img: "images/common_blackbird.jpg",
    desc: "筆記第 2 頁標註「<mark class='hl-yellow'>黑鵯</mark>」，手繪呈現<mark class='hl-green'>全身黑羽、黃嘴、黃眼圈、黃腳</mark>特徵（對應都市公園常見的烏鶇雄鳥外觀）。"
  },
  {
    name: "川秋沙",
    sci: "Mergus merganser",
    tag: "P.2 · 秋沙鴨辨識",
    img: "images/common_merganser.jpg",
    desc: "筆記手繪白身、黑背與黃色腹側外觀，屬大型潛水食魚鴨類，嘴喙細長帶鋸齒。"
  },
  {
    name: "唐秋沙（紅胸秋沙對照）",
    sci: "Mergus serrator",
    tag: "P.2 · 秋沙鴨辨識",
    img: "images/red_breasted_merganser.jpg",
    desc: "筆記第 2 頁手繪「<mark class='hl-yellow'>唐秋沙</mark>」具蓬鬆紅褐色羽冠與灰色羽身；與中華秋沙常並列比較。"
  },
  {
    name: "中華秋沙鴨",
    sci: "Mergus squamatus",
    tag: "P.2 · 必考辨識特徵",
    img: "images/scaly_sided_merganser.jpg",
    desc: "筆記特別註記「<mark class='hl-pink'>腹魚鱗</mark>」——兩脅與腹部有規則魚鱗狀斑紋，為全球瀕危、台灣極稀有的冬候／迷鳥。"
  }
];

const rareTaiwanBirds = [
  {
    name: "斑鶲（大迷鳥）",
    sci: "Muscicapa striata",
    category: "novdec2026",
    tag: "2026.11 睽違 18 年",
    img: "images/spotted_flycatcher.jpg",
    desc: "2026 年 11 月初由福爾摩沙野鳥保育協會鳥友於<mark class='hl-yellow'>宜蘭蘇澳頂寮</mark>拍下，繼 2008 年 10 月金山清水濕地後，<mark class='hl-pink'>相隔 18 年首度再被記錄</mark>的超級大迷鳥。",
    meta: "地點：宜蘭蘇澳頂寮 · 2026 年 11 月鳥友群爆紅"
  },
  {
    name: "白額雁",
    sci: "Anser albifrons",
    category: "novdec2026",
    tag: "2026.12 群聚 15 隻",
    img: "images/greater_white_fronted_goose.jpg",
    desc: "2026 年 12 月中旬現身<mark class='hl-yellow'>高雄茄萣濕地</mark>荷花池水域，一次迎來 <mark class='hl-pink'>15 隻</mark>稀有冬候鳥白額雁成群覓食，相當難得，成為年底南台灣賞鳥亮點。",
    meta: "地點：高雄茄萣濕地 · 2026 年 12 月最新鳥訊"
  },
  {
    name: "田鵐",
    sci: "Emberiza rustica",
    category: "novdec2026",
    tag: "2026.12 稀有嬌客",
    img: "images/rustic_bunting.jpg",
    desc: "配合 2026 年 12 月 12 日「香山濕地水鳥季」，鳥友於<mark class='hl-yellow'>新竹金城湖</mark>湖中島與周邊農田記錄到稀有冬候／過境鳥種田鵐（同區並見灰澤鵟巡弋與黑面琵鷺）。",
    meta: "地點：新竹金城湖／香山濕地 · 2026 年 12 月紀錄"
  },
  {
    name: "赤頸鶇",
    sci: "Turdus ruficollis",
    category: "novdec2026",
    tag: "2026.10 都會公園首筆",
    img: "images/red_throated_thrush.jpg",
    desc: "典型的都市公園過境迷鳥！2026 年 10 月底於<mark class='hl-yellow'>台中都會公園</mark>首次被記錄到，吸引中部鳥友熱烈追拍，展現都市綠島對過境鳥的重要性。",
    meta: "地點：台中都會公園 · 都市公園首次過境紀錄"
  },
  {
    name: "烏鶇（黑鶇）",
    sci: "Turdus merula",
    category: "novdec2026",
    tag: "11–12 月 都市過境／冬候",
    img: "images/common_blackbird.jpg",
    desc: "11–12 月常見於都市公園草地與樹林底層，雄鳥<mark class='hl-green'>全身漆黑、黃嘴、黃眼圈</mark>；雌鳥羽色偏暗褐，是秋冬相當容易觀察到的鶇科鳥類。",
    meta: "棲地：都市公園草地 · 11–12 月冬候／過境鳥"
  },
  {
    name: "烏灰鶇",
    sci: "Turdus cardis",
    category: "novdec2026",
    tag: "11–12 月 都市過境／冬候",
    img: "images/japanese_thrush.jpg",
    desc: "雄鳥頭胸漆黑、腹部白色並布滿<mark class='hl-green'>黑色點狀斑紋</mark>；喜歡在公園密林落葉層翻找蚯蚓與昆蟲，常見於大安森林公園、植物園與野柳。",
    meta: "棲地：密林落葉層 · 11–12 月常見過境鶇科"
  },
  {
    name: "斑點鶇（斑鶇）",
    sci: "Turdus eunomus",
    category: "novdec2026",
    tag: "11–12 月 都市過境／冬候",
    img: "images/dusky_thrush.jpg",
    desc: "具明顯白色眉線、栗褐色翼斑，胸腹佈滿<mark class='hl-green'>深褐色魚鱗／斑點狀羽紋</mark>，是秋冬台灣平原、草地與公園常見的過境及度冬鶇科。",
    meta: "棲地：公園開闊草地與農田 · 11–12 月冬候鳥"
  },
  {
    name: "赤腹鶇",
    sci: "Turdus chrysolaus",
    category: "novdec2026",
    tag: "11–12 月 都市過境／冬候",
    img: "images/brown_headed_thrush.jpg",
    desc: "兩脅與腹部呈現明顯<mark class='hl-green'>橘紅色／磚紅色</mark>、頭背橄褐色，是 11–12 月台灣都市公園、校園與低海拔樹林最常見的過境與冬候鳥之一。",
    meta: "棲地：公園樹林與草地 · 11–12 月普遍冬候鳥"
  },
  {
    name: "日本歌鴝",
    sci: "Larvivora akahige",
    category: "novdec2026",
    tag: "11–12 月 稀有過境鳥",
    img: "images/japanese_robin.jpg",
    desc: "日本三鳴鳥之一，頭至胸背呈亮麗<mark class='hl-green'>橘紅色</mark>，棲息於隱蔽的森林底層與竹林灌叢，秋冬過境期常吸引鳥友於野柳、植物園等地靜候觀察。",
    meta: "棲地：林下陰暗灌叢 · 11–12 月稀有過境／冬候鳥"
  },
  {
    name: "藍尾鴝",
    sci: "Tarsiger cyanurus",
    category: "novdec2026",
    tag: "11–12 月 過境／冬候鳥",
    img: "images/red_flanked_bluetail.jpg",
    desc: "不論雌雄皆有顯著的<mark class='hl-green'>藍色尾羽與橘色兩脅</mark>；雄鳥成鳥背面更是耀眼的寶藍色，冬季常停棲在森林步道邊或山區／公園灌木。",
    meta: "棲地：步道灌木與林緣 · 11–12 月常見冬候鳥"
  },
  {
    name: "灰澤鵟",
    sci: "Circus cyaneus",
    category: "novdec2026",
    tag: "11–12 月 濕地猛禽",
    img: "images/hen_harrier.jpg",
    desc: "台灣冬季濕地與草澤的指標猛禽，飛行時<mark class='hl-green'>腰部有顯著白斑（白腰）</mark>，喜歡低空貼地巡弋搜尋鼠類與小鳥，雄鳥呈淡灰白色、雌鳥褐色。",
    meta: "棲地：濕地與草澤 · 11–12 月稀有冬候猛禽"
  },
  {
    name: "東方澤鵟",
    sci: "Circus spilonotus",
    category: "novdec2026",
    tag: "11–12 月 濕地猛禽（澤鵟二號）",
    img: "images/eastern_marsh_harrier.jpg",
    desc: "台灣冬季最常與灰澤鵟並稱的<mark class='hl-pink'>另一種澤鵟</mark>！體型略大，常盤旋或低飛於關渡、金城湖、蘭陽平原與南部濕地蘆葦叢，雄鳥黑褐背白腹對比鮮明。",
    meta: "棲地：大面積濕地與蘆葦叢 · 11–12 月冬候猛禽"
  },
  {
    name: "花澤鵟",
    sci: "Circus melanoleucos",
    category: "novdec2026",
    tag: "11–12 月 罕見澤鵟補充",
    img: "images/pied_harrier.jpg",
    desc: "台灣另一種極少見的澤鵟屬猛禽（稀有過境／冬候鳥），雄鳥呈極具辨識度的<mark class='hl-green'>黑白花色對比</mark>（黑頭胸背搭配雪白腹部與灰翼）。",
    meta: "棲地：開闊農田與濕地 · 罕見過境／冬候猛禽"
  },
  {
    name: "遺鷗",
    sci: "Ichthyaetus relictus",
    category: "vagrant",
    tag: "2026.01 台灣第 5 筆",
    img: "images/relict_gull.jpg",
    desc: "IUCN 列為「<mark class='hl-pink'>易危（VU）</mark>」的全球極稀有鷗類。2026 年 1 月台南鳥友於<mark class='hl-yellow'>將軍鹽田</mark>紅嘴鷗群中發現，推測受寒流南下影響迷航至此。",
    meta: "地點：台南將軍鹽田 · 台灣自 2013 年來第 5 筆紀錄"
  },
  {
    name: "冠鷿鷈",
    sci: "Podiceps cristatus",
    category: "vagrant",
    tag: "2026.02 罕見現蹤",
    img: "images/great_crested_grebe.jpg",
    desc: "體型優雅的大型鷿鷈，2026 年 2 月現蹤<mark class='hl-yellow'>台東卑南溪重要濕地</mark>觀測池，吸引鳥友駐足觀察，地方鳥會特別呼籲避免水上活動干擾。",
    meta: "地點：台東卑南溪濕地 · 稀有冬候鳥"
  },
  {
    name: "斑臉海番鴨",
    sci: "Melanitta stejnegeri",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/stejnegers_scoter.jpg",
    desc: "《2026 年臺灣鳥類名錄》新增的 21 種鳥類之一。雄鳥全身漆黑、眼下具白斑，主要出沒東北亞海域，在台灣屬罕見過境／冬候海鴨。",
    meta: "2026 名錄新納入 · 海洋性稀有過境鳥"
  },
  {
    name: "楔尾鷗",
    sci: "Rhodostethia rosea",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/rosss_gull.jpg",
    desc: "繁殖於北極圈苔原的夢幻小型鷗類，尾羽呈楔形、繁殖羽胸腹帶粉紅色調。納入 2026 年名錄，代表台灣極罕見的遠距離迷鳥紀錄。",
    meta: "2026 名錄新納入 · 北極圈極罕見迷鳥"
  },
  {
    name: "納茲卡鰹鳥",
    sci: "Sula granti",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/nazca_booby.jpg",
    desc: "原分布於東太平洋熱帶海域的遠洋海鳥，因野外觀測紀錄經委員會審查確認，正式納入《2026 年臺灣鳥類名錄》。",
    meta: "2026 名錄新納入 · 遠洋迷鳥"
  },
  {
    name: "綠喉蜂虎",
    sci: "Merops orientalis",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/green_bee_eater.jpg",
    desc: "羽色翠綠、喉部帶藍綠色澤且具黑色過眼線的食蟲鳥類，因近年野外發現紀錄新增列入 2026 年臺灣鳥類名錄。",
    meta: "2026 名錄新納入 · 陸域稀有迷鳥"
  },
  {
    name: "白燕鷗",
    sci: "Gygis candida",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/white_tern.jpg",
    desc: "通體雪白、飛行輕盈優雅的遠洋燕鷗，納入《2026 年臺灣鳥類名錄》21 種新增鳥種名單。",
    meta: "2026 名錄新納入 · 遠洋過境／迷鳥"
  },
  {
    name: "灰面鵟鷹（國慶鳥）",
    sci: "Butastur indicus",
    category: "migration-record",
    tag: "2026.10 創 38 年新高",
    img: "images/grey_faced_buzzard.jpg",
    desc: "2026 年 10 月墾丁國家公園秋季遷徙猛禽調查中，過境恆春半島總數突破 <mark class='hl-pink'>16 萬 2 千隻</mark>，創 38 年有計畫調查以來歷史新高。",
    meta: "地點：屏東墾丁 · 2026 秋季過境破 16.2 萬隻"
  },
  {
    name: "赤腹鷹",
    sci: "Tachyspiza soloensis",
    category: "migration-record",
    tag: "2026.09 高峰提前",
    img: "images/chinese_sparrowhawk.jpg",
    desc: "2026 年 9 月桃園市野鳥學會在<mark class='hl-yellow'>虎頭山</mark>觀察到赤腹鷹過境高峰較往年提前半個多月（集中 9 月上旬），單日最高突破千隻。",
    meta: "地點：桃園虎頭山 · 過境時序顯著提前"
  },
  {
    name: "黑面琵鷺",
    sci: "Platalea minor",
    category: "migration-record",
    tag: "2026 全球佔比 61%",
    img: "images/black_faced_spoonbill.jpg",
    desc: "2026 年春季全球同步普查中，全球共 7,746 隻，台灣記錄 <mark class='hl-pink'>4,700 餘隻（佔全球約 61%）</mark>再創新高，受惠於友善魚塭生態給付政策。",
    meta: "地點：西南沿海濕地 · 台灣度冬族群創新高"
  }
];

const shortAnswerData = [
  {
    tag: "題目 01 · PDF P.1 生態遷徙與植物",
    q: "1. 筆記中的 Bluebonnet 是什麼植物？它與哪部台灣電影有關？另外請列出筆記中提到的四類「會遷徙的物種」以及「全球淨遷移」的含義。",
    keywords: "<mark class='hl-green'>德州州花藍帽花（德州羽扇豆）</mark>、<mark class='hl-pink'>《魯冰花》</mark>、<mark class='hl-green'>無尾蝙蝠、帝王斑蝶、候鳥、紫斑蝶</mark>、<mark class='hl-yellow'>地球移入出（淨遷移為零）</mark>",
    answer: "Bluebonnet 是美國德州州花「藍帽花（德州羽扇豆）」，與台灣電影《魯冰花》同屬羽扇豆屬植物。筆記列舉會遷徙的物種包含：無尾蝙蝠、帝王斑蝶、候鳥與紫斑蝶。而「全球淨遷移 → 地球移入出」指就整個地球而言沒有外太空的移入與移出，所有人口遷移都是地球內部區域之間的移入與移出。"
  },
  {
    tag: "題目 02 · PDF P.1 小燕鷗與逆親水",
    q: "2. 什麼是都市水域的「逆親水」現象？除此之外，都市化對水鳥與自然生態還有哪些干擾？日本又如何保育「小燕鷗」？",
    keywords: "<mark class='hl-pink'>水池水泥化、雜物雜質 → 逆親水</mark>、<mark class='hl-yellow'>養動物（棄養外來種）</mark>、<mark class='hl-yellow'>燈太多（光害）</mark>、<mark class='hl-green'>小燕鷗（夏候鳥、往返澳洲）</mark>、<mark class='hl-yellow'>日本假鳥＋聲音誘引至人造灘</mark>",
    answer: "「逆親水」是指都市公園看似興建親水設施，卻將水池與岸線水泥化、堆置雜物雜質，反而破壞自然岸線使生物無法利用。此外，都市還有「養動物（棄養或放養）」與「燈太多（光害）」兩大人為干擾。小燕鷗是台灣的夏候鳥（遷徙可至澳洲），日本保育案例即透過「放置假鳥模型與播放聲音」，成功吸引小燕鷗到人造灘地繁殖。"
  },
  {
    tag: "題目 03 · PDF P.1–P.2 鵝的祖先與秋沙鴨辨識",
    q: "3. 歐洲鵝與亞洲鵝的野生祖先分別為何？亞洲家鵝與鴻雁在外觀上有何差異？又如何辨識「中華秋沙鴨」？",
    keywords: "<mark class='hl-green'>歐洲鵝：灰雁</mark>、<mark class='hl-green'>亞洲鵝：鴻雁</mark>、<mark class='hl-pink'>家鵝嘴基額瘤突起</mark>、<mark class='hl-pink'>中華秋沙鴨：腹魚鱗</mark>",
    answer: "歐洲鵝的祖先是「灰雁」，亞洲鵝的祖先是「鴻雁」。鴻雁嘴基平順無突起，馴化後的亞洲家鵝在額部有明顯隆起的「額瘤」且體態較圓胖。至於台灣極稀有的「中華秋沙鴨」，其最關鍵的野外辨識特徵為「腹魚鱗」（體側與腹部具有明顯的魚鱗狀斑紋），可與川秋沙、唐秋沙區分。"
  },
  {
    tag: "題目 04 · PDF P.2 托卵行為",
    q: "4. 請寫出鳥類「托卵行為」（Brood Parasitism）的定義，並舉出筆記中台灣兩種經典的托卵配對與雛鳥行為特徵。",
    keywords: "<mark class='hl-pink'>親鳥把蛋生在同種或其他種類鳥巢中，而不自己孵養</mark>、<mark class='hl-green'>噪鵑 → 台灣藍鵲（台灣藍雀）</mark>、<mark class='hl-green'>中杜鵑 → 灰頭鷦鶯</mark>、<mark class='hl-pink'>會殺他鳥幼鳥</mark>",
    answer: "托卵行為是指「親鳥把蛋生在同種或其他種類的鳥類的鳥巢中，而不自己孵養」。筆記中的兩組配對為：(1) 噪鵑將蛋托卵於台灣藍鵲（筆記寫台灣藍雀）的巢中；(2) 中杜鵑將蛋托卵於灰頭鷦鶯的巢中，且中杜鵑雛鳥孵化後「會殺他鳥幼鳥」（將寄主的蛋或幼鳥推出巢外），以獨佔親鳥餵食。"
  },
  {
    tag: "題目 05 · PDF P.3 郊區化與後郊區時期",
    q: "5. 請說明「郊區化（Suburbanization）」受到哪些批判？並解釋後郊區時期的「郊外住宅區（Exurbia）」與「邊緣城市（Edge City）」。",
    keywords: "<mark class='hl-yellow'>無止盡的住宅蔓延（休士頓）</mark>、<mark class='hl-pink'>恐怖社區（Disturbia）</mark>、<mark class='hl-pink'>分層的圈套（split-level trap）</mark>、<mark class='hl-yellow'>介於郊區與鄉村之間</mark>、<mark class='hl-pink'>高速公路＋購物中心（Shopping Mall）</mark>",
    answer: "郊區化受到兩大批判：(1) 造成無止盡的住宅蔓延以及為滿足居民而生的店面（如美國休士頓地區）；(2) 將郊區貶稱為「恐怖社區（Disturbia）」，並將郊區房屋形容為「分層的圈套（split-level trap）」。進入後郊區時期，人口進一步推向土地與房價更低、介於郊區與鄉村之間的地區，稱為「郊外住宅區（Exurbia）」；同時鄰近主要高速公路、具備就業與商業機能且以「購物中心（Shopping Mall）」為核心的「邊緣城市（Edge City）」也逐漸出現。"
  },
  {
    tag: "題目 06 · PDF P.3 仕紳化",
    q: "6. 什麼是「仕紳化（Gentrification）」？它與美國主要城市的衰落與再開發有什麼關係？",
    keywords: "<mark class='hl-pink'>為了富人而重建住宅與基礎建設</mark>、<mark class='hl-yellow'>不動產資本重新投資城內衰落地區</mark>、<mark class='hl-yellow'>改變對城市的舊式想法</mark>",
    answer: "「仕紳化（Gentrification）」是指為了富人而重建住宅和創造新的基礎建設，使不動產資本重新投資於城內原本衰落的地區。雖然部分衰落城市因再開發與仕紳化重建了部分基礎建設，但加上郊區、巨型都會、郊外住宅區與邊緣城市的興起，已使人們必須改變對城市的舊式想像。"
  },
  {
    tag: "題目 07 · PDF P.4 人口轉型理論",
    q: "7. 人口變化的三要素與死亡率下降的五大原因分別為何？請完整說明「人口轉型理論」的四個階段特徵。",
    keywords: "<mark class='hl-pink'>出生、遷徙、死亡</mark>、<mark class='hl-yellow'>生活水準、公共醫療、文化行為、醫學技術、政府行動</mark>、<mark class='hl-pink'>出生率的下降比死亡率緩慢</mark>、<mark class='hl-yellow'>高穩定→早期擴張→晚期擴張→低穩定</mark>",
    answer: "人口三要素為出生、遷徙、死亡；死亡率下降的五大原因為：(1) 生活水準改善、(2) 公共醫療、(3) 文化和行為、(4) 醫療與醫學技術進步、(5) 政府的行動。人口轉型理論（農業轉向工業化與都市化社會）分為四階段：第一階段（農業／高穩定）高死亡率、高出生率約略平衡；第二階段（過渡／早期擴張）死亡率下降但出生率仍高（因出生率下降比死亡率緩慢），總人口上升；第三階段（晚期擴張）低死亡率、出生率下降，總人口持續上升；最後一階段（低穩定）低死亡率、低生育率。"
  },
  {
    tag: "題目 08 · PDF P.5 遷移控制與推拉理論",
    q: "8. 21 世紀初期全球約有多少比例的人口在移動？請以「推拉理論（Push-Pull Theory）」說明促成移民的推力與拉力因素。",
    keywords: "<mark class='hl-pink'>全球 3% 人口移動</mark>、<mark class='hl-yellow'>全球化</mark>、<mark class='hl-pink'>推力：失業低薪、戰爭、饑荒、政治迫害、經濟蕭條</mark>、<mark class='hl-green'>拉力：友善政策、高薪低失業、正式與非正式網絡、語言文化相似</mark>",
    answer: "在 21 世紀初期，全球約有 3% 的人口在移動，與全球化密切相關，且移民構成許多國家人口的重要部分。推拉理論中，「推力」源於母國使人難以實現更好與安全生活的問題，如失業、低薪、戰爭、饑荒、政治迫害或經濟蕭條；「拉力」則包含移入國的友善移民政策、較高薪資或較低失業率、吸引移民的正式與非正式網絡，以及兩國間語言與文化的相似性。"
  },
  {
    tag: "題目 09 · PDF P.6–P.7 三大移民理論比較",
    q: "9. 請比較「新古典經濟學模型」、「移民新經濟學理論」與「網絡理論」的核心論點、代表學者與理論限制。",
    keywords: "<mark class='hl-yellow'>Harris & Todaro (1969) 薪資均衡、逮捕遣返成本、僅適用自願性</mark>、<mark class='hl-pink'>Oded Stark (1991) 家庭、齊默爾群體關係網</mark>、<mark class='hl-pink'>Douglas Massey 親友效應、鎖鏈式遷徙、coyote 人蛇</mark>",
    answer: "(1) 新古典經濟學模型（Harris and Todaro, 1969）：認為人口由勞力過剩低薪區流向高薪區直到薪資均衡，並考量逮捕與遣返成本；但其假設自我調控市場且只聚焦個人，僅適用於高度自由的「自願性」移動。(2) 移民新經濟學理論（Oded Stark, 1991）：引用齊默爾（Georg Simmel）的「群體關係網」，指出「家庭」才是決定個人是否移民的重要角色。(3) 網絡理論（Douglas Massey）：移民網絡串聯新舊移民與原鄉非移民，降低成本風險（含合法與非法如 coyote 人蛇）並提高薪資利益（有網絡者在美薪資較高），形成「親友效應」與「鎖鏈式遷徙」，納入經濟與非經濟條件，不斷言移民會止於薪資均衡。"
  },
  {
    tag: "題目 10 · PDF P.6 & P.8 課堂案例與提問",
    q: "10. 請簡述「靖盧（新竹收容所）」走入歷史的背景；並回答講義中兩個課堂問題：(1) 北美貿易協定（NAFTA）包含哪些國家？(2) 美國撤軍阿富汗對阿富汗人造成什麼影響？",
    keywords: "<mark class='hl-yellow'>1992 年成立、送走 6 越南移工＋1 中國偷渡客熄燈</mark>、<mark class='hl-pink'>NAFTA：美國、加拿大、墨西哥</mark>、<mark class='hl-pink'>阿富汗撤軍：難民外逃、女性權益倒退、人道經濟危機</mark>",
    answer: "新竹收容所（靖盧）自 1992 年成立，過去收容大量中國籍偷渡客，在送走最後 6 名越南籍偷渡移工與 1 名中國籍偷渡客後正式熄燈，因兩岸時空環境變遷已完成階段性任務，未來將轉型歷史空間。(1) 北美貿易協定（NAFTA）成員國為：美國、加拿大、墨西哥（現為 USMCA）。(2) 美國撤軍阿富汗後塔利班重掌政權，造成大批擔憂迫害的阿富汗人成為難民與尋求庇護者外逃、女性受教與就業權受限，並引發國際援助中斷與嚴重經濟人道危機。"
  },
  {
    tag: "題目 11 · PDF P.8–P.9 移民類型與歐洲高牆",
    q: "11. 請區分「難民」、「尋求庇護者」、「勞工移民」與「無證移民」（含誰較可能成為無證移民）；並說明 2021 年白俄羅斯—波蘭邊界圍牆帶來什麼生態衝擊？",
    keywords: "<mark class='hl-yellow'>難民（安全／戰爭災害）</mark>、<mark class='hl-yellow'>尋求庇護者（政治／宗教壓迫）</mark>、<mark class='hl-pink'>難民與勞工移民可能是無證移民，但尋求庇護者通常不太可能非法滯留</mark>、<mark class='hl-pink'>阻擋移民也阻擋野生動物</mark>",
    answer: "「難民」是因戰爭或災害（如俄烏戰爭、越戰）對安全感到擔憂而被迫非志願離開家鄉；「尋求庇護者」多為逃離政治或宗教壓迫；「勞工移民」受母國低薪推力與他國高薪拉力移動；「無證移民」則是未取得有效授權或持護照逾期居留者。講義特別強調：難民與勞工移民有可能是無證移民，但尋求庇護者通常不太可能非法待在移入國。另據環境資訊中心（2024.12.16），2021 年波蘭在白俄羅斯邊界強化鐵絲網圍牆阻擋上萬名移民進入歐盟，同時也阻斷了野生動物的天然遷徙通道。"
  },
  {
    tag: "題目 12 · 2026 台灣稀有過境鳥與 11–12 月鳥訊",
    q: "12. 《2026 年臺灣鳥類名錄》達成什麼里程碑？請舉出 2026 年（特別是 11–12 月）在台灣與都市公園出現的稀有過境鳥或迷鳥紀錄。",
    keywords: "<mark class='hl-pink'>90 科 703 種（新增 21 種）</mark>、<mark class='hl-green'>斑鶲（11月宜蘭，睽違18年）</mark>、<mark class='hl-green'>白額雁（12月茄萣15隻）</mark>、<mark class='hl-green'>田鵐（12月金城湖）</mark>、<mark class='hl-green'>赤頸鶇（台中都會公園首筆）</mark>、<mark class='hl-green'>遺鷗（台南第5筆）</mark>",
    answer: "中華民國野鳥學會於 2026 年 5 月公布《2026 年臺灣鳥類名錄》，新增 21 種鳥類，達 90 科 703 種，首度突破 700 種大關。近期代表紀錄包括：(1) 斑鶲：2026 年 11 月初現身宜蘭蘇澳頂寮，睽違 18 年再現蹤的大迷鳥；(2) 白額雁：12 月中旬 15 隻成群造訪高雄茄萣濕地；(3) 田鵐：12 月現蹤新竹金城湖／香山濕地；(4) 赤頸鶇：2026 年 10 月台中都會公園首度記錄的都市過境迷鳥；以及 1 月台南將軍鹽田第 5 筆的「遺鷗」與 10 月墾丁破 16.2 萬隻的「灰面鵟鷹」。"
  }
];

function createSpeciesCard(item, isAmber = false) {
  return `
    <article class="species-card">
      <img class="species-img" src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="species-body">
        <div class="species-meta">
          <span class="pill ${isAmber ? "pill-amber" : ""}">${item.tag}</span>
          <span class="sci-name">${item.sci}</span>
        </div>
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        ${item.meta ? `<div class="record-date">${item.meta}</div>` : ""}
      </div>
    </article>
  `;
}

function renderAll() {
  const migrationEl = document.getElementById("pdf-migration-cards");
  if (migrationEl) {
    migrationEl.innerHTML = pdfMigrationSpecies.map(item => createSpeciesCard(item)).join("");
  }

  const waterbirdsEl = document.getElementById("pdf-waterbirds-cards");
  if (waterbirdsEl) {
    waterbirdsEl.innerHTML = pdfWaterbirds.map(item => createSpeciesCard(item)).join("");
  }

  renderRareBirds("all");
  renderShortAnswers();
}

function renderRareBirds(filter) {
  const container = document.getElementById("rare-birds-cards");
  if (!container) return;
  const list = filter === "all"
    ? rareTaiwanBirds
    : rareTaiwanBirds.filter(b => b.category === filter);
  container.innerHTML = list.map(item => createSpeciesCard(item, item.category === "vagrant" || item.category === "novdec2026")).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderRareBirds(btn.dataset.filter);
  });
});

function setStage(stage) {
  document.querySelectorAll(".stage-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.stage === stage);
  });
  document.querySelectorAll(".stage-band").forEach(band => {
    band.classList.toggle("active", band.dataset.stage === stage);
  });
}

document.querySelectorAll(".stage-btn, .stage-band").forEach(el => {
  el.addEventListener("click", () => setStage(el.dataset.stage));
});
setStage("1");

function renderShortAnswers() {
  const container = document.getElementById("short-answer-container");
  if (!container) return;
  container.innerHTML = shortAnswerData.map((item, idx) => `
    <article class="sa-card">
      <div class="sa-head">
        <span class="sa-num">${item.tag}</span>
      </div>
      <h4>${item.q}</h4>
      <textarea class="sa-input" placeholder="在這裡練習寫下你的簡答（建議先寫關鍵名詞，再補充定義與案例）..."></textarea>
      <button type="button" class="sa-toggle" data-sa="${idx}">顯示參考擬答</button>
      <div class="sa-answer" id="sa-ans-${idx}">
        <div class="sa-keywords"><strong>必寫關鍵詞：</strong>${item.keywords}</div>
        <div><strong>參考擬答：</strong>${item.answer}</div>
      </div>
    </article>
  `).join("");

  container.querySelectorAll(".sa-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = btn.dataset.sa;
      const ansEl = document.getElementById(`sa-ans-${idx}`);
      const isOpen = ansEl.classList.toggle("open");
      btn.classList.toggle("open", isOpen);
      btn.textContent = isOpen ? "收合參考擬答" : "顯示參考擬答";
    });
  });

  const toggleAllBtn = document.getElementById("toggle-all-sa");
  if (toggleAllBtn) {
    let allOpen = false;
    toggleAllBtn.addEventListener("click", () => {
      allOpen = !allOpen;
      container.querySelectorAll(".sa-answer").forEach(el => el.classList.toggle("open", allOpen));
      container.querySelectorAll(".sa-toggle").forEach(b => {
        b.classList.toggle("open", allOpen);
        b.textContent = allOpen ? "收合參考擬答" : "顯示參考擬答";
      });
      toggleAllBtn.textContent = allOpen ? "一鍵收合全部 12 題擬答" : "一鍵展開全部 12 題擬答";
    });
  }
}

renderAll();
