const pdfMigrationSpecies = [
  {
    name: "德州藍帽花（德州羽扇豆）",
    sci: "Lupinus texensis",
    tag: "德州州花",
    img: "images/bluebonnet.jpg",
    desc: "美國德州州花（Bluebonnet），與台灣電影《魯冰花》所指的羽扇豆屬（Lupinus）植物為親戚；筆記亦連帶提及科羅拉多河流域生態。"
  },
  {
    name: "帝王斑蝶",
    sci: "Danaus plexippus",
    tag: "跨世代遷徙",
    img: "images/monarch.jpg",
    desc: "北美著名遷徙性蝴蝶，能跨越數千公里往返美加與墨西哥度冬區，是筆記中手繪的遷徙代表物種。"
  },
  {
    name: "紫斑蝶",
    sci: "Euploea spp.",
    tag: "台灣遷徙蝶類",
    img: "images/purple_crow.jpg",
    desc: "台灣代表性遷徙蝴蝶，每年秋冬南遷至高雄茂林等地越冬，春季北返，與無尾蝠、候鳥同列會遷徙的物種。"
  },
  {
    name: "無尾蝠 & 候鳥",
    sci: "Tadarida brasiliensis",
    tag: "長距離遷徙",
    img: "images/little_tern.jpg",
    desc: "課堂提及的墨西哥無尾蝠與各類候鳥，皆仰賴跨區域的棲地廊道與季節性資源完成遷徙。"
  }
];

const pdfWaterbirds = [
  {
    name: "白冠雞",
    sci: "Fulica atra",
    tag: "都市公園水鳥",
    img: "images/eurasian_coot.jpg",
    desc: "額頭有顯著白色額板、全身黑灰，常見於都市湖泊與公園濕地。"
  },
  {
    name: "琵嘴鴨",
    sci: "Spatula clypeata",
    tag: "都市公園水鳥",
    img: "images/northern_shoveler.jpg",
    desc: "筆記寫「埤嘴鴨」，擁有寬大如湯匙般的嘴喙，擅長在水面濾食浮游生物。"
  },
  {
    name: "黑鵯 / 烏鶇辨識",
    sci: "Turdus merula",
    tag: "筆記手繪鳥類",
    img: "images/common_blackbird.jpg",
    desc: "筆記標註「黑鵯」，手繪為黑羽、黃嘴、黃眼圈與黃腳特徵（對應常見於公園草地的烏鶇雄鳥）。"
  },
  {
    name: "川秋沙",
    sci: "Mergus merganser",
    tag: "冬候／迷鳥",
    img: "images/common_merganser.jpg",
    desc: "大型潛水食魚鴨類，嘴喙細長帶鋸齒，棲息於清澈溪流與水庫。"
  },
  {
    name: "中華秋沙鴨（唐秋沙）",
    sci: "Mergus squamatus",
    tag: "腹魚鱗特徵",
    img: "images/scaly_sided_merganser.jpg",
    desc: "筆記特別註記「<mark class='hl-pink'>腹魚鱗</mark>」，兩脅與腹部有明顯魚鱗狀斑紋，為全球瀕危、台灣極稀有的冬候／迷鳥。"
  }
];

