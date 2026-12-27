/* ============================================================================
   الجزء 6 من 6: التحليلات والشاشة الأخيرة والتوصيل
   ========================================================================== */
function anaBody(a) {
  var r = a.run();
  var h = r.html || "";
  if (r.f) h += formula(r.f);
  if (r.as) h += cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + r.as);
  if (r.cn) h += concl(r.cn);
  return h;
}
function anaExplain(a) {
  var e = a.ex;
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" +
      (e.where ? t(e.where[0], e.where[1])
        : t("من اللقطة المخزّنة داخل البرنامج: ملفات محطات NOAA وقيم الكتالوج، بنفس قواعد الاكتمال المكتوبة في صفحة المصادر. كل رقم في التحليل مذكور معه مؤشره وسنته ومحطته.",
            "From the snapshot stored inside the app: NOAA station files and catalogue values, under the completeness rules written on the sources screen. Every figure in the analysis carries its indicator, year and station.")) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function anaCard(a) {
  var lbl = t("نسخ رابط التحليل ", "Copy link to analysis ");
  return '<section class="ana" id="a' + a.n + '" data-n="' + a.n + '" data-sec="' + a.sec + '">' +
    '<div class="ana-h"><span class="ana-n" aria-hidden="true">' + a.n + "</span>" +
    '<div><h4 class="ana-t">' + esc(t(a.t[0], a.t[1])) + "</h4>" +
    '<div class="ana-s">' + esc(t(a.s[0], a.s[1])) + "</div></div>" +
    '<button type="button" class="ana-link" data-copy="' + a.n + '" title="' + esc(lbl + a.n) + '" aria-label="' + esc(lbl + a.n) + '">' +
    t("رابط", "Link") + "</button></div>" +
    '<div class="ana-b">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
}
function normQ(s) {
  return String(s || "").toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function viewAnalyses() {
  var h = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من اللقطة المخزّنة، وبيعرض المعادلة والافتراض والخلاصة. مفيش استنتاج عن الأسباب.",
      "Each analysis computes its figures from the stored snapshot and shows the formula, the assumption and the conclusion. None of them infers causes.") + "</p>" + ex("screen:analyses");
  h += '<div class="card"><div class="controls"><div class="ctl-row"><div class="fld" style="flex:1 1 320px">' +
    '<label for="anaQ">' + t("ابحث في التحليلات", "Search the analyses") + '</label>' +
    '<input id="anaQ" type="search" value="' + esc(state.anaQ) + '" placeholder="' +
    esc(t("مثال: القاهرة، مطر، كتالوج، 12", "e.g. Cairo, rain, catalogue, 12")) + '" style="width:100%"></div></div>' +
    '<div class="ctl-notes">' + ex("ctl:anasearch") + "</div></div>";
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="toc-s"><div class="toc-h">' + esc(t(s.ar, s.en)) + " · " + list.length + "</div><div class=\"toc-l\">" +
      list.map(function (a) { return '<a href="#a' + a.n + '" data-goto="' + a.n + '"><span class="toc-n">' + a.n + "</span>" + esc(t(a.t[0], a.t[1])) + "</a>"; }).join("") +
      "</div></div>";
  });
  h += "</div></div>";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    h += '<div class="sec-h"><h3>' + esc(t(s.ar, s.en)) + "</h3><span><bdi>" + list[0].n + "–" + list[list.length - 1].n + "</bdi></span></div>";
    list.forEach(function (a) {
      a._q = normQ([a.n, a.t[0], a.t[1], a.s[0], a.s[1]].join(" "));
      h += anaCard(a);
    });
  });
  return h;
}
function applyAnaFilter() {
  var q = normQ(state.anaQ);
  ANA.forEach(function (a) {
    var card = el("a" + a.n); if (!card) return;
    card.style.display = (!q || (a._q && a._q.indexOf(q) >= 0)) ? "" : "none";
  });
  document.querySelectorAll(".sec-h").forEach(function (sh) {
    var nx = sh.nextElementSibling, any = false;
    while (nx && nx.classList && nx.classList.contains("ana")) {
      if (nx.style.display !== "none") any = true;
      nx = nx.nextElementSibling;
    }
    sh.style.display = any ? "" : "none";
  });
}

