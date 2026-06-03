// =====================
//  Translations (i18n)
// =====================
const i18n = {
  ja: {
    siteTitle:       "インターナショナルスクール比較",
    heroTitle:       "中国・日本のインターナショナルスクールを比較",
    heroDesc:        "学費、カリキュラム、所在地などから最適なスクールを見つけましょう",
    filterCountry:   "国で絞り込み",
    filterCurriculum:"カリキュラムで絞り込み",
    filterSort:      "並び替え",
    all:             "すべて",
    japan:           "🇯🇵 日本",
    china:           "🇨🇳 中国",
    american:        "米国式",
    british:         "英国式",
    sortName:        "学校名順",
    sortTuitionAsc:  "学費：安い順",
    sortTuitionDesc: "学費：高い順",
    schoolsShowing:  "校を表示中",
    labelCurriculum: "カリキュラム",
    labelAccred:     "認定",
    labelGrades:     "対象学年",
    labelLanguage:   "授業言語",
    labelTuition:    "年間学費（目安）",
    labelFeatures:   "特色",
    visitWebsite:    "公式サイトへ →",
    noResults:       "該当する学校が見つかりませんでした",
    japan_label:     "日本",
    china_label:     "中国",
    footerNote:      "※ 掲載情報はサンプルデータです。最新情報は各学校の公式サイトをご確認ください。",
  },
  en: {
    siteTitle:       "International School Comparison",
    heroTitle:       "Compare International Schools in China & Japan",
    heroDesc:        "Find the best school by tuition, curriculum, and location",
    filterCountry:   "Filter by Country",
    filterCurriculum:"Filter by Curriculum",
    filterSort:      "Sort by",
    all:             "All",
    japan:           "🇯🇵 Japan",
    china:           "🇨🇳 China",
    american:        "American",
    british:         "British",
    sortName:        "School Name",
    sortTuitionAsc:  "Tuition: Low to High",
    sortTuitionDesc: "Tuition: High to Low",
    schoolsShowing:  "schools shown",
    labelCurriculum: "Curriculum",
    labelAccred:     "Accreditation",
    labelGrades:     "Grades",
    labelLanguage:   "Language",
    labelTuition:    "Annual Tuition (est.)",
    labelFeatures:   "Features",
    visitWebsite:    "Visit Website →",
    noResults:       "No schools found matching your criteria",
    japan_label:     "Japan",
    china_label:     "China",
    footerNote:      "※ Data shown is for sample purposes only. Please check each school's official website for the latest information.",
  },
  zh: {
    siteTitle:       "国际学校比较",
    heroTitle:       "比较中国和日本的国际学校",
    heroDesc:        "通过学费、课程、地点，找到最适合的学校",
    filterCountry:   "按国家筛选",
    filterCurriculum:"按课程筛选",
    filterSort:      "排序方式",
    all:             "全部",
    japan:           "🇯🇵 日本",
    china:           "🇨🇳 中国",
    american:        "美国课程",
    british:         "英国课程",
    sortName:        "学校名称",
    sortTuitionAsc:  "学费：从低到高",
    sortTuitionDesc: "学费：从高到低",
    schoolsShowing:  "所学校",
    labelCurriculum: "课程体系",
    labelAccred:     "认证",
    labelGrades:     "年级",
    labelLanguage:   "教学语言",
    labelTuition:    "年学费（参考）",
    labelFeatures:   "特色",
    visitWebsite:    "官方网站 →",
    noResults:       "未找到符合条件的学校",
    japan_label:     "日本",
    china_label:     "中国",
    footerNote:      "※ 所示数据仅供参考，请访问各学校官方网站获取最新信息。",
  },
};