const rareTaiwanBirds = [
  {
    name: "遺鷗",
    sci: "Ichthyaetus relictus",
    category: "vagrant",
    tag: "2026.01 台灣第5筆",
    img: "images/relict_gull.jpg",
    desc: "IUCN 紅皮書列為「易危（VU）」的全球極稀有鷗類。2026 年 1 月台南鳥友於將軍鹽田紅嘴鷗群中發現，推測受寒流南下影響迷航至此。",
    meta: "地點：台南將軍鹽田 · 狀態：極稀有迷鳥"
  },
  {
    name: "冠鷿鷈",
    sci: "Podiceps cristatus",
    category: "vagrant",
    tag: "2026.02 罕見現蹤",
    img: "images/great_crested_grebe.jpg",
    desc: "體型優雅的大型鷿鷈，2026 年 2 月現蹤台東卑南溪重要濕地觀測池，吸引大量鳥友觀察，地方鳥會特別呼籲避免水上活動干擾。",
    meta: "地點：台東卑南溪濕地 · 狀態：稀有冬候鳥"
  },
  {
    name: "斑臉海番鴨",
    sci: "Melanitta stejnegeri",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/stejnegers_scoter.jpg",
    desc: "2026 年 5 月中華鳥會《臺灣鳥類名錄》正式新增的 21 種鳥類之一。雄鳥全身漆黑、眼下具白斑，主要出沒於東北亞海域，在台灣屬罕見過境／冬候海鴨。",
    meta: "分類地位：2026 名錄新納入 · 海洋性過境鳥"
  },
  {
    name: "楔尾鷗",
    sci: "Rhodostethia rosea",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/rosss_gull.jpg",
    desc: "繁殖於北極圈苔原的夢幻小型鷗類，尾羽呈楔形、繁殖羽胸部帶粉紅色調。納入 2026 年臺灣鳥類名錄，代表台灣近年極罕見的遠距離迷鳥紀錄。",
    meta: "分類地位：2026 名錄新納入 · 極罕見迷鳥"
  },
  {
    name: "納茲卡鰹鳥",
    sci: "Sula granti",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/nazca_booby.jpg",
    desc: "原分布於東太平洋熱帶海域的遠洋海鳥，因野外觀測紀錄獲得審查確認，正式納入 2026 年臺灣鳥類名錄。",
    meta: "分類地位：2026 名錄新納入 · 遠洋迷鳥"
  },
  {
    name: "綠喉蜂虎",
    sci: "Merops orientalis",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/green_bee_eater.jpg",
    desc: "羽色翠綠、喉部帶藍綠色澤且具黑色過眼線的食蟲鳥類，因近年離島／野外發現紀錄而新增列入 2026 年臺灣鳥類名錄。",
    meta: "分類地位：2026 名錄新納入 · 稀有迷鳥"
  },
  {
    name: "白燕鷗",
    sci: "Gygis candida",
    category: "checklist2026",
    tag: "2026 名錄新增",
    img: "images/white_tern.jpg",
    desc: "通體雪白、飛行姿態輕盈如精靈的遠洋燕鷗，被納入 2026 年臺灣鳥類名錄新增物種名單。",
    meta: "分類地位：2026 名錄新納入 · 遠洋過境／迷鳥"
  },
  {
    name: "灰面鵟鷹（國慶鳥）",
    sci: "Butastur indicus",
    category: "migration-record",
    tag: "2026.10 創38年新高",
    img: "images/grey_faced_buzzard.jpg",
    desc: "2026 年 10 月墾丁國家公園秋季遷徙猛禽調查顯示，過境恆春半島的灰面鵟鷹總數突破 16 萬 2 千隻，創下 38 年有計畫調查以來最高紀錄。",
    meta: "地點：屏東墾丁 · 2026 秋季過境破 16.2 萬隻"
  },
  {
    name: "赤腹鷹",
    sci: "Tachyspiza soloensis",
    category: "migration-record",
    tag: "2026.09 高峰提前",
    img: "images/chinese_sparrowhawk.jpg",
    desc: "2026 年 9 月桃園市野鳥學會在虎頭山觀察到赤腹鷹過境高峰較往年提前半個多月（集中 9 月上旬），單日最高突破千隻，展現遷徙時序變化。",
    meta: "地點：桃園虎頭山 · 過境高峰顯著提前"
  },
  {
    name: "黑面琵鷺",
    sci: "Platalea minor",
    category: "migration-record",
    tag: "2026 全球佔比 61%",
    img: "images/black_faced_spoonbill.jpg",
    desc: "2026 年春季公布的全球同步普查中，全球總數 7,746 隻，台灣記錄到 4,700 餘隻（佔全球約 61%）再創新高，受惠於友善魚塭保育政策。",
    meta: "地點：西南沿海濕地 · 台灣度冬族群創新高"
  }
];