/* ---------------- المصادر والمنهج ---------------- */
function viewSources() {
  var vals = 0;
  CODES.forEach(function (c) { SC.forEach(function (s) { vals += years(c, s).length; }); });
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("مين نشر البيانات، إزاي اتسحبت، وإيه اللي هي مش بتقوله.", "Who published the data, how it was downloaded, and what it does not say.") + "</p>" +
    ex("screen:sources");

  h += '<div class="card"><h3>' + t("المصدر", "The source") + "</h3>" +
    '<ul class="assump">' +
    '<li><span class="k">' + t("الناشر", "Publisher") + '</span><span class="val">' + esc(t(META.publisher_ar, META.publisher_en)) + "</span></li>" +
    '<li><span class="k">' + t("البرنامج", "Programme") + '</span><span class="val"><a href="' + esc(META.portal) + '" target="_blank" rel="noopener">' + esc(META.portal) + "</a></span></li>" +
    '<li><span class="k">' + t("صفحة الكتالوج", "Catalogue page") + '</span><span class="val"><a href="' + esc(META.catalog_url) + '" target="_blank" rel="noopener">' + esc(META.catalog_url) + "</a></span></li>" +
    '<li><span class="k">' + t("الترخيص كما تعلنه NOAA", "Licence as NOAA states it") + '</span><span class="val">' + esc(META.licence) + "</span></li>" +
    '<li><span class="k">' + t("صفحة الترخيص", "Licence page") + '</span><span class="val"><a href="' + esc(META.licence_url) + '" target="_blank" rel="noopener">' + esc(META.licence_url) + "</a></span></li>" +
    '<li><span class="k">' + t("تاريخ سحب اللقطة", "Snapshot downloaded") + '</span><span class="val">' + esc(META.retrieved_utc) + "</span></li>" +
    '<li><span class="k">' + t("حجم اللقطة", "Snapshot size") + '</span><span class="val">' + SC.length + " " + t("محطة · ", "stations · ") + CODES.length +
      " " + t("مؤشراً · ", "indicators · ") + vals + " " + t("قيمة · ", "values · ") + META.catalog.total + " " + t("صفاً في الكتالوج", "catalogue rows") + "</span></li>" +
    "</ul>" +
    note(t("بيانات NOAA أعمال حكومية أمريكية في الملكية العامة: النشر والاستخدام التجاري مسموحان بلا مقابل وبلا شرط نسبة، ومع ذلك البرنامج بينسب البيانات لـ NOAA في كل شاشة. الأسماء والعلامات التجارية للمنظمة تبقى لها، وماتستخدمش للترويج لمنتج.",
           "NOAA data are U.S. Government works in the public domain: publication and commercial use are allowed with no payment and no attribution requirement, yet this app credits NOAA on every screen. NOAA's names and trademarks remain theirs and may not be used to imply endorsement.")) + "</div>";

  /* datasets used */
  var ds = [
    { n: "GHCN-Daily", u: "https://noaa-ghcn-pds.s3.amazonaws.com/csv/by_station/{STATION_ID}.csv",
      d: t("قيم يومية لكل محطة في ملف مستقل، من عناصر TMAX وTMIN وPRCP. منه جاءت 13 محطة من 14.",
           "Daily values per station in one file each, from TMAX, TMIN and PRCP. Thirteen of the fourteen stations come from it.") },
    { n: "GSOD", u: "https://noaa-gsod-pds.s3.amazonaws.com/{YEAR}/62366099999.csv",
      d: t("ملخص يومي لسطح الأرض، سنة لكل ملف، ومنه جاءت محطة مطار القاهرة. القيم بالفهرنهايت والبوصة وحُوّلت في البناء.",
           "Global Surface Summary of the Day, one file per year, source of the Cairo airport station. Values are in Fahrenheit and inches and were converted at build time.") },
    { n: "GML CO₂", u: "https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv",
      d: t("متوسط شهري لثاني أكسيد الكربون في مونا لوا، ومنه المتوسط السنوي بشرط 12 شهراً كاملة.",
           "Monthly mean carbon dioxide at Mauna Loa, from which the annual mean is built, requiring all twelve months.") },
    { n: "NCEI Climate at a Glance", u: "https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/global/time-series/globe/land_ocean/12/12/1880-2025/data.csv",
      d: t("انحراف حرارة الأرض السنوي عن متوسط 1901–2000. سلسلة NOAA لكنها ليست من مسارات NODD المستخدمة هنا، ومذكورة بذلك.",
           "Annual global temperature departure from the 1901–2000 average. A NOAA series, but not from the NODD paths used here, and labelled as such.") }
  ];
  h += '<div class="card"><h3>' + t("المجموعات المستخدمة ومسارات التنزيل", "Collections used and download paths") + "</h3>" +
    tbl([t("المجموعة", "Collection"), t("المسار كما استُخدم", "Path as used"), t("الدور", "Role")],
      ds.map(function (d) { return [{ html: "<b>" + esc(d.n) + "</b>" }, { html: '<a href="' + esc(d.u) + '" target="_blank" rel="noopener"><code>' + esc(d.u) + "</code></a>" }, esc(d.d)]; })) +
    cap(t("كل مسار هنا هو اللي استُخدم فعلاً في السحب بتاريخ " + META.retrieved_utc.slice(0, 10) + ". الروابط قابلة للفتح للتحقق.",
          "Every path here is the one actually used in the download on " + META.retrieved_utc.slice(0, 10) + ". The links open for checking.")) + "</div>";

  /* method */
  h += '<div class="card"><h3>' + t("قواعد الحساب", "Calculation rules") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>قيمة يومية مستبعدة إذا كان عليها علم جودة</b> في الملف الأصلي. البرنامج مايصلحش القيمة، بيستبعدها.",
               "<b>A daily value is dropped when it carries a quality flag</b> in the original file. The app does not correct it, it drops it.") + "</li>" +
    "<li>" + t("<b>الشهر</b> يدخل الحساب لو فيه 20 يوماً صالحاً على الأقل للعنصر.",
               "<b>A month counts</b> when it holds at least 20 valid days for that element.") + "</li>" +
    "<li>" + t("<b>المتوسط السنوي</b> يحتاج 10 شهور داخلة على الأقل. المتوسط = (متوسط أعلى حرارة + متوسط أدنى حرارة) ÷ 2.",
               "<b>An annual mean</b> needs at least ten qualifying months. Mean = (mean daily maximum + mean daily minimum) ÷ 2.") + "</li>" +
    "<li>" + t("<b>عدّادات الأيام</b> (35°، 40°، ليالي 20° و25°، صقيع، مطر) تحتاج 300 يوم صالح على الأقل في السنة.",
               "<b>Day counts</b> (35 °C, 40 °C, nights at 20 and 25 °C, frost, rain) need at least 300 valid days in the year.") + "</li>" +
    "<li>" + t("<b>لا ملء للفراغات</b> ولا استيفاء بقيمة قريبة. السنة الغائبة تبقى غائبة وتظهر كـ«—».",
               "<b>No gap filling</b> and no nearest-value substitution. A missing year stays missing and shows as a dash.") + "</li>" +
    "<li>" + t("<b>GSOD</b> بالفهرنهايت والبوصة: التحويل (ف − 32) × 5 ÷ 9 للدرجات، والبوصة × 25.4 للمليمتر. التحويل رياضي بحت.",
               "<b>GSOD</b> is in Fahrenheit and inches: (°F − 32) × 5 ÷ 9 for degrees and inches × 25.4 for millimetres. The conversion is pure arithmetic.") + "</li>" +
    "<li>" + t("<b>المتوسط السنوي في GSOD</b> محسوب من MAX وMIN بنفس طريقة GHCN-Daily، مش من عمود TEMP، ليكون التعريف واحداً في كل المحطات.",
               "<b>The annual mean in GSOD</b> is built from MAX and MIN the same way as GHCN-Daily, not from the TEMP column, so the definition is identical across stations.") + "</li>" +
    "<li>" + t("<b>الاتجاه</b> خط انحدار بمربعات صغرى على كل السنوات المتاحة، ويُعرض لكل عقد، ومعه عدد السنوات وR².",
               "<b>A trend</b> is a least-squares line over all available years, shown per decade, with its year count and R².") + "</li>" +
    "</ul>" + "</div>";

  /* stations */
  var rows = STA.map(function (s) {
    var cv = coverage("TMEAN", s.id);
    return [esc(s.cen) + " · " + esc(s.cnen), nd(s.id), s.ds === "gsod" ? "GSOD" : "GHCN-D",
      s.lat.toFixed(2) + ", " + s.lon.toFixed(2), fmt(s.elev, 0),
      cv.y0 ? nd(String(cv.y0)) : "—", cv.y1 ? nd(String(cv.y1)) : "—", String(cv.n)];
  });
  h += '<div class="card"><h3>' + t("المحطات", "Stations") + "</h3>" +
    tbl([t("المدينة", "City"), t("الكود", "Code"), t("المجموعة", "Set"), t("الإحداثيات", "Coordinates"), t("الارتفاع (م)", "Elevation (m)"),
         t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("سنوات المتوسط", "Mean years")], rows) +
    cap(t("الكود هو معرّف المحطة عند NOAA، وهو اللي تنزل به الملف مباشرة. الإحداثيات من ملف بيانات المحطات الرسمي (GSOD للقاهرة).",
          "The code is NOAA's station identifier and the file is downloaded by it directly. Coordinates come from the official station metadata (GSOD for Cairo).")) +
    ex("table:stations") + "</div>";

  var exd = (META.excluded || [])[0];
  if (exd) {
    h += '<div class="card"><h3>' + t("محطة فُحصت ولم تُستخدم", "A station examined and not used") + "</h3>" +
      "<p>" + t("الخرطوم (" + exd.id + ") عندها " + exd.years + " سنة في الملف بين " + exd.y0 + " و" + exd.y1 + "، لكن متوسط أيام القياس " +
        fmt(exd.avg, 0) + " يوماً في السنة، وسنوات مكتملة " + exd.complete + " فقط. معايير الاكتمال كانت هتستبعد أغلب سنينها، فمادخلتش اللقطة، والسودان مش ممثل فيها.",
        "Khartoum (" + exd.id + ") has " + exd.years + " years in the file between " + exd.y0 + " and " + exd.y1 + ", but averages " + fmt(exd.avg, 0) +
        " measured days a year with only " + exd.complete + " complete years. The completeness rules would have excluded most of its years, so it is not in the snapshot, and Sudan is not represented.") + "</p></div>";
  }

  /* limits */
  h += '<div class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>محطة مش مدينة:</b> كل رقم يخص موقع محطة واحدة بإحداثياتها، وغالباً مطار. وسط المدينة ممكن يختلف بدرجة أو أكثر.",
               "<b>A station is not a city:</b> every number belongs to one station with its coordinates, often an airport. The city centre may differ by a degree or more.") + "</li>" +
    "<li>" + t("<b>مفيش متوسط وطني:</b> البرنامج مايحسبش متوسطاً لمصر ولا لأي دولة، لأن محطة واحدة أو أربع لا تمثل بلداً.",
               "<b>No national averages:</b> the app computes no average for Egypt or any country, because one station or four do not represent a country.") + "</li>" +
    "<li>" + t("<b>سجلات غير متساوية:</b> محطة عندها 65 سنة وأخرى 14. أي مقارنة بتحمل عدد السنوات معاها.",
               "<b>Unequal records:</b> one station has 65 years and another 14. Every comparison carries its year count.") + "</li>" +
    "<li>" + t("<b>المطر بعدّاد الأيام:</b> كثير من محطات المنطقة لا تسجل الأيام الجافة، فالمجموع السنوي للمطر غير منشور هنا، وعدد أيام المطر هو المنشور.",
               "<b>Rain as day counts:</b> many stations in the region do not record dry days, so annual rainfall totals are not published here; rain-day counts are.") + "</li>" +
    "<li>" + t("<b>الكتالوج مش البيانات:</b> صفحة NODD بتقول إيه الموجود وأين، ومابتحتويش الأرقام نفسها.",
               "<b>The catalogue is not the data:</b> the NODD page says what exists and where, and does not contain the numbers.") + "</li>" +
    "<li>" + t("<b>مفيش سبب:</b> البرنامج بيوصف وبيحسب، ومابيقولش إن حاجة سببت حاجة. ارتباط رقمين مش دليل سببية.",
               "<b>No causes:</b> the app describes and computes; it does not say one thing caused another. Correlation is not evidence of cause.") + "</li>" +
    "<li>" + t("<b>مش تنبؤ:</b> كل إسقاط في صفحة المحاكاة حساب على معدل تختاره أنت، ومش منشور من NOAA.",
               "<b>Not a forecast:</b> every projection on the simulation screen is arithmetic on a rate you choose, not something NOAA published.") + "</li>" +
    "</ul></div>";

  /* verification */
  var V = window.__VERIFY__ || null;
  h += '<div class="card"><h3>' + t("التحقق", "Verification") + "</h3>" +
    "<p>" + t("البرنامج اتحقق منه بثلاث طرق مستقلة: سكربت منفصل أعاد حساب الأرقام من الملفات الخام بدون أي كود مشترك مع التطبيق، واختبار ذاتي بيفتح كل شاشة وكل زر بكلتا اللغتين ويسجل أي خطأ، ومراجعة بصرية لصور حقيقية من المتصفح.",
      "The app was checked three ways: a separate script recomputed figures from the raw files with no code shared with the app, a self-test opened every screen and control in both languages and recorded any error, and a visual review of real browser screenshots.") + "</p>" +
    (V ? '<ul class="assump">' +
      '<li><span class="k">' + t("أرقام أُعيد حسابها", "Figures recomputed") + '</span><span class="val">' + V.checked + "</span></li>" +
      '<li><span class="k">' + t("طابقت", "Matched") + '</span><span class="val">' + V.matched + " / " + V.checked + "</span></li>" +
      '<li><span class="k">' + t("أقصى فرق", "Largest difference") + '</span><span class="val">' + esc(V.maxdiff) + "</span></li>" +
      '<li><span class="k">' + t("أخطاء JavaScript في الاختبار الذاتي", "JavaScript errors in the self-test") + '</span><span class="val">' + esc(String(V.jsErrors)) + "</span></li>" +
      "</ul>" : "") +
    cap(t("تفاصيل التحقق في ملف LOG.md وREADME.md داخل مجلد المشروع، وسكربت التحقق نفسه في مجلد build.",
          "The details are in LOG.md and README.md inside the project folder, and the verification script itself is in the build folder.")) + "</div>";
  return h;
}

