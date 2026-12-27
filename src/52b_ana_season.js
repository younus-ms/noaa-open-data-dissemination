/* ============================================================================
   الجزء 5ج-2: تحليلات المواسم الإضافية (45–49) — السعة، القمة، الصيف مقابل الشتاء
   ========================================================================== */
function climOf(sid) {
  var c = META.clim[sid] || {}, out = {}, n = 0;
  for (var m = 1; m <= 12; m++) if (c[String(m)] !== undefined) { out[m] = c[String(m)]; n++; }
  return { vals: out, n: n };
}
function climFull() { return SC.filter(function (s) { return climOf(s).n === 12; }); }
var MON = ["", "يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
var MON_EN = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function mname(m) { return t(MON[m], MON_EN[m]); }

/* 45 */
ana({
  sec: "season",
  t: ["سعة السنة: كم درجة بين أحر شهر وأبرده؟", "The size of the year: degrees between the warmest and coldest month"],
  s: ["الفرق بين أعلى وأقل متوسط شهري في مناخ كل محطة.", "The gap between the highest and lowest monthly mean in each station's climatology."],
  ex: { what: ["بياخد متوسط الحرارة في كل شهر من مناخ المحطة، ويطرح أقل شهر من أعلى شهر.",
                "It takes the monthly mean for every month in the station's climatology and subtracts the coldest from the warmest."],
        ana: ["زي ما تقيس الفرق بين جو الصيف وجو الشتاء في بيتك: الفرق بيقول إنت محتاج تكييف وتدفئة، ولا واحد بس.",
              "Like measuring the gap between your home's summer and winter: the gap says whether you need both cooling and heating, or just one."],
        why: ["السعة بتحدد نوع البنية والملابس والمحاصيل، وبتفرّق بين مناخ ساحلي معتدل ومناخ داخلي حاد.",
              "The amplitude sets building type, clothing and crops, and separates a mild coastal climate from a harsh inland one."] },
  run: function () {
    var rows = climFull().map(function (s) {
      var c = climOf(s).vals, ms = Object.keys(c).map(Number);
      var hi = ms[0], lo = ms[0];
      ms.forEach(function (m) { if (c[m] > c[hi]) hi = m; if (c[m] < c[lo]) lo = m; });
      return { s: s, amp: c[hi] - c[lo], hi: hi, lo: lo, hv: c[hi], lv: c[lo] };
    }).sort(function (a, b) { return b.amp - a.amp; });
    if (rows.length < 3) return { html: note(t("لا توجد محطات بمناخ شهري كامل.", "No station has a full monthly climatology.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.amp, year: mname(r.hi), color: scolor(r.s) }; }), { dec: 1, ml: 160, aria: t("سعة السنة", "Annual amplitude") }) +
        tbl([t("المحطة", "Station"), t("أحر شهر", "Warmest month"), t("أبرده", "Coldest month"), t("السعة", "Amplitude"), t("أعلى متوسط", "Highest mean"), t("أقل متوسط", "Lowest mean")],
          rows.map(function (r) { return [esc(sname(r.s)), esc(mname(r.hi)), esc(mname(r.lo)), fmt(r.amp, 1), fmt(r.hv, 1), fmt(r.lv, 1)]; })),
      f: "amplitude(s) = max(monthly mean) − min(monthly mean)\n" +
         rows.slice(0, 3).map(function (r) { return "amplitude(" + sname(r.s) + ") = " + fmt(r.hv, 1) + " − " + fmt(r.lv, 1) + " = " + fmt(r.amp, 1) + " °C"; }).join("\n"),
      as: t("المناخ الشهري محسوب لفترة 1991–2020، أو آخر 30 سنة للمحطة لو تغطية الفترة أقل من 15 سنة لكل شهر. خمس محطات فقط عندها 12 شهراً كاملة، فالمقارنة على الخمس دول.",
            "The monthly climatology covers 1991–2020, or the station's latest 30 years when coverage is under 15 years per month. Only five stations have all twelve months, so the comparison covers those five."),
      cn: t("السعة من " + fmt(rows[0].amp, 1) + " درجة عند " + sname(rows[0].s) + " إلى " + fmt(rows[rows.length - 1].amp, 1) + " عند " + sname(rows[rows.length - 1].s) + ". " +
            "أعلى سعة في محطة داخلية مرتفعة، وأقلها في محطة ساحلية على البحر، والفرق بينهم يقارب ضعفين. " +
            "ده معناه إن «متوسط سنوي» واحد لاتنين من المدن دي بيخفي احتياجاً مختلفاً تماماً للتبريد والتدفئة.",
            "The amplitude runs from " + fmt(rows[0].amp, 1) + " °C at " + sname(rows[0].s) + " to " + fmt(rows[rows.length - 1].amp, 1) + " at " + sname(rows[rows.length - 1].s) + ". " +
            "The widest is an inland highland station and the narrowest is on the coast, a factor of about two. " +
            "One shared “annual mean” for two such cities hides completely different cooling and heating needs.")
    };
  }
});

/* 46 */
ana({
  sec: "season",
  t: ["كام شهر في السنة فوق المتوسط؟", "How many months of the year sit above the average?"],
  s: ["عدد الأشهر التي متوسطها أعلى من متوسط السنة، وأيها.", "The months whose mean exceeds the annual mean, and which ones."],
  ex: { what: ["بيحسب متوسط السنة من المناخ الشهري، ويعد الأشهر اللي متوسطها أعلى من المتوسط ده.",
                "It averages the twelve monthly means and counts the months that sit above that average."],
        ana: ["زي ما تقول «الصيف عندنا ست شهور»: مش تعريف فلكي، لكنه وصف دقيق للي بيحصل.",
              "Like saying “summer here lasts six months”: not an astronomical definition, but an accurate description of what happens."],
        why: ["طول الفترة الحارة بيحدد مدة الحمل على الكهرباء والمياه والمحاصيل، مش أقصى قيمة في يوم.",
              "The length of the warm period sets how long the load on power, water and crops lasts, not the peak of a single day."] },
  run: function () {
    var rows = climFull().map(function (s) {
      var c = climOf(s).vals, ms = Object.keys(c).map(Number);
      var m = mean(ms.map(function (k) { return c[k]; }));
      var above = ms.filter(function (k) { return c[k] > m; });
      return { s: s, m: m, above: above, n: above.length };
    }).sort(function (a, b) { return b.n - a.n; });
    if (rows.length < 3) return { html: note(t("لا توجد محطات بمناخ شهري كامل.", "No station has a full monthly climatology.")) };
    return {
      html: tbl([t("المحطة", "Station"), t("متوسط السنة", "Annual mean"), t("أشهر فوق المتوسط", "Months above"), t("العدد", "Count"), t("الأشهر", "Months")],
        rows.map(function (r) { return [esc(sname(r.s)), fmt(r.m, 1), String(r.n), pct(r.n / 12 * 100, 0), esc(r.above.map(mname).join("، "))]; })) +
        figs(rows.map(function (r) { return [esc(sname(r.s)), String(r.n) + " / 12", t("شهر", "months"), pct(r.n / 12 * 100, 0)]; })),
      f: "annual mean = Σ monthly means ÷ 12\nmonths above = count of months with mean > annual mean\n" +
         rows.slice(0, 3).map(function (r) { return sname(r.s) + ": " + r.n + " of 12 (" + fmt(r.n / 12 * 100, 1) + "%)"; }).join("\n"),
      as: t("المناخ الشهري متوسط 1991–2020 أو آخر 30 سنة، فالقمة والعدد بيخصان الفترة دي ومش سنة بعينها. المحطات اللي عندها أقل من 12 شهراً مش داخلة.",
            "The climatology is the 1991–2020 mean or the latest 30 years, so the count belongs to that period rather than to any single year. Stations with fewer than twelve months are excluded."),
      cn: t("عدد الأشهر فوق المتوسط من " + rows[rows.length - 1].n + " إلى " + rows[0].n + " من 12. " +
            "في المحطات الداخلية الفترة الحارة بتاخد حوالي نص السنة، وفي الساحلية أقل. " +
            "ده بيقول إن مدة الحمل الحر بتختلف بين المدن بنفس قدر اختلاف شدته.",
            "The number of months above the average runs from " + rows[rows.length - 1].n + " to " + rows[0].n + " out of twelve. " +
            "Inland stations keep roughly half the year warm while coastal ones keep less. " +
            "The duration of the heat load differs between cities by as much as its intensity.")
    };
  }
});

/* 47 */
ana({
  sec: "season",
  t: ["الفارق بين الصيف والشتاء في آخر سنة", "The summer-to-winter gap in the latest year"],
  s: ["متوسط الصيف ناقص متوسط الشتاء، لكل محطة عندها الاثنان.", "Summer mean minus winter mean, for every station that has both."],
  ex: { what: ["بياخد متوسط يونيو–أغسطس ومتوسط ديسمبر–فبراير من نفس السنة ويطرح الثاني من الأول.",
                "It takes the June–August mean and the December–February mean from the same year and subtracts the second from the first."],
        ana: ["زي ما تقارن فاتورة كهرباء أغسطس بفاتورة يناير: الفرق بيقول إنت في مناخ محتاج الاتنين ولا واحد.",
              "Like comparing your August electricity bill with January's: the gap says whether your climate needs both extremes."],
        why: ["الفارق هو المسافة اللي لازم البنية والمحاصيل تتحملها مرتين في السنة.",
              "The gap is the distance buildings and crops must absorb twice a year."] },
  run: function () {
    var rows = SC.map(function (s) {
      var a = serOf("TSUM", s), b = serOf("TWIN", s);
      var common = Object.keys(a).map(Number).filter(function (y) { return b[y] !== undefined; });
      if (!common.length) return null;
      var y = Math.max.apply(null, common);
      return { s: s, y: y, sum: a[y], win: b[y], gap: a[y] - b[y] };
    }).filter(function (r) { return r; }).sort(function (p, q) { return q.gap - p.gap; });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.gap, year: r.y, color: scolor(r.s) }; }), { dec: 1, ml: 160, aria: t("فارق الصيف والشتاء", "Summer-winter gap") }) +
        tbl([t("المحطة", "Station"), t("الصيف", "Summer"), t("الشتاء", "Winter"), t("الفارق", "Gap"), t("السنة", "Year")],
          rows.map(function (r) { return [esc(sname(r.s)), fmt(r.sum, 1), fmt(r.win, 1), fmt(r.gap, 1), nd(String(r.y))]; })),
      f: "gap(s) = TSUM(s, y) − TWIN(s, y)\n" + rows.slice(0, 3).map(function (r) { return "gap(" + sname(r.s) + ", " + r.y + ") = " + fmt(r.sum, 1) + " − " + fmt(r.win, 1) + " = " + fmt(r.gap, 1) + " °C"; }).join("\n"),
      as: t("الصيف والشتاء من نفس السنة، لكن السنة تختلف بين المحطات. الشتاء يحتاج ديسمبر ويناير وفبراير كلهم، فسنوات كثيرة بتسقط من الحساب.",
            "Summer and winter come from the same year, but the year differs between stations. Winter needs December, January and February together, so many years drop out."),
      cn: t("الفارق من " + fmt(rows[0].gap, 1) + " درجة عند " + sname(rows[0].s) + " إلى " + fmt(rows[rows.length - 1].gap, 1) + " عند " + sname(rows[rows.length - 1].s) + ". " +
            "المحطات الساحلية بتضيّق الفارق لأن البحر بيدفّي الشتاء ويبرّد الصيف، والداخلية بتوسّعه. " +
            "ده يفسر ليه متوسط سنوي واحد مش كفاية لتخطيط التبريد والتدفئة في المنطقة.",
            "The gap runs from " + fmt(rows[0].gap, 1) + " °C at " + sname(rows[0].s) + " to " + fmt(rows[rows.length - 1].gap, 1) + " at " + sname(rows[rows.length - 1].s) + ". " +
            "Coastal stations narrow the gap because the sea warms winter and cools summer; inland ones widen it. " +
            "That is why one annual mean cannot plan cooling and heating across the region.")
    };
  }
});