// =====================
//  School Data (sample)
// =====================
const schools = [
  // ---- Japan ----
  {
    id: 1, country: "japan",
    name: {
      ja: "アメリカンスクール・イン・ジャパン (ASIJ)",
      en: "American School in Japan (ASIJ)",
      zh: "日本美国学校（ASIJ）",
    },
    city: { ja: "東京（三鷹）", en: "Tokyo (Mitaka)", zh: "东京（三鹰）" },
    curriculum: ["American", "IB"],
    accreditation: "WASC / IBO",
    grades: { ja: "プレK〜12年生", en: "PreK–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 30000,
    features: {
      ja: ["充実した大学進学実績", "スポーツ・芸術プログラム", "広大なキャンパス"],
      en: ["Top university placements", "Strong sports & arts programs", "Large campus"],
      zh: ["顶尖大学录取率高", "体育艺术项目丰富", "校园宽阔"],
    },
    website: "https://www.asij.ac.jp",
  },
  {
    id: 2, country: "japan",
    name: {
      ja: "ブリティッシュ・スクール・イン・トウキョウ",
      en: "British School in Tokyo",
      zh: "东京英国学校",
    },
    city: { ja: "東京", en: "Tokyo", zh: "东京" },
    curriculum: ["British"],
    accreditation: "BSO / Cambridge",
    grades: { ja: "1〜13年生", en: "Years 1–13", zh: "1至13年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 28000,
    features: {
      ja: ["英国式カリキュラム", "Cambridge認定", "IGCSE・Aレベル対応"],
      en: ["British curriculum", "Cambridge certified", "IGCSE & A-Level"],
      zh: ["英国课程体系", "剑桥认证", "IGCSE和A-Level"],
    },
    website: "https://www.bst.ac.jp",
  },
  {
    id: 3, country: "japan",
    name: {
      ja: "横浜インターナショナルスクール (YIS)",
      en: "Yokohama International School (YIS)",
      zh: "横滨国际学校（YIS）",
    },
    city: { ja: "横浜", en: "Yokohama", zh: "横滨" },
    curriculum: ["IB"],
    accreditation: "IBO / WASC",
    grades: { ja: "K〜12年生", en: "K–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 25000,
    features: {
      ja: ["IB全課程対応（PYP・MYP・DP）", "多文化コミュニティ", "横浜の豊かな環境"],
      en: ["Full IB continuum (PYP, MYP, DP)", "Multicultural community", "Scenic Yokohama location"],
      zh: ["IB全课程（PYP·MYP·DP）", "多元文化社区", "横滨优美环境"],
    },
    website: "https://www.yis.ac.jp",
  },
  {
    id: 4, country: "japan",
    name: {
      ja: "カナディアン・アカデミー",
      en: "Canadian Academy",
      zh: "加拿大学院",
    },
    city: { ja: "神戸", en: "Kobe", zh: "神户" },
    curriculum: ["IB", "American"],
    accreditation: "IBO / WASC",
    grades: { ja: "K〜12年生", en: "K–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 23000,
    features: {
      ja: ["IB認定ワールドスクール", "神戸の美しいキャンパス", "少人数クラス"],
      en: ["IB World School", "Beautiful Kobe campus", "Small class sizes"],
      zh: ["IB认证世界学校", "神户美丽校园", "小班制教学"],
    },
    website: "https://www.canacad.ac.jp",
  },
  {
    id: 5, country: "japan",
    name: {
      ja: "大阪インターナショナルスクール (OIS)",
      en: "Osaka International School (OIS)",
      zh: "大阪国际学校（OIS）",
    },
    city: { ja: "大阪（箕面）", en: "Osaka (Minoh)", zh: "大阪（箕面）" },
    curriculum: ["IB"],
    accreditation: "IBO",
    grades: { ja: "K〜12年生", en: "K–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 20000,
    features: {
      ja: ["IBワールドスクール認定", "多様なコミュニティ", "自然豊かな箕面の環境"],
      en: ["IB World School", "Diverse community", "Nature-rich Minoh environment"],
      zh: ["IB世界学校认证", "多元化社区", "箕面自然优美环境"],
    },
    website: "https://www.senri.ed.jp",
  },
  {
    id: 6, country: "japan",
    name: {
      ja: "西町インターナショナルスクール (NIS)",
      en: "Nishimachi International School (NIS)",
      zh: "西町国际学校（NIS）",
    },
    city: { ja: "東京（港区）", en: "Tokyo (Minato)", zh: "东京（港区）" },
    curriculum: ["American"],
    accreditation: "WASC / EARCOS",
    grades: { ja: "K〜9年生", en: "K–Grade 9", zh: "幼儿园至9年级" },
    language: { ja: "英語・日本語バイリンガル", en: "English / Japanese bilingual", zh: "英日双语" },
    annualTuition: 22000,
    features: {
      ja: ["英日バイリンガル教育", "少人数コミュニティ", "港区の好立地"],
      en: ["English/Japanese bilingual", "Small community feel", "Prime Minato-ku location"],
      zh: ["英日双语教育", "小班制社区", "港区优越地段"],
    },
    website: "https://www.nishimachi.ac.jp",
  },
  {
    id: 13, country: "japan",
    name: {
      ja: "セント・メリーズ・インターナショナルスクール",
      en: "St. Mary's International School",
      zh: "圣玛丽国际学校",
    },
    city: { ja: "東京（世田谷）", en: "Tokyo (Setagaya)", zh: "东京（世田谷）" },
    curriculum: ["American"],
    accreditation: "WASC / EARCOS",
    grades: { ja: "K〜12年生（男子校）", en: "K–Grade 12 (Boys only)", zh: "幼儿园至12年级（男校）" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 24000,
    features: {
      ja: ["男子校（国際的なカトリック校）", "充実した大学進学サポート", "スポーツ・クラブ活動が豊富"],
      en: ["Boys-only international Catholic school", "Strong university counseling", "Rich sports & club activities"],
      zh: ["男校（国际天主教学校）", "大学升学指导完善", "体育社团活动丰富"],
    },
    website: "https://www.smis.ac.jp",
  },
  {
    id: 14, country: "japan",
    name: {
      ja: "代々木インターナショナルスクール",
      en: "Yoyogi International School",
      zh: "代代木国际学校",
    },
    city: { ja: "東京（渋谷）", en: "Tokyo (Shibuya)", zh: "东京（涩谷）" },
    curriculum: ["IB"],
    accreditation: "IBO",
    grades: { ja: "プレK〜8年生", en: "PreK–Grade 8", zh: "幼儿园至8年级" },
    language: { ja: "英語・日本語バイリンガル", en: "English / Japanese bilingual", zh: "英日双语" },
    annualTuition: 18000,
    features: {
      ja: ["少人数制のアットホームな環境", "英日バイリンガル教育", "渋谷・代々木の好立地"],
      en: ["Small, close-knit community", "English/Japanese bilingual approach", "Convenient Shibuya/Yoyogi location"],
      zh: ["小班制温馨校园", "英日双语教学", "涩谷代代木便利地段"],
    },
    website: "https://yoyogi-is.com/",
  },
  // ---- China ----
  {
    id: 7, country: "china",
    name: {
      ja: "ダルウィッチ・カレッジ北京",
      en: "Dulwich College Beijing",
      zh: "北京德威英国国际学校",
    },
    city: { ja: "北京", en: "Beijing", zh: "北京" },
    curriculum: ["British", "IB"],
    accreditation: "BSO / IBO / Cambridge",
    grades: { ja: "2〜13年生", en: "Years 2–13", zh: "2至13年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 35000,
    features: {
      ja: ["英国名門校の伝統", "最先端の教育施設", "IB・Aレベル対応"],
      en: ["Prestigious British heritage", "State-of-the-art facilities", "IB & A-Level"],
      zh: ["英国名校传统", "顶尖教学设施", "IB和A-Level课程"],
    },
    website: "https://beijing.dulwich.org",
  },
  {
    id: 8, country: "china",
    name: {
      ja: "ウェスタン・アカデミー・オブ・北京 (WAB)",
      en: "Western Academy of Beijing (WAB)",
      zh: "北京京西学校（WAB）",
    },
    city: { ja: "北京", en: "Beijing", zh: "北京" },
    curriculum: ["IB"],
    accreditation: "IBO / WASC / CIS",
    grades: { ja: "K〜12年生", en: "K–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 33000,
    features: {
      ja: ["IB全課程対応", "広大なキャンパス", "強いコミュニティ文化"],
      en: ["Full IB continuum", "Large campus", "Strong community culture"],
      zh: ["IB全课程", "宽阔校园", "强大社区文化"],
    },
    website: "https://www.wab.edu",
  },
  {
    id: 9, country: "china",
    name: {
      ja: "北京インターナショナルスクール (ISB)",
      en: "International School of Beijing (ISB)",
      zh: "北京顺义国际学校（ISB）",
    },
    city: { ja: "北京（順義）", en: "Beijing (Shunyi)", zh: "北京（顺义）" },
    curriculum: ["American", "IB"],
    accreditation: "WASC / IBO / CIS",
    grades: { ja: "プレK〜12年生", en: "PreK–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 34000,
    features: {
      ja: ["中国最大級のアメリカンスクール", "優秀なスポーツ施設", "充実した課外活動"],
      en: ["One of China's largest American schools", "Excellent sports facilities", "Rich extracurriculars"],
      zh: ["中国最大美国学校之一", "出色的体育设施", "丰富的课外活动"],
    },
    website: "https://www.isb.bj.edu.cn",
  },
  {
    id: 10, country: "china",
    name: {
      ja: "上海アメリカンスクール (SAS)",
      en: "Shanghai American School (SAS)",
      zh: "上海美国学校（SAS）",
    },
    city: { ja: "上海（浦西・浦東）", en: "Shanghai (Puxi & Pudong)", zh: "上海（浦西·浦东）" },
    curriculum: ["American"],
    accreditation: "WASC / AP",
    grades: { ja: "プレK〜12年生", en: "PreK–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 35000,
    features: {
      ja: ["中国最大規模のアメリカンスクール", "浦西・浦東の2キャンパス", "豊富なAPコース"],
      en: ["Largest American school in China", "Two campuses (Puxi & Pudong)", "Extensive AP course offerings"],
      zh: ["中国规模最大的美国学校", "浦西浦东两个校区", "丰富的AP课程"],
    },
    website: "https://www.saschina.org",
  },
  {
    id: 11, country: "china",
    name: {
      ja: "コンコルディア・インターナショナルスクール上海",
      en: "Concordia International School Shanghai",
      zh: "上海协和国际学校",
    },
    city: { ja: "上海", en: "Shanghai", zh: "上海" },
    curriculum: ["American"],
    accreditation: "WASC / ACSI",
    grades: { ja: "プレK〜12年生", en: "PreK–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 28000,
    features: {
      ja: ["キリスト教精神に基づく教育", "温かい学習環境", "確かな学術基盤"],
      en: ["Christian-based education", "Nurturing environment", "Strong academic foundation"],
      zh: ["基督教教育理念", "温馨学习环境", "扎实的学术基础"],
    },
    website: "https://www.ciss.com.cn",
  },
  {
    id: 12, country: "china",
    name: {
      ja: "上海コミュニティ・インターナショナルスクール (SCIS)",
      en: "Shanghai Community International School (SCIS)",
      zh: "上海社区国际学校（SCIS）",
    },
    city: { ja: "上海", en: "Shanghai", zh: "上海" },
    curriculum: ["American", "IB"],
    accreditation: "WASC / IBO / CIS",
    grades: { ja: "プレK〜12年生", en: "PreK–Grade 12", zh: "幼儿园至12年级" },
    language: { ja: "英語", en: "English", zh: "英语" },
    annualTuition: 27000,
    features: {
      ja: ["複数キャンパス制", "多様なコミュニティ", "IB・AP両対応"],
      en: ["Multiple campuses", "Diverse community", "Both IB & AP tracks"],
      zh: ["多个校区", "多元化社区", "IB和AP双轨制"],
    },
    website: "https://www.scis-china.org",
  },
];

// =====================
//  State
// =====================
let currentLang    = "ja";
let activeFilters  = { country: "all", curriculum: "all" };
let currentSort    = "name";

// =====================
//  i18n helpers
// =====================
function t(key) {
  return i18n[currentLang][key] || key;
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.title = t("siteTitle");

  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });

  document.querySelectorAll("#sort-select option[data-i18n]").forEach(opt => {
    opt.textContent = t(opt.getAttribute("data-i18n"));
  });
}

// =====================
//  Filtering & Sorting
// =====================
function getVisibleSchools() {
  let list = schools.filter(s => {
    if (activeFilters.country !== "all" && s.country !== activeFilters.country) return false;
    if (activeFilters.curriculum !== "all" && !s.curriculum.includes(activeFilters.curriculum)) return false;
    return true;
  });

  list.sort((a, b) => {
    if (currentSort === "tuition-asc")  return a.annualTuition - b.annualTuition;
    if (currentSort === "tuition-desc") return b.annualTuition - a.annualTuition;
    return a.name[currentLang].localeCompare(b.name[currentLang], currentLang);
  });

  return list;
}

// =====================
//  Render
// =====================
function chipHtml(cur) {
  const classMap = { IB: "chip-ib", American: "chip-american", British: "chip-british" };
  const labelMap = {
    IB:       "IB",
    American: { ja: "米国式", en: "American", zh: "美国课程" },
    British:  { ja: "英国式", en: "British",  zh: "英国课程" },
  };
  const label = typeof labelMap[cur] === "object" ? labelMap[cur][currentLang] : labelMap[cur];
  return `<span class="chip ${classMap[cur] || ""}">${label}</span>`;
}

function cardHtml(s) {
  const isJapan    = s.country === "japan";
  const flag       = isJapan ? "🇯🇵" : "🇨🇳";
  const badgeCls   = isJapan ? "badge-japan" : "badge-china";
  const countryLbl = isJapan ? t("japan_label") : t("china_label");
  const chips      = s.curriculum.map(chipHtml).join("");
  const featureItems = s.features[currentLang].map(f => `<li>${f}</li>`).join("");

  return `
    <article class="school-card">
      <div class="card-header">
        <div class="card-country-badge ${badgeCls}">${flag} ${countryLbl}</div>
        <h2 class="card-name">${s.name[currentLang]}</h2>
        <p class="card-city">📍 ${s.city[currentLang]}</p>
      </div>
      <div class="card-body">
        <div class="info-row">
          <span class="info-label">${t("labelCurriculum")}</span>
          <div class="curriculum-chips">${chips}</div>
        </div>
        <div class="info-row">
          <span class="info-label">${t("labelAccred")}</span>
          <span class="accreditation-value">${s.accreditation}</span>
        </div>
        <div class="info-row">
          <span class="info-label">${t("labelGrades")}</span>
          <span class="info-value">${s.grades[currentLang]}</span>
        </div>
        <div class="info-row">
          <span class="info-label">${t("labelLanguage")}</span>
          <span class="info-value">${s.language[currentLang]}</span>
        </div>
        <div class="info-row">
          <span class="info-label">${t("labelTuition")}</span>
          <span class="info-value tuition-value">$${s.annualTuition.toLocaleString()} USD</span>
        </div>
        <div class="info-row">
          <span class="info-label">${t("labelFeatures")}</span>
          <ul class="features-list">${featureItems}</ul>
        </div>
      </div>
      <div class="card-footer">
        <a href="${s.website}" target="_blank" rel="noopener" class="btn-site">${t("visitWebsite")}</a>
      </div>
    </article>
  `;
}

function renderCards() {
  const list = getVisibleSchools();
  document.getElementById("school-count").textContent = list.length;

  const grid = document.getElementById("cards-grid");
  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results">${t("noResults")}</div>`;
    return;
  }
  grid.innerHTML = list.map(cardHtml).join("");
}

// =====================
//  Event Listeners
// =====================
function initLangSwitcher() {
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentLang = btn.getAttribute("data-lang");
      document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyTranslations();
      renderCards();
    });
  });
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-filter");
      activeFilters[type] = btn.getAttribute("data-value");
      btn.closest(".filter-btns").querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderCards();
    });
  });
}

function initSort() {
  document.getElementById("sort-select").addEventListener("change", e => {
    currentSort = e.target.value;
    renderCards();
  });
}

// =====================
//  Boot
// =====================
document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  renderCards();
  initLangSwitcher();
  initFilters();
  initSort();
});