/* ---------------- التوجيه والرسم ---------------- */
function view() {
  switch (state.screen) {
    case "catalog": return viewCatalog();
    case "series": return viewSeries();
    case "compare": return viewCompare();
    case "simulate": return viewSimulate();
    case "analyses": return viewAnalyses();
    case "sources": return viewSources();
    default: return viewOverview();
  }
}
var ERRORS = [];
window.addEventListener("error", function (e) { ERRORS.push(String(e.message || e.error || "error")); });

function render() {
  renderHead();
  renderTabs();
  var v = el("view");
  v.innerHTML = view();
  renderFoot();
  if (state.screen === "analyses") {
    applyAnaFilter();
    var q = el("anaQ");
    if (q) q.addEventListener("input", function () { state.anaQ = q.value; applyAnaFilter(); });
    if (state.jump) {
      var card = el("a" + state.jump);
      if (card) setTimeout(function () { card.scrollIntoView({ block: "start" }); }, 30);
      state.jump = null;
    }
    state.cur = state.jump || 1;
  }
  renderPos();
  setHash();
}

/* ---------------- أحداث ---------------- */
document.addEventListener("click", function (ev) {
  var b = ev.target.closest ? ev.target.closest("[data-tab],[data-lang],[data-sta],[data-csv],[data-goto],[data-copy],#catClear,#posPrev,#posNext,#posLink") : null;
  if (!b) return;
  if (b.hasAttribute("data-tab")) { state.screen = b.getAttribute("data-tab"); render(); window.scrollTo(0, 0); return; }
  if (b.hasAttribute("data-lang")) { setLang(b.getAttribute("data-lang")); return; }
  if (b.hasAttribute("data-sta")) {
    var s = b.getAttribute("data-sta");
    if (s === "62366099999") { state.sel[s] = true; }
    else state.sel[s] = !state.sel[s];
    var any = SC.some(function (k) { return k !== "62366099999" && state.sel[k]; });
    if (!any) state.sel["62366099999"] = true;
    render(); return;
  }
  if (b.hasAttribute("data-csv")) {
    var w = b.getAttribute("data-csv");
    csvDownload("noaa-" + w + "-" + new Date().toISOString().slice(0, 10) + ".csv", csvRows(w));
    return;
  }
  if (b.hasAttribute("data-goto")) {
    var n = b.getAttribute("data-goto");
    var card2 = el("a" + n);
    if (card2) card2.scrollIntoView({ block: "start" });
    return;
  }
  if (b.hasAttribute("data-copy")) {
    var nn = b.getAttribute("data-copy");
    var url = location.href.split("#")[0] + "#a" + nn;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(url); });
    else toast(url);
    return;
  }
  if (b.id === "catClear") { state.cat = { sec: "", prov: "", q: "" }; render(); return; }
  if (b.id === "posPrev") { gotoAna((state.cur || 1) - 1); return; }
  if (b.id === "posNext") { gotoAna((state.cur || 1) + 1); return; }
  if (b.id === "posLink") {
    var u = location.href.split("#")[0] + "#a" + (state.cur || 1);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(function () { toast(t("تم نسخ الرابط", "Link copied")); }, function () { toast(u); });
    else toast(u);
    return;
  }
});
function gotoAna(n) {
  if (n < 1 || n > ANA.length) return;
  state.jump = n; state.cur = n;
  var card = el("a" + n);
  if (card) { card.scrollIntoView({ block: "start" }); renderPos(); }
}
document.addEventListener("change", function (ev) {
  var x = ev.target;
  if (x.id === "indSel") { state.ind = x.value; state.from = undefined; render(); return; }
  if (x.id === "indSelC") { state.ind = x.value; render(); return; }
  if (x.id === "fromSel") { state.from = Number(x.value); render(); return; }
  if (x.id === "simMode") { state.sim.mode = x.value; render(); return; }
  if (x.id === "simSta") { state.sim.sid = x.value; render(); return; }
  if (x.id === "simInd") { if (state.sim.mode === "days") state.sim.daysInd = x.value; else state.sim.ind = x.value; render(); return; }
  if (x.id === "simHz") { state.sim.horizon = Number(x.value); render(); return; }
  if (x.id === "simRate") { var v = Number(x.value); if (isFinite(v)) { state.sim.rate = v; render(); } return; }
  if (x.id === "simDaysRate") { var v2 = Number(x.value); if (isFinite(v2)) { state.sim.daysRate = v2; render(); } return; }
  if (x.id === "simCo2Rate") { var v3 = Number(x.value); if (isFinite(v3)) { state.sim.co2Rate = v3; render(); } return; }
  if (x.id === "simGtRate") { var v4 = Number(x.value); if (isFinite(v4)) { state.sim.gtRate = v4; render(); } return; }
  if (x.id === "simTarget") { var t1 = Number(x.value); if (isFinite(t1)) { state.sim.target = t1; render(); } return; }
  if (x.id === "simDaysTarget") { var t2 = Number(x.value); if (isFinite(t2)) { state.sim.daysTarget = t2; render(); } return; }
  if (x.id === "simCo2Target") { var t3 = Number(x.value); if (isFinite(t3)) { state.sim.co2Target = t3; render(); } return; }
  if (x.id === "simGtTarget") { var t4 = Number(x.value); if (isFinite(t4)) { state.sim.gtTarget = t4; render(); } return; }
  if (x.id === "catSec") { state.cat.sec = x.value; render(); return; }
  if (x.id === "catProv") { state.cat.prov = x.value; render(); return; }
  if (x.hasAttribute("data-deflang")) { setDefLang(x.value); return; }
});
document.addEventListener("input", function (ev) {
  var x = ev.target;
  if (x.id === "catQ") {
    state.cat.q = x.value;
    render();
    var q = el("catQ");
    if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); }
    return;
  }
});
window.addEventListener("hashchange", function () { readHash(); render(); });

