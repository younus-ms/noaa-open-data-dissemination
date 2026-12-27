/* ============================================================================
   الجزء 4 من 6: الشاشات — نظرة عامة، الكتالوج، السلاسل، المقارنة، المحاكاة
   ========================================================================== */

/* ---------------- نظرة عامة ---------------- */
function kpiCard(code, sid) {
  var L = latest(code, sid);
  var i = IND[code];
  if (!L) return '<div class="card kpi"><div class="n">' + esc(iname(code)) + '</div><div class="v">—</div></div>';
  return '<div class="card kpi">' +
    '<div class="n">' + esc(iname(code)) + " · " + esc(sname(sid)) + "</div>" +
    '<div class="v">' + fmt(L.v, i.dec) + '<span class="u">' + esc(iunit(code)) + "</span></div>" +
    prov(code, sid, L.y) +
    indEx(code) + "</div>";
}
function globalCard(title, value, unit, year, extra) {
  return '<div class="card kpi"><div class="n">' + esc(title) + "</div>" +
    '<div class="v">' + value + '<span class="u">' + esc(unit) + "</span></div>" +
    '<div class="prov">' + nd(String(year)) + " · " + esc(extra) + "</div></div>";
}
function overviewFacts() {
  var items = [];
  var c = "62366099999";
  var g = chg("TMEAN", c, 1940, 9999);
  if (g.ok) items.push(t(
    "متوسط حرارة القاهرة في " + g.y1 + " كان " + fmt(g.b, 1) + "°، مقابل " + fmt(g.a, 1) + "° في " + g.y0 +
      "؛ الفرق " + sgn(g.d, 1) + " درجة على مدى " + g.n + " سنة.",
    "Cairo's annual mean was " + fmt(g.b, 1) + "°C in " + g.y1 + " against " + fmt(g.a, 1) + "°C in " + g.y0 +
      ", a change of " + sgn(g.d, 1) + " °C over " + g.n + " years."));
  var h = chg("HOT35", c, 1940, 9999);
  if (h.ok) items.push(t(
    "أيام الحرارة 35° وأكثر في القاهرة: " + fmt(h.a, 0) + " يوماً في " + h.y0 + "، و" + fmt(h.b, 0) + " يوماً في " + h.y1 + ".",
    "Cairo's days at or above 35 °C: " + fmt(h.a, 0) + " in " + h.y0 + " and " + fmt(h.b, 0) + " in " + h.y1 + "."));
  var n = chg("TROP25", c, 1940, 9999);
  if (n.ok) items.push(t(
    "الليالي التي لا تقل عن 25° في القاهرة: " + fmt(n.a, 0) + " ليلة في " + n.y0 + "، و" + fmt(n.b, 0) + " ليلة في " + n.y1 + ".",
    "Cairo's nights at or above 25 °C: " + fmt(n.a, 0) + " in " + n.y0 + " and " + fmt(n.b, 0) + " in " + n.y1 + "."));
  var cy = co2Years(), gy = gtYears();
  if (cy.length) items.push(t(
    "ثاني أكسيد الكربون في هواء مونا لوا: " + fmt(co2val(cy[0]), 1) + " جزء في المليون في " + cy[0] + "، و" +
      fmt(co2val(cy[cy.length - 1]), 1) + " في " + cy[cy.length - 1] + ".",
    "Carbon dioxide at Mauna Loa: " + fmt(co2val(cy[0]), 1) + " ppm in " + cy[0] + " and " +
      fmt(co2val(cy[cy.length - 1]), 1) + " in " + cy[cy.length - 1] + "."));
  if (gy.length) {
    var warm = gy[0], wv = gtval(gy[0]);
    gy.forEach(function (y) { if (gtval(y) > wv) { warm = y; wv = gtval(y); } });
    items.push(t(
      "حرارة الأرض في " + gy[gy.length - 1] + " كانت " + sgn(gtval(gy[gy.length - 1]), 2) + "° فوق متوسط 1901–2000، وأدفأ سنة في السلسلة " +
        warm + " بـ" + sgn(wv, 2) + "°.",
      "Global temperature in " + gy[gy.length - 1] + " was " + sgn(gtval(gy[gy.length - 1]), 2) +
        " °C above the 1901–2000 average, and the warmest year in the series is " + warm + " at " + sgn(wv, 2) + " °C."));
  }
  var cat = META.catalog;
  items.push(t(
    "كتالوج NODD في هذه اللقطة فيه " + cat.total + " صفاً لمجموعات بيانات، منها " + cat.sections[0].n + " في قسم " +
      cat.sections[0].id + "، وأكثر سحابة ذكراً " + cat.providers[0].p + " في " + cat.providers[0].n + " صفاً.",
    "The NODD catalogue in this snapshot has " + cat.total + " dataset rows, " + cat.sections[0].n +
      " of them under " + cat.sections[0].id + ", and the most-named cloud is " + cat.providers[0].p + " in " + cat.providers[0].n + " rows."));
  return items;
}
function viewOverview() {
  var c = "62366099999";
  var h = "<h2>" + t("بيانات NOAA المفتوحة في أرقام", "NOAA's open data in numbers") + "</h2>" +
    '<p class="lede">' + t(
      "البرنامج ده بيشتغل على مصدر واحد: كتالوج NOAA لنشر البيانات المفتوحة (NODD). الصفحة دي بتعرض الكتالوج، وأرقاماً حقيقية من بيانات NOAA نفسها عن القاهرة ومحيطها، وثاني أكسيد الكربون وحرارة الأرض. كل رقم مكتوب تحته مؤشره وسنته ومحطته.",
      "This project works on one source: NOAA's Open Data Dissemination catalogue. This screen shows the catalogue, and real numbers from NOAA's own data for Cairo and its region, for carbon dioxide and for global temperature. Under every figure is its indicator, year and station.") + "</p>" +
    ex("screen:overview");

  h += '<div class="grid g4">' +
    kpiCard("TMEAN", c) + kpiCard("HOT35", c) + kpiCard("TROP25", c) + kpiCard("DTR", c) +
    "</div>";

  var cy = co2Years(), gy = gtYears();
  h += '<div class="grid g2">' +
    globalCard(t("ثاني أكسيد الكربون — مونا لوا", "Carbon dioxide — Mauna Loa"), fmt(co2val(cy[cy.length - 1]), 1),
      "ppm", cy[cy.length - 1], t("NOAA — معمل المراقبة الجوية", "NOAA — Global Monitoring Laboratory")) +
    globalCard(t("حرارة الأرض فوق متوسط 1901–2000", "Global temperature above the 1901–2000 average"),
      sgn(gtval(gy[gy.length - 1]), 2), "°C", gy[gy.length - 1], t("NOAA — NCEI", "NOAA — NCEI")) +
    "</div>";

  h += '<div class="card"><h3>' + t("جمل محسوبة من الأرقام فوق", "Sentences computed from the numbers above") + "</h3>" +
    '<ul class="plain">' + overviewFacts().map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>" +
    cap(t("كل جملة محسوبة من اللقطة المخزّنة؛ مفيش استنتاج عن الأسباب، وكل رقم فيها مذكور معه سنته.",
          "Each sentence is computed from the stored snapshot; none infers a cause, and every number carries its year.")) + "</div>";

  /* Cairo temperature chart */
  var ys = years("TMEAN", c), y0 = ys[0], y1 = ys[ys.length - 1], pts = [];
  for (var y = y0; y <= y1; y++) pts.push([y, val("TMEAN", c, y)]);
  h += '<div class="card"><h3>' + t("متوسط حرارة السنة في القاهرة", "Cairo's annual mean temperature") + "</h3>" +
    svgLine([{ label: t("القاهرة", "Cairo"), color: COLORS[0], pts: pts }], { y0: y0, y1: y1, dec: 1, aria: t("متوسط حرارة القاهرة", "Cairo mean temperature") }) +
    cap(t("محطة مطار القاهرة (GSOD)، " + y0 + "–" + y1 + ". النقط هي السنوات المكتملة فقط؛ الفراغات سنين ناقصة في الملف.",
          "Cairo airport station (GSOD), " + y0 + "–" + y1 + ". Dots are complete years only; gaps are incomplete years in the file.")) +
    ex("chart:overview-cairo") + "</div>";

  /* coverage table for Cairo */
  var rows = CODES.map(function (code) {
    var cv = coverage(code, c);
    return [esc(iname(code)), nd(code), String(cv.y0 || "—"), String(cv.y1 || "—"), String(cv.n),
      cv.missing.length ? '<span class="miss">' + cv.missing.length + "</span>" : "0"];
  });
  h += '<div class="card"><h3>' + t("تغطية كل مؤشر في القاهرة", "Coverage of every indicator for Cairo") + "</h3>" +
    tbl([t("المؤشر", "Indicator"), t("الكود", "Code"), t("أول سنة", "First year"), t("آخر سنة", "Last year"),
         t("سنوات بقيمة", "Years with a value"), t("سنوات ناقصة", "Missing years")], rows) +
    cap(t("«سنوات ناقصة» = عدد السنوات بين أول سنة وآخر سنة مافيهاش قيمة مكتملة. البرنامج بيسيبها فراغ ومابيقدرهاش.",
          "“Missing years” is the count of years between the first and last that carry no complete value. The app leaves them empty and does not estimate them.")) +
    ex("table:coverage") + "</div>";

  /* catalogue summary */
  var cat = META.catalog;
  var provColors = { AWS: "#a9551a", Google: "#0b4f8a", Azure: "#0d6b62", other: "#8695a0" };
  var bar = '<div class="provbar">' + cat.providers.map(function (p) {
    return '<span style="width:' + (p.n / cat.total * 100).toFixed(1) + '%;background:' + (provColors[p.p] || "#8695a0") + '"></span>';
  }).join("") + "</div>" +
  '<div class="legend-k">' + cat.providers.map(function (p) {
    return "<span><i style=\"background:" + (provColors[p.p] || "#8695a0") + "\"></i>" + esc(p.p) + " · " + p.n + "</span>";
  }).join("") + "</div>";
  h += '<div class="card"><h3>' + t("كتالوج NODD كما هو منشور", "The NODD catalogue as published") + "</h3>" +
    "<p>" + t("الصفحة الرسمية فيها " + cat.total + " صفاً مسحوباً في " + META.retrieved_utc.slice(0, 10) +
      "، موزعة على " + cat.sections.length + " أقسام حسب الجهة المنتجة. كل صف بيربط لمصدره الرسمي ولسحابة استضافته.",
      "The official page yields " + cat.total + " rows downloaded on " + META.retrieved_utc.slice(0, 10) +
      ", across " + cat.sections.length + " sections by producing line office. Each row links to its official source and to its hosting cloud.") + "</p>" +
    bar + ex("chart:provbar") +
    '<p style="margin-top:12px"><button type="button" class="btn-sm" data-tab="catalog">' +
    t("افتح الكتالوج كاملاً", "Open the full catalogue") + "</button></p></div>";
  return h;
}