const shortAnswerData = [
  {
    tag: "生態 × 都市化（PDF P.1）",
    q: "1. 什麼是都市水域的「逆親水」現象？除此之外，都市化對水鳥與自然生態還有哪些人為干擾？（請舉小燕鷗保育為例說明如何友善營造）",
    keywords: "<mark class='hl-pink'>水池水泥化</mark>、<mark class='hl-pink'>逆親水</mark>、<mark class='hl-yellow'>棄養／放養動物</mark>、<mark class='hl-yellow'>光害（燈太多）</mark>、<mark class='hl-green'>小燕鷗（假鳥＋聲音誘引）</mark>",
    answer: "「逆親水」是指都市公園看似興建親水設施，卻將水池與岸線水泥化、堆置雜物雜質，阻斷水陸過渡帶，使生物反而無法棲息利用。此外，人為棄養／放養外來動物會壓迫原生水鳥，夜間過度照明（光害）則干擾候鳥遷徙與夜行動物作息。相對地，日本針對夏候鳥「小燕鷗」採用假鳥（誘鳥模型）與播放聲音，成功吸引牠們到人造灘地繁殖，是良性的棲地營造示範。"
  },
  {
    tag: "鳥類行為與辨識（PDF P.2）",
    q: "2. 請解釋什麼是鳥類的「托卵行為」（Brood Parasitism）？並舉出筆記中台灣兩種經典的托卵配對與雛鳥行為特徵。",
    keywords: "<mark class='hl-pink'>不自己孵養</mark>、<mark class='hl-yellow'>產卵於他鳥巢中</mark>、<mark class='hl-green'>噪鵑 → 台灣藍鵲</mark>、<mark class='hl-green'>中杜鵑 → 灰頭鷦鶯</mark>、<mark class='hl-pink'>會殺他鳥幼鳥</mark>",
    answer: "「托卵行為」是指親鳥將蛋產在同種或其他種類鳥類的鳥巢中，而不自己孵蛋育雛，將育雛成本轉嫁給寄主。筆記中兩個代表性配對為：(1) 噪鵑將卵托付給「台灣藍鵲」（筆記寫台灣藍雀）；(2) 中杜鵑將卵托付給體型較小的「灰頭鷦鶯」，且中杜鵑雛鳥孵化後會將寄主的蛋或他鳥幼鳥推出巢外殺害，以獨佔親鳥餵食。"
  },
  {
    tag: "物種演化與辨識（PDF P.1–P.2）",
    q: "3. 請說明歐洲鵝與亞洲鵝的野生祖先分別為何？又如何辨識台灣極稀有的「中華秋沙鴨（唐秋沙）」？",
    keywords: "<mark class='hl-green'>歐洲鵝：灰雁</mark>、<mark class='hl-green'>亞洲鵝：鴻雁</mark>、<mark class='hl-yellow'>家鵝額瘤</mark>、<mark class='hl-pink'>中華秋沙鴨：腹魚鱗</mark>",
    answer: "歐洲家鵝的野生祖先是「灰雁」，亞洲（中國）家鵝的祖先則是「鴻雁」；相較於嘴基平順的鴻雁，馴化後的家鵝額部有明顯隆起的額瘤且體態較圓胖。至於「中華秋沙鴨（唐秋沙）」最關鍵的野外辨識特徵為「腹魚鱗」，即其兩脅與腹部具有清晰且規則的魚鱗狀斑紋，不同於一般川秋沙。"
  },
  {
    tag: "都市社會學（PDF P.3）",
    q: "4. 請簡述「郊區化（Suburbanization）」、「邊緣城市（Edge City）」與「仕紳化（Gentrification）」三個都市空間概念的意義。",
    keywords: "<mark class='hl-yellow'>住宅蔓延</mark>、<mark class='hl-pink'>恐怖社區（Disturbia）</mark>、<mark class='hl-yellow'>高速公路＋購物中心</mark>、<mark class='hl-pink'>為富人重建／資本回流</mark>",
    answer: "(1) 郊區化：人口與住宅大量向市郊蔓延（如美國休士頓），批判者將其稱為「恐怖社區（Disturbia）」或「分層的圈套（split-level trap）」。(2) 邊緣城市：後郊區時期鄰近主要高速公路的新興聚落，具備就業、商業消費機能，並以大型「購物中心（Shopping Mall）」為核心。(3) 仕紳化：不動產資本重新投資城內衰落地區，為了較富裕階層而重建住宅與基礎建設，往往改變原有社區結構。"
  },
  {
    tag: "人口學（PDF P.4）",
    q: "5. 人口轉型理論（Demographic Transition Theory）包含哪四個階段？死亡率在早期下降的五大原因為何？",
    keywords: "<mark class='hl-pink'>出生、遷徙、死亡</mark>、<mark class='hl-yellow'>高穩定 → 早期擴張 → 晚期擴張 → 低穩定</mark>、<mark class='hl-yellow'>生活水準、公共醫療、文化行為、醫學技術、政府行動</mark>",
    answer: "人口變化取決於出生、遷徙與死亡三要素。人口轉型分為四階段：(1) 第一階段（農業／高穩定）：高出生率、高死亡率；(2) 第二階段（過渡／早期擴張）：死亡率迅速下降、出生率仍高，總人口快速上升；(3) 第三階段（晚期擴張）：死亡率維持低檔、出生率開始明顯下降，總人口續增但趨緩；(4) 第四階段（低穩定）：低死亡率、低生育率。死亡率下降五大原因為：生活水準改善、公共醫療、文化和行為、醫療與醫學技術進步、政府的行動。"
  },
  {
    tag: "人類遷移理論（PDF P.5–P.7）",
    q: "6. 請比較解釋人口遷移的「新古典經濟學模型」、「移民新經濟學理論」與「網絡理論」有何不同？",
    keywords: "<mark class='hl-yellow'>薪資均衡／自願性（Harris & Todaro）</mark>、<mark class='hl-pink'>家庭決策／群體關係網（Oded Stark、齊默爾）</mark>、<mark class='hl-pink'>親友效應／鎖鏈式遷徙（Douglas Massey）</mark>",
    answer: "(1) 新古典經濟學模型（Harris & Todaro）：聚焦個人理性與工資差異，認為人口會從勞力過剩、低薪區流向高薪區直到均衡，並考量遣返成本，但僅適用「自願性」移動。(2) 移民新經濟學理論（Oded Stark）：引用齊默爾的「群體關係網」，指出「家庭」才是決定移民與分散風險的核心單位。(3) 網絡理論（Douglas Massey）：強調先後移民與原鄉間的人際網絡能降低資訊與遷徙風險（合法或如 coyote 人蛇等非法管道），形成「親友效應」與「鎖鏈式遷徙」，且不必然在薪資均衡時停止。"
  },
  {
    tag: "移民類型與生態反思（PDF P.8–P.9）",
    q: "7. 請區分「難民」、「尋求庇護者」與「無證移民」；並說明 2021 年白俄羅斯—波蘭邊界高牆對人類與自然界造成什麼影響？",
    keywords: "<mark class='hl-yellow'>非志願安全擔憂（戰爭災害）</mark>、<mark class='hl-yellow'>政治或宗教迫害</mark>、<mark class='hl-yellow'>未取得有效授權／逾期居留</mark>、<mark class='hl-pink'>同時阻擋移民與野生動物遷徙</mark>",
    answer: "「難民」是因戰爭或災害等安全威脅被迫非志願離開家鄉；「尋求庇護者」通常是逃離政治或宗教迫害（較不太可能非法滯留）；「無證移民」則是未取得有效授權或逾期居留者。2021 年波蘭為阻擋經白俄羅斯進入歐盟的上萬名移民而強化鐵絲網圍牆，結果這道政治高牆不僅阻擋了人類移民，也同時切斷並阻擋了野生動物的天然遷徙廊道。"
  },
  {
    tag: "2026 台灣鳥訊增補",
    q: "8. 《2026 年臺灣鳥類名錄》達成什麼重要里程碑？請舉出 2 種近期（2025–2026）出現在台灣的稀有過境鳥、迷鳥或破紀錄鳥類。",
    keywords: "<mark class='hl-pink'>90 科 703 種（突破 700 種）</mark>、<mark class='hl-green'>遺鷗（2026.01 台南第5筆）</mark>、<mark class='hl-green'>冠鷿鷈（台東卑南溪）</mark>、<mark class='hl-green'>斑臉海番鴨／楔尾鷗／灰面鵟鷹 16.2 萬隻</mark>",
    answer: "中華民國野鳥學會於 2026 年 5 月公布的《2026 年臺灣鳥類名錄》新增 21 種鳥類，使台灣紀錄鳥種達到 90 科 703 種，首度突破 700 大關。近期重要紀錄包含：(1) 遺鷗：IUCN 易危物種，2026 年 1 月現蹤台南將軍鹽田，為台灣第 5 筆紀錄；(2) 冠鷿鷈：2026 年 2 月罕見現身台東卑南溪濕地；(3) 2026 名錄新納入的斑臉海番鴨、楔尾鷗、納茲卡鰹鳥等稀有過境／迷鳥，以及 2026 年 10 月墾丁過境突破 16.2 萬隻創 38 年新高的灰面鵟鷹。"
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
  renderQuiz();
}

function renderRareBirds(filter) {
  const container = document.getElementById("rare-birds-cards");
  if (!container) return;
  const list = filter === "all"
    ? rareTaiwanBirds
    : rareTaiwanBirds.filter(b => b.category === filter);
  container.innerHTML = list.map(item => createSpeciesCard(item, item.category === "vagrant")).join("");
}

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderRareBirds(btn.dataset.filter);
  });
});

// Demographic Transition interactive stages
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

// Short-Answer Exam Prep
function renderQuiz() {
  const container = document.getElementById("quiz-container");
  if (!container) return;
  container.innerHTML = shortAnswerData.map((item, idx) => `
    <article class="sa-card">
      <div class="sa-head">
        <span class="sa-num">${item.tag}</span>
      </div>
      <h4>${item.q}</h4>
      <textarea class="sa-input" placeholder="在這裡先試著條列寫下你的簡答關鍵詞..."></textarea>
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
      toggleAllBtn.textContent = allOpen ? "一鍵收合全部擬答" : "一鍵展開全部擬答";
    });
  }
}

renderAll();
