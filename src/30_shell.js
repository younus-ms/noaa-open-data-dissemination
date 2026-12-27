/* ============================================================================
   الجزء 3 من 6: الهيكل — التبويبات، الحالة، الترويسة، التذييل، التوجيه
   ========================================================================== */
var TABS = [
 { id: "overview", ar: "نظرة عامة", en: "Overview" },
 { id: "catalog", ar: "الكتالوج", en: "Catalogue" },
 { id: "series", ar: "السلاسل الزمنية", en: "Series" },
 { id: "compare", ar: "مقارنة المدن", en: "City comparison" },
 { id: "simulate", ar: "محاكاة", en: "Simulation" },
 { id: "analyses", ar: "التحليلات", en: "Analyses" },
 { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var state = {
  screen: "overview",
  ind: "TMEAN",
  sel: {}, from: undefined,
  sim: { mode: "station", sid: "62366099999", ind: "TMEAN", rate: 0.30, horizon: 2050, target: 30,
         daysInd: "HOT35", daysRate: 3, daysTarget: 150,
         co2Rate: 2.6, co2Target: 560, gtRate: 0.25, gtTarget: 2 },
  anaQ: "",
  cat: { sec: "", prov: "", q: "" }
};
SC.forEach(function (s) { state.sel[s] = s === "62366099999" || s === "EG000062414"; });

function setHash() {
  var h = "#" + state.screen;
  if (state.screen === "series" || state.screen === "compare") h += "/" + state.ind;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  var parts = h.split("/"), s = parts[0];
  if (s === "a" && parts[1]) { state.screen = "analyses"; state.jump = Number(parts[1]); return; }
  if (/^a\d+$/.test(s)) { state.screen = "analyses"; state.jump = Number(s.slice(1)); return; }   /* الروابط المنسوخة #a97 */
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === s) state.screen = s;
  if (parts[1] && IND[parts[1]]) state.ind = parts[1];
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("بيانات NOAA المفتوحة — المحيطات والغلاف الجوي", "NOAA Open Data — weather, ocean and climate");
  var ti = el("appTitle"); if (ti) ti.textContent = t(META.app_ar, META.app_en);
  var sub = el("appSub");
  if (sub) sub.textContent = t("برنامج نشر البيانات المفتوحة (NODD) · لقطة " + META.retrieved_utc.slice(0, 10),
                                "Open Data Dissemination (NODD) · snapshot " + META.retrieved_utc.slice(0, 10));
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function setLang(l) { LANG = l === "en" ? "en" : "ar"; lsSet("noaa.lang", LANG); render(); }
function setDefLang(l) { DEFLANG = l === "en" ? "en" : "ar"; lsSet("noaa.deflang", DEFLANG); setLang(DEFLANG); }
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = '<div class="foot-in">' + t(
    "المصدر: NOAA — برنامج نشر البيانات المفتوحة (NODD). بيانات حكومية أمريكية في الملكية العامة، بلا قيود على الاستخدام التجاري. اللقطة: " +
      META.retrieved_utc.slice(0, 10) + ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه يحمل اسم مؤشره وسنته ومحطته.",
    "Source: NOAA — Open Data Dissemination (NODD). U.S. Government data in the public domain, with no restriction on commercial use. Snapshot: " +
      META.retrieved_utc.slice(0, 10) + ". The app runs fully offline from data stored inside it, and every figure names its indicator, year and station.") + "</div>";
}
function renderPos() {
  var bar = el("posbar");
  if (!bar) return;
  var on = state.screen === "analyses";
  bar.className = "posbar" + (on ? " on" : "");
  if (!on) return;
  var cur = state.cur || 1, total = ANA.length;
  el("posTxt").textContent = t("تحليل " + cur + " من " + total, "Analysis " + cur + " of " + total);
  el("posSec").textContent = ANA[cur - 1] ? secName(ANA[cur - 1].sec) : "";
  el("posFill").style.width = (total ? (cur / total) * 100 : 0) + "%";
  el("posPrevT").textContent = t("السابق", "Previous");
  el("posNextT").textContent = t("التالي", "Next");
}

/*__SHELL_END__*/