/* ---------------- الكتالوج ---------------- */
function catFiltered() {
  var q = state.cat.q.toLowerCase().trim();
  return META.catalog.rows.filter(function (r) {
    if (state.cat.sec && r.sec !== state.cat.sec) return false;
    if (state.cat.prov) {
      if (state.cat.prov === "none") { if (r.prov.length) return false; }
      else if (r.prov.indexOf(state.cat.prov) < 0) return false;
    }
    if (q && r.name.toLowerCase().indexOf(q) < 0) return false;
    return true;
  });
}
function viewCatalog() {
  var cat = META.catalog;
  var secNames = {};
  cat.sections.forEach(function (s) { secNames[s.id] = s.n; });
  var h = "<h2>" + t("كتالوج NODD", "The NODD catalogue") + "</h2>" +
    '<p class="lede">' + t("كل صف هنا مجموعة بيانات عند NOAA، بالجهة اللي أنتجتها والسحابة اللي بتستضيفها والرابط الرسمي. دي قائمة اللي موجود، مش البيانات نفسها.",
      "Each row here is a NOAA dataset, with the line office that produced it, the cloud that hosts it, and the official link. This is the list of what exists, not the data itself.") + "</p>" + ex("screen:catalog");

  h += '<div class="card"><div class="cat-filters">' +
    '<div class="fld"><label for="catSec">' + t("الجهة المنتجة", "Line office") + "</label><select id=\"catSec\">" +
    '<option value="">' + t("كل الأقسام", "All sections") + "</option>" +
    cat.sections.map(function (s) {
      return '<option value="' + s.id + '"' + (state.cat.sec === s.id ? " selected" : "") + ">" + esc(s.id) + " · " + s.n + "</option>";
    }).join("") + "</select></div>" +
    '<div class="fld"><label for="catProv">' + t("السحابة", "Cloud") + "</label><select id=\"catProv\">" +
    '<option value="">' + t("كل السحابات", "All clouds") + "</option>" +
    cat.providers.map(function (p) {
      return '<option value="' + p.p + '"' + (state.cat.prov === p.p ? " selected" : "") + ">" + esc(p.p) + " · " + p.n + "</option>";
    }).join("") +
    '<option value="none"' + (state.cat.prov === "none" ? " selected" : "") + ">" + t("بدون سحابة معروفة", "No recognised cloud") + "</option>" +
    "</select></div>" +
    '<div class="fld" style="flex:1 1 260px"><label for="catQ">' + t("ابحث في الأسماء", "Search names") + "</label>" +
    '<input id="catQ" type="search" value="' + esc(state.cat.q) + '" placeholder="' + esc(t("مثال: GHCN، ocean، radar", "e.g. GHCN, ocean, radar")) + '" style="width:100%"></div>' +
    '<div class="fld"><label>&nbsp;</label><button type="button" class="btn-sm" id="catClear">' + t("مسح", "Clear") + "</button></div>" +
    "</div>" + ex("ctl:catfilter") + ex("ctl:catsearch");

  var rows = catFiltered();
  h += '<div class="cat-count">' + t("معروض " + rows.length + " من " + cat.total + " صفاً.", "Showing " + rows.length + " of " + cat.total + " rows.") + "</div>";
  var body = rows.map(function (r) {
    var provs = r.prov.length ? r.prov.map(function (p) { return '<span class="pv-b">' + esc(p) + "</span>"; }).join("") : '<span class="pv-b">—</span>';
    var nm = r.src ? '<a href="' + esc(r.src) + '" target="_blank" rel="noopener">' + esc(r.name) + "</a>" : esc(r.name);
    return [{ html: nm, cls: "nm" }, esc(r.sec), { html: provs }, { html: r.src ? '<a href="' + esc(r.src) + '" target="_blank" rel="noopener">' + t("المصدر", "Source") + "</a>" : "—" }];
  });
  h += tbl([t("مجموعة البيانات", "Dataset"), t("الجهة", "Line office"), t("السحابة", "Cloud"), t("الرابط", "Link")], body, "cat-tbl") +
    cap(t("الروابط منقولة كما هي من صفحة NOAA. الصف اللي بيذكر أكثر من سحابة بيتحسب في كل واحدة منها.",
          "Links are copied as they appear on NOAA's page. A row naming more than one cloud is counted under each.")) + ex("table:catalog") + "</div>";

  var bySec = cat.sections.map(function (s) { return { label: s.id, v: s.n, year: s.n, color: COLORS[0] }; });
  h += '<div class="card"><h3>' + t("الصفوف حسب الجهة المنتجة", "Rows by line office") + "</h3>" +
    svgBars(bySec, { dec: 0, ml: 130, aria: t("الصفوف حسب الجهة", "Rows by line office") }) +
    cap(t("العدد من الصفحة نفسها، والترتيب أبجدي كما في الصفحة.", "Counts from the page itself, in the page's alphabetical order.")) + "</div>";

  var byProv = cat.providers.map(function (p) { return { label: p.p, v: p.n, year: p.n, color: COLORS[1] }; });
  h += '<div class="card"><h3>' + t("الصفوف حسب السحابة المستضيفة", "Rows by hosting cloud") + "</h3>" +
    svgBars(byProv, { dec: 0, ml: 130, aria: t("الصفوف حسب السحابة", "Rows by cloud") }) +
    cap(t("التصنيف من رابط السحابة نفسه لا من اسمها المكتوب؛ «other» صفوف بيربط لمكان مش سحابة عامة معروفة.",
          "Classification comes from the cloud's own link, not its printed name; “other” rows point somewhere that is not a recognised public cloud.")) +
    ex("table:providers") + "</div>";
  return h;
}

