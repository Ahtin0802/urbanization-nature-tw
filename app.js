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
    desc: "筆記特別註記「腹魚鱗」，兩脅與腹部有明顯魚鱗狀斑紋，為全球瀕危、台灣極稀有的冬候／迷鳥。"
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

const quizData = [
  {
    q: "1. 課堂筆記中提到都市公園水池水泥化、堆置雜物，使生物無法利用水域邊緣的現象稱為什麼？",
    options: ["仕紳化（Gentrification）", "逆親水", "鎖鏈式遷徙", "群體關係網"],
    answer: 1,
    explain: "筆記第一頁明確指出「水池水泥化、雜物雜質 → 逆親水」，看似親水卻破壞自然生態。"
  },
  {
    q: "2. 關於鳥類「托卵行為」與中華秋沙鴨的特徵，下列哪一項配對正確？",
    options: [
      "中杜鵑托卵於灰頭鷦鶯巢中，且會殺害他鳥幼鳥；中華秋沙鴨腹部有魚鱗紋",
      "噪鵑托卵於灰頭鷦鶯巢中；中華秋沙鴨是歐洲鵝的祖先",
      "川秋沙托卵於台灣藍鵲巢中；灰雁是亞洲鵝的祖先",
      "小燕鷗會將蛋生在白冠雞的巢中"
    ],
    answer: 0,
    explain: "筆記第二頁記載：中華秋沙「腹魚鱗」；噪鵑→台灣藍鵲，中杜鵑→灰頭鷦鶯（會殺他鳥幼鳥）。"
  },
  {
    q: "3. 2026 年 5 月中華民國野鳥學會公布的《2026 年臺灣鳥類名錄》中，台灣紀錄鳥種總數首度突破多少種？",
    options: ["550 種", "686 種", "703 種（90 科）", "820 種"],
    answer: 2,
    explain: "2026 年名錄新增 21 種、減少 4 種，總數由 686 種增至 703 種（90 科），首度突破 700 種大關。"
  },
  {
    q: "4. 下列哪位學者提出「移民新經濟學理論」，強調「家庭」在移民決策中的角色，並引用齊默爾的群體關係網？",
    options: ["Harris and Todaro (1969)", "Oded Stark (1991)", "Douglas Massey", "Georg Simmel"],
    answer: 1,
    explain: "Oded Stark (1991) 提出移民新經濟學理論，質疑新古典模型忽略群體關係網，並影響了 Douglas Massey 的網絡理論。"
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

// Quiz
function renderQuiz() {
  const container = document.getElementById("quiz-container");
  if (!container) return;
  container.innerHTML = quizData.map((q, qi) => `
    <div class="quiz-q" data-qi="${qi}">
      <h4>${q.q}</h4>
      <div class="quiz-options">
        ${q.options.map((opt, oi) => `
          <button class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${opt}</button>
        `).join("")}
      </div>
      <div class="quiz-explain" id="explain-${qi}"></div>
    </div>
  `).join("");

  container.querySelectorAll(".quiz-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const qi = Number(btn.dataset.qi);
      const oi = Number(btn.dataset.oi);
      const q = quizData[qi];
      const siblings = container.querySelectorAll(`.quiz-opt[data-qi="${qi}"]`);
      siblings.forEach((s, idx) => {
        s.disabled = true;
        if (idx === q.answer) s.classList.add("correct");
        else if (idx === oi) s.classList.add("wrong");
      });
      document.getElementById(`explain-${qi}`).textContent =
        (oi === q.answer ? "✓ 答對了！" : "✗ 再想一下：") + q.explain;
    });
  });
}

renderAll();