/* 48 */
ana({
  sec: "season",
  t: ["الصيف بيسخن أسرع من الشتاء في أي مدينة؟", "In which city is summer warming faster than winter?"],
  s: ["معدل الصيف ومعدل الشتاء لكل محطة، وعدد المحطات التي يسبق فيها الصيف.", "The summer rate and winter rate at each station, and how many have summer ahead."],
  ex: { what: ["بيحسب معدل تغير متوسط الصيف ومعدل تغير متوسط الشتاء لكل محطة، ويقارن الرقمين في كل واحدة.",
                "It fits a rate to the summer mean and to the winter mean at each station and compares the two at each."],
        ana: ["زي ما تلاحظ إن الحرّ بقى يبدأ بدري ويخلص متأخر: الصيف بيكسب من الطرفين، والشتاء بيخسر.",
              "Like noticing heat now starts early and ends late: summer gains at both ends and winter loses."],
        why: ["لو الصيف أسرع، ذروة الحمل على الكهرباء والمياه بتزيد أسرع من أي حساب مبني على المتوسط السنوي.",
              "If summer is faster, the peak load on power and water grows faster than any estimate from the annual mean."] },
  run: function () {
    var rows = SC.map(function (s) {
      var a = trend("TSUM", s), b = trend("TWIN", s);
      if (!a.ok || !b.ok) return null;
      return { s: s, a: a, b: b, d: a.perDecade - b.perDecade };
    }).filter(function (r) { return r; }).sort(function (p, q) { return q.d - p.d; });
    if (rows.length < 3) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    var ahead = rows.filter(function (r) { return r.d > 0; }).length;
    return {
      html: tbl([t("المحطة", "Station"), t("معدل الصيف", "Summer rate"), t("معدل الشتاء", "Winter rate"), t("الفرق", "Gap"), t("سنوات الصيف", "Summer years"), t("سنوات الشتاء", "Winter years")],
        rows.map(function (r) { return [esc(sname(r.s)), sgn(r.a.perDecade, 2), sgn(r.b.perDecade, 2), sgn(r.d, 2), String(r.a.n), String(r.b.n)]; })) +
        figs([
          [t("محطات الصيف أسرع فيها", "Stations with summer faster"), String(ahead), "/ " + rows.length, ""],
          [t("متوسط الفرق", "Mean gap"), sgn(mean(rows.map(function (r) { return r.d; })), 2), t("°م/عقد", "°C/decade"), ""]
        ]),
      f: "gap(s) = slope(TSUM) × 10 − slope(TWIN) × 10\n" +
         rows.slice(0, 3).map(function (r) { return "gap(" + sname(r.s) + ") = " + fmt(r.a.perDecade, 2) + " − " + fmt(r.b.perDecade, 2) + " = " + fmt(r.d, 2); }).join("\n"),
      as: t("معدلان على فترتين مختلفتين لنفس المحطة، والشتاء يحتاج ثلاثة أشهر كاملة فسنواته أقل. الفرق مش اختبار دلالة، خصوصاً في المحطات اللي عندها 15 سنة.",
            "The two rates cover different spans at the same station, and winter needs three complete months so it has fewer years. The gap is not a significance test, especially at stations with 15 years."),
      cn: t("الصيف أسرع من الشتاء في " + ahead + " محطة من " + rows.length + ". " +
            "أكبر فرق عند " + sname(rows[0].s) + " (" + sgn(rows[0].d, 2) + "°م/عقد)، وأصغر فرق عند " + sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].d, 2) + "). " +
            "المدن اللي صيفها أسرع هي اللي هتحتاج أول استثمار في التبريد، حتى لو متوسطها السنوي مش الأعلى.",
            "Summer is faster than winter at " + ahead + " of " + rows.length + " stations. " +
            "The widest gap is " + sname(rows[0].s) + " (" + sgn(rows[0].d, 2) + " °C/decade) and the narrowest is " + sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].d, 2) + "). " +
            "Cities whose summer is faster are the first that need cooling investment, even when their annual mean is not the highest.")
    };
  }
});

