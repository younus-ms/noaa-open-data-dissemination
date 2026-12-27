/* ============================================================================
   بيانات NOAA المفتوحة — NOAA Open Data Dissemination
   تطبيق ملف واحد يعمل بدون إنترنت من لقطة مخزّنة داخل الملف.
   الجزء 1 من 6: البيانات، اللغة، التنسيق، دوال صغيرة.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("noaa-data").textContent);
var META = D.meta, SER = D.series, CO2 = D.co2 || {}, GT = D.gtemp || {};
var STA = META.stations, ST = {}, SC = [], IND = {}, CODES = [];
STA.forEach(function (s) { ST[s.id] = s; SC.push(s.id); });
META.indicators.forEach(function (i) { IND[i.code] = i; CODES.push(i.code); });

/* ---------- اللغة ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var DEFLANG = lsGet("noaa.deflang", "ar") === "en" ? "en" : "ar";
var LANG = lsGet("noaa.lang", DEFLANG) === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function sname(sid) { var s = ST[sid]; return LANG === "ar" ? s.car : s.cen; }
function cname(sid) { var s = ST[sid]; return LANG === "ar" ? s.cnar : s.cnen; }
function slabel(sid) { return sname(sid) + " · " + cname(sid); }
function iname(code) { var i = IND[code]; return LANG === "ar" ? i.ar : i.en; }
function iunit(code) { var i = IND[code]; return LANG === "ar" ? i.ua : i.ue; }
function idec(code) { return IND[code].dec; }

/* ---------- DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- أرقام ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || (typeof v === "number" && !isFinite(v))) return "—";
  var d = dec === undefined ? 1 : dec;
  var x = Number(v), a = Math.abs(x);
  if (a >= 1000) d = 0;
  return x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function sgn(v, dec) {
  if (v === null || v === undefined || !isFinite(v)) return "—";
  return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec);
}
function pct(v, dec) { return v === null || v === undefined || !isFinite(v) ? "—" : fmt(v, dec === undefined ? 1 : dec) + "%"; }

/* ---------- الوصول إلى السلاسل (السنوات الناقصة غائبة فعلاً) ---------- */
function ser(code, sid) { return (SER[code] && SER[code][sid]) || null; }
function years(code, sid) {
  var o = ser(code, sid); if (!o) return [];
  return Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
}
function val(code, sid, y) {
  var o = ser(code, sid); if (!o) return null;
  var v = o[y]; return v === undefined ? null : v;
}
function latest(code, sid, yMax) {
  var ys = years(code, sid);
  if (yMax !== undefined) ys = ys.filter(function (y) { return y <= yMax; });
  if (!ys.length) return null;
  var y = ys[ys.length - 1];
  return { y: y, v: val(code, sid, y) };
}
function earliest(code, sid, yMin) {
  var ys = years(code, sid);
  if (yMin !== undefined) ys = ys.filter(function (y) { return y >= yMin; });
  if (!ys.length) return null;
  var y = ys[0];
  return { y: y, v: val(code, sid, y) };
}
function coverage(code, sid) {
  var ys = years(code, sid);
  if (!ys.length) return { n: 0, y0: null, y1: null, missing: [] };
  var y0 = ys[0], y1 = ys[ys.length - 1], miss = [];
  for (var y = y0; y <= y1; y++) if (val(code, sid, y) === null) miss.push(y);
  return { n: ys.length, y0: y0, y1: y1, missing: miss };
}
function chg(code, sid, yMin, yMax) {
  var a = earliest(code, sid, yMin), b = latest(code, sid, yMax === undefined ? 9999 : yMax);
  if (!a || !b || a.y === b.y) return { ok: false };
  var n = b.y - a.y;
  return {
    ok: true, a: a.v, b: b.v, y0: a.y, y1: b.y, n: n, d: b.v - a.v,
    pct: a.v !== 0 ? ((b.v - a.v) / Math.abs(a.v)) * 100 : null,
    cagr: a.v > 0 && b.v > 0 ? Math.pow(b.v / a.v, 1 / n) - 1 : null
  };
}
/* اتجاه خطي: ميل الانحدار على كل السنوات المتاحة، بوحدات المؤشر لكل عقد */
function trend(code, sid, yMin, yMax) {
  var ys = years(code, sid);
  if (yMin !== undefined) ys = ys.filter(function (y) { return y >= yMin; });
  if (yMax !== undefined) ys = ys.filter(function (y) { return y <= yMax; });
  var pts = ys.map(function (y) { return [y, val(code, sid, y)]; }).filter(function (p) { return p[1] !== null; });
  if (pts.length < 10) return { ok: false, n: pts.length };
  var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
  pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
  var den = n * sxx - sx * sx;
  if (!den) return { ok: false, n: n };
  var b = (n * sxy - sx * sy) / den;          /* per year */
  var a = (sy - b * sx) / n;
  var my = sy / n, ss = 0, st = 0;
  pts.forEach(function (p) { var f = a + b * p[0]; ss += (p[1] - f) * (p[1] - f); st += (p[1] - my) * (p[1] - my); });
  return { ok: true, n: n, perDecade: b * 10, slope: b, intercept: a,
           y0: pts[0][0], y1: pts[pts.length - 1][0],
           r2: st ? 1 - ss / st : null,
           fitted0: a + b * pts[0][0], fitted1: a + b * pts[pts.length - 1][0] };
}
function rankAt(code, yMax, dir) {
  var rows = [];
  SC.forEach(function (s) {
    var L = latest(code, s, yMax);
    if (L && L.v !== null) rows.push({ sid: s, y: L.y, v: L.v });
  });
  rows.sort(function (a, b) { return dir === "asc" ? a.v - b.v : b.v - a.v; });
  rows.forEach(function (r, i) { r.rank = i + 1; });
  return rows;
}
function rankOf(code, sid, yMax, dir) {
  var rows = rankAt(code, yMax, dir);
  for (var i = 0; i < rows.length; i++) if (rows[i].sid === sid) return rows[i];
  return null;
}
function mean(xs) { if (!xs.length) return null; var s = 0; xs.forEach(function (x) { s += x; }); return s / xs.length; }
function median(xs) {
  if (!xs.length) return null;
  var a = xs.slice().sort(function (p, q) { return p - q; }), m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function pearson(pairs) {
  var n = pairs.length; if (n < 3) return null;
  var sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  pairs.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; sxy += p[0] * p[1]; });
  var num = n * sxy - sx * sy, den = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return den ? num / den : null;
}
function co2Years() { return Object.keys(CO2).map(Number).sort(function (a, b) { return a - b; }); }
function gtYears() { return Object.keys(GT).map(Number).sort(function (a, b) { return a - b; }); }
function co2val(y) { return CO2[y] === undefined ? null : CO2[y]; }
function gtval(y) { return GT[y] === undefined ? null : GT[y]; }