/* ---------------- السلاسل ---------------- */
function selStations() { return SC.filter(function (s) { return state.sel[s]; }); }
function viewSeries() {
  var code = state.ind, sel = selStations();
  var yMin = 9999, yMax = 0;
  sel.forEach(function (s) {
    var ys = years(code, s);
    if (ys.length) { yMin = Math.min(yMin, ys[0]); yMax = Math.max(yMax, ys[ys.length - 1]); }
  });
  if (yMin === 9999) { yMin = 1950; yMax = 2025; }
  var from = state.from === undefined ? yMin : state.from;
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختر المؤشر والمحطات، وشوف السنة بسنة. الفراغات ظاهرة كقطع في الخط، ومش موصولة.",
      "Choose the indicator and the stations, and read year by year. Gaps appear as breaks in the line, not joined.") + "</p>" + ex("screen:series");

  h += '<div class="card"><div class="controls"><div class="ctl-row">' +
    '<div class="fld"><label for="indSel">' + t("المؤشر", "Indicator") + '</label><select id="indSel">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label for="fromSel">' + t("من سنة", "From year") + '</label><select id="fromSel">' +
    (function () { var o = ""; for (var y = yMin; y <= yMax; y++) o += '<option value="' + y + '"' + (y === from ? " selected" : "") + ">" + y + "</option>"; return o; })() +
    "</select></div>" +
    '<div class="fld"><label>' + t("تنزيل", "Download") + '</label><button type="button" class="btn-sm" data-csv="series">' + t("CSV", "CSV") + "</button></div>" +
    "</div>" + ex("ctl:indicator") + ex("ctl:yearrange") + ex("ctl:export") + "</div>";

  h += '<div class="chips">' + SC.map(function (s) {
    var on = state.sel[s];
    return '<button type="button" class="chip' + (on ? " on" : "") + '" data-sta="' + s + '" aria-pressed="' + (on ? "true" : "false") + '">' + esc(sname(s)) + "</button>";
  }).join("") + "</div>" + ex("ctl:station") + "</div>";

  var lines = sel.map(function (s) {
    var ys = years(code, s), pts = [];
    for (var y = from; y <= yMax; y++) pts.push([y, val(code, s, y)]);
    return { label: sname(s), color: scolor(s), pts: pts };
  });
  h += '<div class="card"><h3>' + esc(iname(code)) + " · " + esc(t(iunit(code), iunit(code))) + "</h3>" +
    svgLine(lines, { y0: from, y1: yMax, dec: idec(code), aria: iname(code) }) +
    legend(lines.map(function (L) { return { label: L.label, color: L.color }; })) +
    cap(t("المصدر: ملفات المحطات المخزّنة (GHCN-Daily وGSOD). كل نقطة سنة مكتملة وفق قواعد صفحة المصادر.",
          "Source: the stored station files (GHCN-Daily and GSOD). Each dot is a complete year under the rules on the sources screen.")) +
    ex("chart:series") + "</div>";

  /* table */
  var head = [t("السنة", "Year")].concat(sel.map(function (s) { return esc(sname(s)); }));
  var rows = [];
  for (var y = from; y <= yMax; y++) {
    var row = [nd(String(y))], any = false;
    sel.forEach(function (s) { var v = val(code, s, y); if (v !== null) any = true; row.push(v === null ? "—" : fmt(v, idec(code))); });
    if (any) rows.push(row);
  }
  h += '<div class="card"><h3>' + t("الجدول", "The table") + "</h3>" +
    tbl(head, rows) + cap(t("«—» معناها مفيش سنة مكتملة للمحطة في السنة دي، ومش معناها صفر.",
      "A dash means no complete year for that station in that year, not zero.")) + ex("table:series") + "</div>";
  return h;
}