/* 49 */
ana({
  sec: "season",
  t: ["سعة السنة وسعة اليوم: نفس الشيء؟", "The year's swing and the day's swing: the same thing?"],
  s: ["علاقة سعة المناخ السنوية بالمدى اليومي بين النهار والليل.", "The link between the annual amplitude and the day-to-night range."],
  ex: { what: ["بيقارن سعة السنة (أحر شهر ناقص أبرد شهر) بالمدى اليومي (أعلى حرارة ناقص أدنى حرارة) في نفس المحطات.",
                "It compares the annual amplitude (warmest month minus coldest) with the diurnal range (daily maximum minus minimum) at the same stations."],
        ana: ["زي ما تلاحظ إن البيت اللي بيسخن بسرعة في الصبح بيبرد بسرعة بالليل: نفس السبب — قلة الرطوبة والغطاء.",
              "Like noticing a house that heats fast in the morning also cools fast at night: the same cause, low humidity and little cover."],
        why: ["لو الاثنان بيتحركوا مع بعض، فمحطة واحدة بتقيس خاصية واحدة للمناخ مش خاصيتين، وده يقلل عدد المحطات اللازمة للوصف.",
              "If the two move together, one station measures a single property of the climate rather than two, which reduces the stations needed to describe it."] },
  run: function () {
    var pts = [], rows = [];
    climFull().forEach(function (s) {
      var c = climOf(s).vals, ms = Object.keys(c).map(Number);
      var amp = Math.max.apply(null, ms.map(function (m) { return c[m]; })) - Math.min.apply(null, ms.map(function (m) { return c[m]; }));
      var L = latest("DTR", s);
      if (!L) return;
      pts.push([amp, L.v]);
      rows.push([esc(sname(s)), fmt(amp, 1), fmt(L.v, 1), nd(String(L.y))]);
    });
    if (pts.length < 3) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    var r = pearson(pts);
    return {
      html: svgScatter(pts, { aria: t("السعة مقابل المدى اليومي", "Amplitude against diurnal range") }) +
        tbl([t("المحطة", "Station"), t("سعة السنة", "Annual amplitude"), t("المدى اليومي", "Diurnal range"), t("سنة المدى", "Range year")], rows),
      f: "r = Pearson correlation between annual amplitude and latest DTR over " + pts.length + " stations = " + (r === null ? "—" : fmt(r, 3)),
      as: t("خمس محطات فقط عندها مناخ شهري كامل، فأي معامل ارتباط على خمس نقاط غير مستقر. المدى اليومي مأخوذ من آخر سنة متاحة لكل محطة، وهي سنين مختلفة.",
            "Only five stations have a full monthly climatology, so a correlation on five points is unstable. The diurnal range comes from each station's latest available year, and those years differ."),
      cn: t("الارتباط " + (r === null ? "—" : fmt(r, 2)) + " على " + pts.length + " محطات: " +
            (r !== null && r > 0.6 ? "المحطات اللي سنتها واسعة هي نفسها اللي نهارها وليلها متباعدين، فالاثنان بيقيسوا نفس الخاصية تقريباً." :
             r !== null && r < -0.6 ? "العلاقة عكسية، فالمحطات اللي سنتها واسعة مداها اليومي ضيق." :
             "العلاقة ضعيفة، فالاثنان بيقيسوا حاجتين مختلفتين.") +
            " العدد الصغير مش كفاية للحكم القاطع، والقيمة معروضة كإشارة مش كقانون.",
            "The correlation is " + (r === null ? "—" : fmt(r, 2)) + " across " + pts.length + " stations: " +
            (r !== null && r > 0.6 ? "stations with a wide year are the same ones whose day and night are far apart, so the two measures capture roughly one property." :
             r !== null && r < -0.6 ? "the relation is inverse, so stations with a wide year have a narrow daily range." :
             "the relation is weak, so the two measure different things.") +
            " Five points cannot settle it; the value is shown as a signal, not a rule.")
    };
  }
});