/* ---------- رسوم SVG مكتوبة يدوياً ---------- */
function niceTicks(lo, hi, n) {
  var span = hi - lo || 1, raw = span / (n || 5);
  var mag = Math.pow(10, Math.floor(Math.log10(raw))), norm = raw / mag;
  var step = (norm < 1.5 ? 1 : norm < 3 ? 2 : norm < 7 ? 5 : 10) * mag;
  var out = [], v = Math.ceil(lo / step) * step;
  for (; v <= hi + step * 1e-6; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function svgLine(lines, opts) {
  opts = opts || {};
  var W = 940, H = opts.height || 330, ml = 56, mr = 18, mt = 16, mb = 34;
  var y0 = opts.y0, y1 = opts.y1, dec = opts.dec === undefined ? 1 : opts.dec;
  var all = [];
  lines.forEach(function (L) { L.pts.forEach(function (p) { if (p[1] !== null) all.push(p[1]); }); });
  if (!all.length) return '<div class="note">' + t("لا توجد بيانات كافية للرسم.", "Not enough data to plot.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  var pad = (hi - lo) * 0.08 || Math.abs(hi) * 0.08 || 1;
  lo = opts.zero ? 0 : lo - pad; hi = hi + pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(y) { return ml + ((y - y0) / (y1 - y0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec" stroke-width="1"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(v, Math.abs(v) < 10 ? 1 : 0) + "</text>";
  });
  var steps = [1, 2, 5, 10, 20, 25, 50], step = steps[steps.length - 1];
  for (var si = 0; si < steps.length; si++) { if ((y1 - y0) / steps[si] <= 9) { step = steps[si]; break; } }
  for (var yy = y0; yy <= y1; yy += step) {
    s += '<text x="' + X(yy).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + yy + "</text>";
  }
  lines.forEach(function (L) {
    var d = "", open = false;
    L.pts.forEach(function (p) {
      if (p[1] === null) { open = false; return; }
      d += (open ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1) + " ";
      open = true;
    });
    if (d) s += '<path d="' + d + '" fill="none" stroke="' + L.color + '" stroke-width="' + (L.width || 2.2) + '"' +
      (L.dash ? ' stroke-dasharray="6 5"' : "") + ' stroke-linejoin="round" stroke-linecap="round"/>';
    L.pts.forEach(function (p) {
      if (p[1] === null) return;
      s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="' + (L.dot === false ? 0 : 2.3) + '" fill="' + L.color + '">' +
        "<title>" + esc(L.label + " · " + p[0] + ": " + fmt(p[1], dec)) + "</title></circle>";
    });
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function svgBars(items, opts) {
  opts = opts || {};
  var dec = opts.dec === undefined ? 1 : opts.dec;
  var W = 940, rowH = 32, ml = opts.ml || 190, mr = 110, mt = 8, mb = 24;
  var H = mt + items.length * rowH + mb;
  var hi = Math.max.apply(null, items.map(function (x) { return x.v; }));
  var lo = 0;
  var span = (hi - lo) || 1;
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var y = mt + i * rowH + 6, w = Math.max(1, ((it.v - lo) / span) * (W - ml - mr));
    s += '<text x="' + (ml - 10) + '" y="' + (y + 15) + '" text-anchor="end" font-size="12" fill="#0f1d26">' + esc(it.label) + "</text>";
    s += '<rect x="' + ml + '" y="' + y + '" width="' + w.toFixed(1) + '" height="20" rx="3" fill="' + it.color + '"><title>' +
      esc(it.label + " · " + it.year + ": " + fmt(it.v, dec)) + "</title></rect>";
    var yr = String(it.year === undefined || it.year === null ? "" : it.year);
    s += '<text x="' + (ml + w + 8).toFixed(1) + '" y="' + (y + 15) + '" font-size="12" fill="#2f404b">' + fmt(it.v, dec) +
      (yr && yr !== fmt(it.v, dec) ? ' <tspan fill="#5a6a76" font-size="10.5">' + esc(yr) + "</tspan>" : "") + "</text>";
  });
  s += '<line x1="' + ml + '" x2="' + ml + '" y1="' + mt + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function svgSeason(series, opts) {
  /* series: [{label,color,vals:{1..12}}] monthly climatology */
  opts = opts || {};
  var W = 940, H = 300, ml = 52, mr = 18, mt = 14, mb = 34;
  var all = [];
  series.forEach(function (L) { for (var m = 1; m <= 12; m++) if (L.vals[m] !== undefined) all.push(L.vals[m]); });
  if (!all.length) return '<div class="note">' + t("لا توجد بيانات كافية.", "Not enough data.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  var pad = (hi - lo) * 0.12 || 1; lo -= pad; hi += pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(m) { return ml + ((m - 1) / 11) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var MN = isAr() ? ["ينا","فبر","مار","أبر","ماي","يون","يول","أغس","سبت","أكت","نوف","ديس"]
                  : ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  ticks.forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(v, 1) + "</text>";
  });
  for (var m = 1; m <= 12; m++) s += '<text x="' + X(m).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + MN[m - 1] + "</text>";
  series.forEach(function (L) {
    var d = "", open = false;
    for (var m = 1; m <= 12; m++) {
      if (L.vals[m] === undefined) { open = false; continue; }
      d += (open ? "L" : "M") + X(m).toFixed(1) + " " + Y(L.vals[m]).toFixed(1) + " ";
      open = true;
    }
    if (d) s += '<path d="' + d + '" fill="none" stroke="' + L.color + '" stroke-width="2.2" stroke-linejoin="round"/>';
    for (var k = 1; k <= 12; k++) {
      if (L.vals[k] === undefined) continue;
      s += '<circle cx="' + X(k).toFixed(1) + '" cy="' + Y(L.vals[k]).toFixed(1) + '" r="2.4" fill="' + L.color + '"><title>' +
        esc(L.label + " · " + MN[k - 1] + ": " + fmt(L.vals[k], 1)) + "</title></circle>";
    }
  });
  return s + "</svg>";
}
function svgScatter(pts, opts) {
  opts = opts || {};
  var W = 940, H = 340, ml = 60, mr = 20, mt = 16, mb = 40;
  if (!pts.length) return '<div class="note">' + t("لا توجد نقاط كافية.", "Not enough points.") + "</div>";
  var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
  var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
  var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
  var px = (x1 - x0) * 0.06 || 1, py = (y1 - y0) * 0.1 || 1;
  x0 -= px; x1 += px; y0 -= py; y1 += py;
  function X(v) { return ml + ((v - x0) / (x1 - x0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - y0) / (y1 - y0)) * (H - mt - mb); }
  var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(opts.aria || "") + '">';
  niceTicks(y0, y1, 5).forEach(function (v) {
    s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + Y(v).toFixed(1) + '" y2="' + Y(v).toFixed(1) + '" stroke="#e4e9ec"/>';
    s += '<text x="' + (ml - 8) + '" y="' + (Y(v) + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="#5a6a76">' + fmt(v, 2) + "</text>";
  });
  niceTicks(x0, x1, 6).forEach(function (v) {
    s += '<text x="' + X(v).toFixed(1) + '" y="' + (H - mb + 18) + '" text-anchor="middle" font-size="11" fill="#5a6a76">' + fmt(v, 0) + "</text>";
  });
  pts.forEach(function (p) {
    s += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="3.2" fill="' + (opts.color || "#0d6b62") + '" opacity=".85"><title>' +
      esc(String(p[0]) + " · " + fmt(p[1], 2)) + "</title></circle>";
  });
  s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + (H - mb) + '" y2="' + (H - mb) + '" stroke="#d5dde2"/>';
  return s + "</svg>";
}
function legend(items) {
  return '<div class="legend">' + items.map(function (L) {
    return '<span><i style="background:' + L.color + '"></i>' + esc(L.label) + "</span>";
  }).join("") + "</div>";
}
var COLORS = ["#0b4f8a", "#a9551a", "#0d6b62", "#6b4c9a", "#2b7a3d", "#8c2f39", "#1f6f8b", "#7a5c00"];
function scolor(sid) { var i = SC.indexOf(sid); return COLORS[i < 0 ? 0 : i % COLORS.length]; }

/* ---------- مكوّنات ---------- */
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (f) {
    h += '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv">' + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + "</span>" : "") + "</div>" +
      (f[3] ? '<div class="fn">' + f[3] + "</div>" : "") + "</div>";
  });
  return h + "</div>";
}
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>";
  headers.forEach(function (x) { h += "<th>" + x + "</th>"; });
  h += "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>";
    r.forEach(function (cell, i) {
      if (cell && typeof cell === "object" && cell.html !== undefined) h += "<td" + (cell.cls ? ' class="' + cell.cls + '"' : "") + ">" + cell.html + "</td>";
      else h += "<td" + (i > 0 ? ' class="num"' : "") + ">" + cell + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function formula(txt) { return '<div class="formula">' + esc(txt) + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function prov(code, sid, y) {
  var s = nd(code) + " · " + (y ? nd(String(y)) : t("كل السنوات", "all years")) + " · " +
    esc(t("NOAA — " + (ST[sid].ds === "gsod" ? "GSOD" : "GHCN-Daily"), "NOAA — " + (ST[sid].ds === "gsod" ? "GSOD" : "GHCN-Daily")));
  return '<div class="prov">' + s + "</div>";
}
function toast(msg) {
  var d = document.createElement("div");
  d.className = "toast"; d.textContent = msg;
  document.body.appendChild(d);
  setTimeout(function () { d.parentNode && d.parentNode.removeChild(d); }, 2200);
}
function csvDownload(name, rows) {
  var txt = rows.map(function (r) { return r.map(function (c) {
    var s = String(c === null || c === undefined ? "" : c);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(","); }).join("\n");
  var blob = new Blob(["\ufeff" + txt], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.parentNode.removeChild(a); }, 500);
}
function explainHtml(e) {
  if (!e) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">' +
    '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(e.what[0], e.what[1]) + "</p>" +
    '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(e.ana[0], e.ana[1]) + "</p>" +
    '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + "</span>" + t(e.where[0], e.where[1]) + "</p>" +
    '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(e.why[0], e.why[1]) + "</p>" +
    "</div></details>";
}
function ex(key) { return explainHtml(EX[key]); }
function indEx(code) { return explainHtml(INDEX[code]); }
function stationEx(sid) { return explainHtml(SEX[sid]); }

/*__CORE_END__*/