function csvRows(kind) {
  var rows = [];
  if (kind === "series") {
    var code = state.ind, sel = selStations();
    rows.push(["station_code", "station", "indicator", "unit", "year", "value"]);
    sel.forEach(function (s) {
      years(code, s).forEach(function (y) { rows.push([s, ST[s].cen, code, IND[code].en, y, val(code, s, y)]); });
    });
  } else {
    rows.push(["station_code", "station", "country", "indicator", "year", "value"]);
    rankAt(state.ind, 9999).forEach(function (r) {
      rows.push([r.sid, ST[r.sid].cen, ST[r.sid].cnen, state.ind, r.y, r.v]);
    });
  }
  return rows;
}

/* ---------------- الإقلاع ---------------- */
function boot() {
  var m = /[?&]lang=(ar|en)/.exec(location.search);
  if (m) { LANG = m[1]; lsSet("noaa.lang", LANG); }
  var sm = /[?&]sim=(station|days|co2|gt)/.exec(location.search);
  if (sm) state.sim.mode = sm[1];
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
  if (dl) dl.addEventListener("change", function () { setDefLang(dl.value); });
  readHash();
  render();
  if (/[?&]selftest=1/.test(location.search)) selfTest();
}
function selfTest() {
  var rep = { errors: [], steps: 0, langs: {} };
  try { selfTestBody(rep); } catch (e) { rep.fatal = String(e && e.stack || e); }
  rep.errors = ERRORS.slice();
  rep.counts = { analyses: ANA.length, sections: SECS.length, stations: SC.length, indicators: CODES.length, catalog: META.catalog.total };
  var pre = document.createElement("pre");
  pre.id = "selftest";
  pre.textContent = "SELFTEST " + JSON.stringify(rep);
  document.body.appendChild(pre);
  window.__SELFTEST__ = rep;
}
function selfTestBody(rep) {
  var tabIds = TABS.map(function (x) { return x.id; });
  ["ar", "en"].forEach(function (lg) {
    LANG = lg; render();
    var r = { screens: {}, analyses: 0, details: 0, charts: 0, tables: 0 };
    tabIds.forEach(function (id) {
      state.screen = id; render();
      var v = el("view");
      var txt = v.textContent || "";
      r.screens[id] = { chars: txt.length, charts: v.querySelectorAll("svg.chart").length, tables: v.querySelectorAll("table").length, expl: v.querySelectorAll("details.explain").length };
      r.charts += v.querySelectorAll("svg.chart").length;
      r.tables += v.querySelectorAll("table").length;
      rep.steps++;
    });
    state.screen = "analyses"; render();
    ANA.forEach(function (a) {
      var card = el("a" + a.n);
      if (card && (card.textContent || "").length > 120) r.analyses++;
      r.details += card ? card.querySelectorAll("details.explain").length : 0;
    });
    document.querySelectorAll("details.explain").forEach(function (x) { x.open = true; rep.steps++; });
    var q = el("anaQ");
    if (q) { q.value = lg === "ar" ? "القاهرة" : "Cairo"; q.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    state.screen = "series"; state.ind = "HOT35"; render();
    var s1 = el("indSel"); if (s1) { s1.value = "HOT35"; s1.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var fs = el("fromSel"); if (fs) { fs.value = fs.options[Math.min(3, fs.options.length - 1)].value; fs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var chip = document.querySelector('[data-sta="SA000041024"]'); if (chip) { chip.click(); rep.steps++; }
    state.screen = "compare"; render();
    var s2 = el("indSelC"); if (s2) { s2.value = "TROP25"; s2.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    state.screen = "catalog"; render();
    var cs = el("catSec"); if (cs) { cs.value = cs.options[1] ? cs.options[1].value : ""; cs.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var cp = el("catProv"); if (cp) { cp.value = cp.options[1] ? cp.options[1].value : ""; cp.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
    var cq = el("catQ"); if (cq) { cq.value = "ocean"; cq.dispatchEvent(new Event("input", { bubbles: true })); rep.steps++; }
    var cl = el("catClear"); if (cl) { cl.click(); rep.steps++; }
    state.screen = "simulate"; render();
    SIM_MODES.forEach(function (m) {
      state.sim.mode = m.id; render(); rep.steps++;
      ["simSta", "simInd", "simHz"].forEach(function (id) {
        var x = el(id);
        if (x) { x.value = x.options[x.options.length - 1].value; x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
      });
      ["simRate", "simDaysRate", "simCo2Rate", "simGtRate", "simTarget", "simDaysTarget", "simCo2Target", "simGtTarget"].forEach(function (id) {
        var x = el(id);
        if (x) { x.value = String(Number(x.value) + 0.5); x.dispatchEvent(new Event("change", { bubbles: true })); rep.steps++; }
      });
      r.sims = (r.sims || 0) + (el("view").textContent.indexOf("projected(") >= 0 ? 1 : 0);
    });
    state.screen = "analyses"; state.jump = 5; render();
    var pn = el("posNext"); if (pn) { pn.click(); rep.steps++; }
    var pp = el("posPrev"); if (pp) { pp.click(); rep.steps++; }
    rep.langs[lg] = r;
  });
}
boot();
})();