/* ---------------- المقارنة ---------------- */
function viewCompare() {
  var code = state.ind;
  var rows = rankAt(code, 9999);
  var h = "<h2>" + t("مقارنة المدن", "City comparison") + "</h2>" +
    '<p class="lede">' + t("نفس المؤشر في كل المحطات، كل واحدة بآخر سنة متاحة عندها، والفراغات مذكورة.",
      "The same indicator across all stations, each at its own latest available year, with gaps named.") + "</p>" + ex("screen:compare");

  h += '<div class="card"><div class="controls"><div class="ctl-row">' +
    '<div class="fld"><label for="indSelC">' + t("المؤشر", "Indicator") + '</label><select id="indSelC">' +
    CODES.map(function (c) { return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") +
    "</select></div>" +
    '<div class="fld"><label>' + t("تنزيل", "Download") + '</label><button type="button" class="btn-sm" data-csv="compare">' + t("CSV", "CSV") + "</button></div>" +
    "</div>" + ex("ctl:indicator") + ex("ctl:export") + "</div></div>";

  var items = rows.map(function (r) {
    return { label: sname(r.sid), v: r.v, year: r.y, color: scolor(r.sid) };
  });
  h += '<div class="card"><h3>' + esc(iname(code)) + " · " + esc(iunit(code)) + "</h3>" +
    (items.length ? svgBars(items, { dec: idec(code), aria: iname(code) }) : note(t("لا توجد بيانات.", "No data."))) +
    cap(t("كل عمود بآخر سنة متاحة للمحطة نفسها، والسنة مكتوبة جنب الرقم.",
          "Each bar uses the station's own latest available year, and the year is written next to the value.")) + ex("chart:compare") + "</div>";

  var body = rows.map(function (r) {
    var cv = coverage(code, r.sid);
    return [String(r.rank), esc(sname(r.sid)) + " · " + esc(cname(r.sid)), nd(String(r.y)), fmt(r.v, idec(code)), String(cv.n)];
  });
  h += '<div class="card"><h3>' + t("الجدول", "The table") + "</h3>" +
    tbl([t("الترتيب", "Rank"), t("المحطة", "Station"), t("السنة", "Year"), t("القيمة", "Value"), t("سنوات بقيمة", "Years with a value")], body) +
    cap(t("الترتيب على القيمة نفسها، والسنوات مختلفة بين المحطات، فمش ترتيب «في سنة واحدة».",
          "The ranking is on the value itself and the years differ between stations, so it is not a same-year ranking.")) + "</div>";

  /* seasonality */
  var sel = selStations();
  var series = sel.map(function (s) {
    var cl = META.clim[s] || {}, vals = {};
    for (var m = 1; m <= 12; m++) if (cl[String(m)] !== undefined) vals[m] = cl[String(m)];
    return { label: sname(s), color: scolor(s), vals: vals };
  }).filter(function (x) { return Object.keys(x.vals).length; });
  if (series.length) {
    h += '<div class="card"><h3>' + t("شكل السنة: متوسط الحرارة في كل شهر", "The shape of the year: mean temperature by month") + "</h3>" +
      svgSeason(series, { aria: t("متوسط الحرارة الشهري", "Monthly mean temperature") }) +
      legend(series.map(function (L) { return { label: L.label, color: L.color }; })) +
      cap(t("الفترة 1991–2020، أو آخر 30 سنة للمحطة لو التغطية في الفترة دي أقل من 15 سنة لكل شهر. الأرقام شهرية متوسطة، مش يوماً بعينه.",
            "The 1991–2020 period, or the station's own latest 30 years when coverage in that period is under 15 years per month. Values are monthly averages, not one day.")) +
      ex("chart:season") + "</div>";
  }
  return h;
}

/* ---------------- المحاكاة ---------------- */
var SIM_MODES = [
  { id: "station", ar: "محطة: معدل درجة", en: "Station: degrees" },
  { id: "days", ar: "أيام حرّ: معدل أيام", en: "Hot days: days" },
  { id: "co2", ar: "الكربون: جزء في المليون", en: "Carbon: ppm" },
  { id: "gt", ar: "حرارة الأرض: درجة", en: "Global temperature: degrees" }
];
function simState() {
  var s = state.sim;
  s.mode = s.mode || "station";
  s.target = s.target === undefined ? 30 : s.target;
  s.co2Rate = s.co2Rate === undefined ? 2.6 : s.co2Rate;
  s.co2Target = s.co2Target === undefined ? 560 : s.co2Target;
  s.gtRate = s.gtRate === undefined ? 0.25 : s.gtRate;
  s.gtTarget = s.gtTarget === undefined ? 2 : s.gtTarget;
  s.daysRate = s.daysRate === undefined ? 3 : s.daysRate;
  s.daysTarget = s.daysTarget === undefined ? 150 : s.daysTarget;
  s.daysInd = s.daysInd || "HOT35";
  return s;
}
function simInput() {
  var s = simState();
  if (s.mode === "co2") {
    var ys = co2Years(), last = ys[ys.length - 1];
    return { kind: "co2", title: t("ثاني أكسيد الكربون — مونا لوا", "Carbon dioxide — Mauna Loa"), unit: "ppm", dec: 1,
      pts: ys.map(function (y) { return [y, co2val(y)]; }), last: last, start: co2val(last),
      rate: s.co2Rate, perYear: s.co2Rate, rateUnit: t("جزء/سنة", "ppm/yr"), rateDec: 2,
      target: s.co2Target, targetUnit: "ppm", targetDec: 0 };
  }
  if (s.mode === "gt") {
    var g = gtYears(), gl = g[g.length - 1];
    return { kind: "gt", title: t("حرارة الأرض فوق متوسط 1901–2000", "Global temperature above the 1901–2000 average"), unit: "°C", dec: 2,
      pts: g.map(function (y) { return [y, gtval(y)]; }), last: gl, start: gtval(gl),
      rate: s.gtRate, perYear: s.gtRate / 10, rateUnit: t("°م/عقد", "°C/decade"), rateDec: 2,
      target: s.gtTarget, targetUnit: "°C", targetDec: 1 };
  }
  var code = s.mode === "days" ? s.daysInd : s.ind;
  var L = latest(code, s.sid);
  if (!L) return null;
  var ser = years(code, s.sid).map(function (y) { return [y, val(code, s.sid, y)]; });
  var rate = s.mode === "days" ? s.daysRate : s.rate;
  return { kind: s.mode, code: code, title: sname(s.sid) + " · " + iname(code), unit: iunit(code), dec: idec(code),
    pts: ser, last: L.y, start: L.v,
    rate: rate, perYear: rate / 10, rateUnit: s.mode === "days" ? t("يوم/عقد", "days/decade") : t("°م/عقد", "°C/decade"), rateDec: 2,
    target: s.mode === "days" ? s.daysTarget : s.target, targetUnit: iunit(code), targetDec: idec(code) };
}
function simRun() {
  var s = simState(), d = simInput();
  if (!d) return null;
  var proj = [[d.last, d.start]], v = d.start;
  for (var y = d.last + 1; y <= s.horizon; y++) { v += d.perYear; proj.push([y, v]); }
  var end = proj[proj.length - 1][1];
  var rev = null;
  if (d.perYear > 0) {
    var need = (d.target - d.start) / d.perYear;
    rev = { years: need, year: d.last + need, reachable: need >= 0 };
  } else if (d.perYear < 0) {
    var need2 = (d.target - d.start) / d.perYear;
    rev = { years: need2, year: d.last + need2, reachable: need2 >= 0 };
  }
  return { d: d, proj: proj, end: end, rev: rev };
}
function viewSimulate() {
  var s = simState();
  var h = "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("أربع محاكاات: معدل درجة لمحطة، معدل أيام حرّ، مسار الكربون، وحرارة الأرض. كل واحدة بتفصل المقاس عن الإسقاط، وبتطبع معادلتها بأرقامها، وبتعمل حساباً عكسياً لسنة الوصول إلى هدف تختاره.",
      "Four simulations: a station's degree rate, a hot-day rate, the carbon path, and global temperature. Each separates the measured from the projected, prints its formula with the numbers in it, and runs a reverse calculation for the year a target is reached.") + "</p>" + ex("screen:simulate");

  h += '<div class="card"><div class="controls"><div class="ctl-row">' +
    '<div class="fld"><label for="simMode">' + t("نوع المحاكاة", "Simulation type") + '</label><select id="simMode">' +
    SIM_MODES.map(function (m) { return '<option value="' + m.id + '"' + (m.id === s.mode ? " selected" : "") + ">" + esc(t(m.ar, m.en)) + "</option>"; }).join("") +
    "</select></div>";
  if (s.mode === "station" || s.mode === "days") {
    h += '<div class="fld"><label for="simSta">' + t("المحطة", "Station") + '</label><select id="simSta">' +
      SC.map(function (x) { return '<option value="' + x + '"' + (x === s.sid ? " selected" : "") + ">" + esc(slabel(x)) + "</option>"; }).join("") + "</select></div>";
  }
  if (s.mode === "station") {
    h += '<div class="fld"><label for="simInd">' + t("المؤشر", "Indicator") + '</label><select id="simInd">' +
      ["TMEAN", "TMAXM", "TMINM"].map(function (c) { return '<option value="' + c + '"' + (c === s.ind ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>";
  }
  if (s.mode === "days") {
    h += '<div class="fld"><label for="simInd">' + t("العدّاد", "Count") + '</label><select id="simInd">' +
      ["HOT35", "HOT40"].map(function (c) { return '<option value="' + c + '"' + (c === s.daysInd ? " selected" : "") + ">" + esc(iname(c)) + "</option>"; }).join("") + "</select></div>";
  }
  var rateId = s.mode === "co2" ? "simCo2Rate" : s.mode === "gt" ? "simGtRate" : s.mode === "days" ? "simDaysRate" : "simRate";
  var rateVal = s.mode === "co2" ? s.co2Rate : s.mode === "gt" ? s.gtRate : s.mode === "days" ? s.daysRate : s.rate;
  var rateLbl = s.mode === "co2" ? t("الزيادة (جزء/سنة)", "Rise (ppm/yr)") : s.mode === "days" ? t("المعدل (يوم/عقد)", "Rate (days/decade)") : t("المعدل لكل عقد (°م)", "Rate per decade (°C)");
  h += '<div class="fld"><label for="' + rateId + '">' + rateLbl + '</label>' +
    '<input id="' + rateId + '" type="number" step="0.05" min="-2" max="10" value="' + Number(rateVal).toFixed(2) + '"></div>' +
    '<div class="fld"><label for="simHz">' + t("آخر سنة", "Last year") + '</label><select id="simHz">' +
    [2030, 2040, 2050, 2060, 2080, 2100].map(function (y) { return '<option value="' + y + '"' + (y === s.horizon ? " selected" : "") + ">" + y + "</option>"; }).join("") + "</select></div>";
  var tgtId = s.mode === "co2" ? "simCo2Target" : s.mode === "gt" ? "simGtTarget" : s.mode === "days" ? "simDaysTarget" : "simTarget";
  var tgtVal = s.mode === "co2" ? s.co2Target : s.mode === "gt" ? s.gtTarget : s.mode === "days" ? s.daysTarget : s.target;
  h += '<div class="fld"><label for="' + tgtId + '">' + t("الهدف", "Target") + '</label>' +
    '<input id="' + tgtId + '" type="number" step="' + (s.mode === "co2" ? "5" : "0.5") + '" value="' + Number(tgtVal).toFixed(s.mode === "gt" ? 1 : 0) + '"></div>' +
    "</div>" + ex("ctl:sim-mode") + ex("ctl:sim-station") + ex("ctl:sim-indicator") + ex("ctl:sim-rate") + ex("ctl:sim-target") + ex("ctl:sim-horizon") + "</div>";

  var r = simRun();
  if (!r) { h += note(t("لا توجد سنة مكتملة لهذه المحطة.", "No complete year for this station.")) + "</div>"; return h; }
  var d = r.d;
  var fwd = (r.end - d.start);
  h += '<h3>' + esc(d.title) + "</h3>" +
    figs([
      [t("آخر قيمة مقاسة", "Last measured value"), fmt(d.start, d.dec), esc(d.unit), nd(String(d.last))],
      [t("المعدل المستخدم", "Rate used"), sgn(d.rate, d.rateDec), esc(d.rateUnit), t("اختيارك، ليس من NOAA", "your choice, not NOAA's")],
      [t("الإسقاط في " + s.horizon, "Projection in " + s.horizon), fmt(r.end, d.dec), esc(d.unit), t("إسقاط", "projection")],
      [t("التغير عن آخر قياس", "Change from last measured"), sgn(fwd, d.dec), esc(d.unit), nd(String(s.horizon - d.last)) + " " + t("سنة", "years")],
      [t("سنة الوصول للهدف", "Year the target is reached"), r.rev && r.rev.reachable ? fmt(r.rev.year, 0) : t("لا تصل", "never"), "",
        t("الهدف ", "target ") + nd(fmt(d.target, d.targetDec) + " " + d.targetUnit) + (r.rev && r.rev.reachable ? " · " + t("بعد ", "in ") + fmt(r.rev.years, 0) + " " + t("سنة", "years") : "")]
    ]) +
    svgLine([
      { label: t("مقاس", "measured"), color: COLORS[0], pts: d.pts },
      { label: t("إسقاط", "projection"), color: COLORS[1], pts: r.proj, dash: true, dot: false }
    ], { y0: d.pts[0][0], y1: s.horizon, dec: d.dec, aria: t("إسقاط", "projection") }) +
    legend([{ label: t("مقاس", "measured"), color: COLORS[0] }, { label: t("إسقاط", "projection"), color: COLORS[1] }]) +
    formula("projected(y) = measured(" + d.last + ") + rate × (y − " + d.last + ")" + (d.kind === "co2" ? "" : " / 10") + "\n" +
            "projected(" + s.horizon + ") = " + fmt(d.start, d.dec) + " + " + fmt(d.perYear, d.kind === "co2" ? 3 : 4) + " × (" + s.horizon + " − " + d.last + ") = " + fmt(r.end, d.dec) + "\n" +
            "reverse: years = (target − measured(" + d.last + ")) ÷ rate = (" + fmt(d.target, d.targetDec) + " − " + fmt(d.start, d.dec) + ") ÷ " + fmt(d.perYear, d.kind === "co2" ? 3 : 4) + " = " +
            (r.rev && r.rev.reachable ? fmt(r.rev.years, 1) : "—") + (r.rev && r.rev.reachable ? "  →  year " + fmt(r.rev.year, 0) : "")) +
    cap("<b>" + t("الافتراض", "Assumption") + ":</b> " + t(
      "المعدل يفضل ثابتاً بنفس القيمة كل سنة حتى " + s.horizon + "، ومفيش تغير في طريقة القياس ولا في مسار الانبعاثات. ده افتراض حسابي، ومش تنبؤ من NOAA.",
      "The rate stays constant every year to " + s.horizon + ", with no change in measurement or in the emissions path. That is an arithmetic assumption, not a NOAA forecast.")) +
    (d.kind !== "co2" && d.kind !== "gt" && trend(d.code, s.sid).ok ? cap("<b>" + t("للمقارنة", "For comparison") + ":</b> " + t(
      "المعدل المقاس من السجل نفسه " + sgn(trend(d.code, s.sid).perDecade, 2) + " لكل عقد على " + trend(d.code, s.sid).n + " سنة (" + trend(d.code, s.sid).y0 + "–" + trend(d.code, s.sid).y1 + ").",
      "The rate measured from the record itself is " + sgn(trend(d.code, s.sid).perDecade, 2) + " per decade over " + trend(d.code, s.sid).n + " years (" + trend(d.code, s.sid).y0 + "–" + trend(d.code, s.sid).y1 + ").")) : "") +
    concl(t("لو استمر المعدل " + sgn(d.rate, d.rateDec) + " " + esc(d.rateUnit) + "، يصل " + esc(d.title) + " إلى " + fmt(r.end, d.dec) + " " + esc(d.unit) + " في " + s.horizon + "، أي " + sgn(fwd, d.dec) + " عن آخر قياس (" + d.last + "). " +
      (r.rev && r.rev.reachable ? "وبنفس المعدل يوصل الهدف " + fmt(d.target, d.targetDec) + " حوالي سنة " + fmt(r.rev.year, 0) + ". " : "وبنفس المعدل ما يوصلش الهدف " + fmt(d.target, d.targetDec) + " في أي سنة قادمة. ") +
      "الحساب على مسار ثابت، والحقيقة تتوقف على ما يحدث للمعدل نفسه.",
      "If the rate of " + sgn(d.rate, d.rateDec) + " " + d.rateUnit + " continues, " + d.title + " reaches " + fmt(r.end, d.dec) + " " + d.unit + " in " + s.horizon + ", " + sgn(fwd, d.dec) + " from the last measured value (" + d.last + "). " +
      (r.rev && r.rev.reachable ? "At the same rate the target of " + fmt(d.target, d.targetDec) + " is reached around " + fmt(r.rev.year, 0) + ". " : "At the same rate the target of " + fmt(d.target, d.targetDec) + " is never reached. ") +
      "The arithmetic assumes a fixed path; what actually happens depends on the rate itself.")) +
    ex("chart:sim") + "</div>";
  return h;
}

/*__SCREENS_END__*/
