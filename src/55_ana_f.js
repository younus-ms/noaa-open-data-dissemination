/* ============================================================================
   الجزء 5و: قسم جديد — التطرف والعتبات (98–106)
   ========================================================================== */
sec("extremes", "التطرف والعتبات", "Extremes and thresholds");

/* 98 */
ana({
  sec: "extremes",
  t: ["نص السنة فوق 35 درجة في أي مدينة؟", "In which city is half the year above 35 °C?"],
  s: ["أيام 35° كنسبة من 365 يوماً، لكل محطة في آخر سنة.", "35 °C days as a share of 365, per station in its latest year."],
  ex: { what: ["بيقسم عدد أيام 35° في آخر سنة مكتملة على 365، ويحوّله لنسبة لكل محطة.",
                "It divides the 35 °C day count in the latest complete year by 365 to give a share for each station."],
        ana: ["زي ما تقول «الصيف عندنا نص السنة»: النسبة بتوصف حجم الفترة اللي بيتعامل فيها الناس مع الحرّ.",
              "Like saying “summer here is half the year”: the share describes how much of the year people spend in heat."],
        why: ["النسبة هي اللي بتحول الرقم لخطة: ساعات تبريد، أيام دراسة، جدول عمل خارجي.",
              "The share is what turns a number into a plan: cooling hours, school days, outdoor work schedules."] },
  run: function () {
    var rows = rankAt("HOT35", 9999).map(function (r) { return { s: r.sid, y: r.y, v: r.v, sh: r.v / 365 * 100 }; })
      .filter(function (r) { return r.v > 0; }).sort(function (a, b) { return b.sh - a.sh; });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.sh, year: r.y, color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("نسبة السنة فوق 35", "Share of year above 35") }),
      f: "share = HOT35 ÷ 365 × 100\n" +
         rows.slice(0, 3).map(function (r) { return "share(" + sname(r.s) + ", " + r.y + ") = " + fmt(r.v, 0) + " ÷ 365 × 100 = " + fmt(r.sh, 1) + "%"; }).join("\n"),
      as: t("السنة تختلف بين المحطات (مذكورة مع كل عمود)، والقسمة على 365 لكل السنوات حتى تكون المقارنة واحدة. المحطات بصفر أيام 35° مش في الرسم.",
            "The year differs between stations (shown on each bar), and the divisor is 365 for every year so the comparison is consistent. Stations with zero 35 °C days are not drawn."),
      cn: t("أعلى نسبة عند " + sname(rows[0].s) + " (" + pct(rows[0].sh, 1) + " من السنة في " + rows[0].y + ")، وأقل نسبة بين المحطات اللي عندها أيام حرّ عند " + sname(rows[rows.length - 1].s) +
            " (" + pct(rows[rows.length - 1].sh, 1) + "). " +
            "في المحطات العليا الحرّ مش حدث صيفي، لكن حالة نصف السنة، وده بيغيّر شكل التخطيط كله.",
            "The highest share is " + sname(rows[0].s) + " (" + pct(rows[0].sh, 1) + " of the year in " + rows[0].y + ") and the lowest among stations with any hot days is " + sname(rows[rows.length - 1].s) +
            " (" + pct(rows[rows.length - 1].sh, 1) + "). " +
            "At the top stations heat is not a summer event but half the year, which changes the shape of planning entirely.")
    };
  }
});

/* 99 */
ana({
  sec: "extremes",
  t: ["أيام الحرّ متجمعة في كام سنة؟", "How concentrated are the hot days in a few years?"],
  s: ["نصيب أكبر خمس سنوات من مجموع أيام 35° في السجل كله.", "The top five years' share of all 35 °C days in the whole record."],
  ex: { what: ["بيجمع كل أيام 35° في السجل، ويحسب نصيب أكبر خمس سنوات منها.",
                "It sums every 35 °C day in the record and computes the share held by the five largest years."],
        ana: ["زي ما تلاقي أغلب مشاويرك في السنة حصلت في خمس أسابيع: التركيز بيقول إن المشكلة مش موزعة، لكنها بتتركز في أوقات معينة.",
              "Like finding most of your year's trips happened in five weeks: concentration says the problem is not spread evenly but clustered."],
        why: ["لو الحرّ متجمع في سنوات قليلة، فالسنة العادية مش هي اللي بتحط الاختبار على الشبكة، والشاذة هي اللي بتحطه.",
              "If heat clusters in a few years, the average year does not test the grid; the outlier year does."] },
  run: function () {
    var c = "62366099999", o = serOf("HOT35", c), ys = Object.keys(o).map(Number);
    if (ys.length < 20) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var tot = 0; ys.forEach(function (y) { tot += o[y]; });
    var sorted = ys.slice().sort(function (a, b) { return o[b] - o[a]; });
    var top5 = sorted.slice(0, 5), s5 = 0;
    top5.forEach(function (y) { s5 += o[y]; });
    var top10 = sorted.slice(0, 10), s10 = 0;
    top10.forEach(function (y) { s10 += o[y]; });
    return {
      html: figs([
        [t("مجموع أيام 35° في السجل", "Total 35 °C days"), fmt(tot, 0), t("يوماً", "days"), nd(String(ys.length)) + " " + t("سنة", "years")],
        [t("نصيب أكبر 5 سنوات", "Top five years' share"), pct(s5 / tot * 100, 1), "", top5.map(function (y) { return y; }).join("، ")],
        [t("نصيب أكبر 10 سنوات", "Top ten years' share"), pct(s10 / tot * 100, 1), "", nd(String(top10.length)) + " " + t("سنة", "years")],
        [t("نصيب باقي السنوات", "Rest of the record"), pct((tot - s10) / tot * 100, 1), "", nd(String(ys.length - 10)) + " " + t("سنة", "years")]
      ]),
      f: "share = Σ HOT35(top 5 years) ÷ Σ HOT35(all years) × 100\n= " + fmt(s5, 0) + " ÷ " + fmt(tot, 0) + " × 100 = " + fmt(s5 / tot * 100, 1) + "%",
      as: t("الحساب على سجل القاهرة فقط، لأنها أطول سجل مكتمل. مجموع الأيام بيخص السنوات اللي فيها 300 يوم قياس صالح، فالسجل مش متصل سنة بسنة.",
            "The calculation uses Cairo only, its record being the longest complete one. The total covers years with 300 valid measurement days, so the record is not continuous."),
      cn: t("أكبر خمس سنوات فيها " + pct(s5 / tot * 100, 1) + " من كل أيام 35° في " + ys.length + " سنة، وأكبر عشر سنوات فيها " + pct(s10 / tot * 100, 1) + ". " +
            "ده يعني إن الحمل الحر مش موزع بالتساوي: سنوات قليلة بتحدد أقصى ضغط على الشبكة والصحة، والتخطيط على المتوسط بيفوّتها.",
            "The five largest years hold " + pct(s5 / tot * 100, 1) + " of all 35 °C days across " + ys.length + " years, and the ten largest hold " + pct(s10 / tot * 100, 1) + ". " +
            "The heat load is not spread evenly: a handful of years set the peak pressure on the grid and on health, and planning on the mean misses them.")
    };
  }
});

/* 100 */
ana({
  sec: "extremes",
  t: ["كل درجة في المتوسط بتجيب كام يوم حرّ؟", "How many hot days does each degree of mean buy?"],
  s: ["علاقة المتوسط السنوي بعدد أيام 35° بين المحطات.", "The relation between the annual mean and the 35 °C day count across stations."],
  ex: { what: ["بيربط متوسط الحرارة السنوي لآخر سنة في كل محطة بعدد أيام 35° في نفس السنة، ويحسب ميل الخط.",
                "It pairs each station's latest annual mean with its 35 °C day count in the same year and fits a line."],
        ana: ["زي ما تلاحظ إن كل درجة زيادة في حرارة الأوضة بتخليك تشغّل التكييف أيام أكتر: العلاقة بين الرقمين ليها ميل.",
              "Like noticing each extra degree in a room makes you run the air conditioner more days: the two numbers have a slope."],
        why: ["الميل بيسمح بتقدير أثر درجة واحدة إضافية على العدّاد، وده أسهل في التواصل من قائمة أرقام.",
              "The slope lets you estimate the effect of one extra degree on the count, which communicates better than a list of numbers."] },
  run: function () {
    var pts = [], rows = [];
    SC.forEach(function (s) {
      var t1 = latest("TMEAN", s), h1 = latest("HOT35", s);
      if (!t1 || !h1) return;
      var hv = val("HOT35", s, t1.y);
      if (hv === null) return;
      pts.push([t1.v, hv]);
      rows.push([esc(sname(s)), fmt(t1.v, 1), fmt(hv, 0), nd(String(t1.y))]);
    });
    if (pts.length < 5) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var b = (n * sxy - sx * sy) / (n * sxx - sx * sx), a = (sy - b * sx) / n;
    var r = pearson(pts);
    return {
      html: svgScatter(pts, { aria: t("المتوسط مقابل أيام الحرّ", "Mean against hot days") }) +
        tbl([t("المحطة", "Station"), t("المتوسط", "Mean"), t("أيام 35°", "Days ≥35"), t("السنة", "Year")], rows),
      f: "days ≈ a + b × mean, fitted over " + n + " stations\nb = " + fmt(b, 2) + " days per °C\na = " + fmt(a, 1) + "\nr = " + (r === null ? "—" : fmt(r, 3)),
      as: t("العلاقة بين محطات في سنة واحدة لكل محطة، مش داخل المحطة عبر الزمن. الميل بيوصف اختلاف المكان، ومش تنبؤاً بما يحصل لو ارتفع متوسط محطة واحدة.",
            "The relation is between stations in one year each, not within a station over time. The slope describes differences between places, not a forecast for a single station's warming."),
      cn: t("الميل " + fmt(b, 1) + " يوم لكل درجة، والارتباط " + (r === null ? "—" : fmt(r, 2)) + ". " +
            "يعني في هذه المحطات، المدينة اللي متوسطها أعلى بدرجة عندها في المتوسط حوالي " + fmt(b, 0) + " يوم حرّ أكتر في السنة. " +
            "الرقم بيوصف اختلاف المكان، ومينفعش يتقرأ كتنبؤ: محطة واحدة بتسخن مش بالضرورة هتتحرك على نفس الخط.",
            "The slope is " + fmt(b, 1) + " days per degree with a correlation of " + (r === null ? "—" : fmt(r, 2)) + ". " +
            "Across these stations, a city one degree warmer has on average about " + fmt(b, 0) + " more hot days a year. " +
            "That describes differences between places and cannot be read as a forecast: a single warming station does not have to move along this line.")
    };
  }
});

/* 101 */
ana({
  sec: "extremes",
  t: ["الليالي الحارة: قد إيه منها في القمة؟", "Warm nights: how much of them sit at the top?"],
  s: ["نسبة الليالي 25° إلى الليالي 20° في آخر سنة.", "The share of 25 °C nights in 20 °C nights, latest year."],
  ex: { what: ["بيقسم عدد الليالي التي لا تقل عن 25° على عدد الليالي التي لا تقل عن 20° في نفس السنة.",
                "It divides the count of nights at or above 25 °C by the count at or above 20 °C in the same year."],
        ana: ["زي ما تفرّق بين ليلة دافية وليلة مش قادر تنام فيها: الاتنين فوق العشرين، لكن واحدة بس بتوجع.",
              "Like telling a mild night from one you cannot sleep through: both are above twenty, but only one hurts."],
        why: ["النسبة بتقول إن الليالي الحارة بقت أعمق مش بس أكتر، وده اللي بيرفع الوفيات في موجات الحر.",
              "The share says warm nights have become deeper, not just more frequent, which is what raises deaths in heat waves."] },
  run: function () {
    var rows = [];
    SC.forEach(function (s) {
      var a = serOf("TROP20", s), b = serOf("TROP25", s);
      var ys = Object.keys(a).map(Number).filter(function (y) { return b[y] !== undefined; });
      if (!ys.length) return;
      var y = Math.max.apply(null, ys);
      if (!a[y]) return;
      rows.push({ s: s, y: y, a: a[y], b: b[y], sh: b[y] / a[y] * 100 });
    });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (p, q) { return q.sh - p.sh; });
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.sh, year: r.y, color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("نسبة 25 إلى 20", "25 to 20 share") }),
      f: "share = TROP25 ÷ TROP20 × 100 in the same year\n" +
         rows.slice(0, 3).map(function (r) { return "share(" + sname(r.s) + ", " + r.y + ") = " + fmt(r.b, 0) + " ÷ " + fmt(r.a, 0) + " × 100 = " + fmt(r.sh, 1) + "%"; }).join("\n"),
      as: t("العدّان يحتاجان 300 ليلة قياس صالح، والسنوات مختلفة بين المحطات. المحطة اللي عدد ليالي 20° فيها صفر مش داخلة.",
            "Both counts need 300 valid nights, and the years differ between stations. A station with zero 20 °C nights is excluded."),
      cn: t("النسبة من " + pct(rows[rows.length - 1].sh, 1) + " إلى " + pct(rows[0].sh, 1) + ". " +
            "في المحطات العليا أغلب الليالي الدافية بتوصل 25°، فالحرارة مش بس بتمنع البرودة، لكنها بتفضل عالية لآخر الليل. " +
            "ده النوع اللي بيأثر على القلب وكبار السن أكتر من حرارة النهار.",
            "The share runs from " + pct(rows[rows.length - 1].sh, 1) + " to " + pct(rows[0].sh, 1) + ". " +
            "At the top stations most mild nights reach 25 °C, so the air does not merely stop cooling, it stays high until morning. " +
            "That is the kind that affects the heart and older people more than daytime heat.")
    };
  }
});

/* 102 */
ana({
  sec: "extremes",
  t: ["القاهرة: كسر في سلسلة أيام الحرّ", "Cairo: a break in the hot-day series"],
  s: ["متوسط أيام 35° قبل 1980 وبعدها.", "The mean of 35 °C days before 1980 and after."],
  ex: { what: ["بيقسم سجل أيام 35° إلى فترتين عند 1980، ويحسب متوسط كل فترة، والفرق بينهما.",
                "It splits the 35 °C series at 1980, averages each period and takes the difference."],
        ana: ["زي ما تلاحظ إن نمط مصاريفك اتغير من سنة معينة: مش زيادة تدريجية، لكن مستوى جديد.",
              "Like noticing your spending pattern changed from one year: not a gradual rise, but a new level."],
        why: ["لو الكسر حقيقي، فالمعدل الخطي على السلسلة كلها بيوصف متوسط مرحلتين مختلفتين، وده بيضلل التخطيط.",
              "If the break is real, a straight line over the whole series describes the average of two regimes, which misleads planning."] },
  run: function () {
    var o = serOf("HOT35", "62366099999"), ys = Object.keys(o).map(Number);
    if (ys.length < 30) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var before = ys.filter(function (y) { return y < 1980; }), after = ys.filter(function (y) { return y >= 1980; });
    if (before.length < 10 || after.length < 10) return { html: note(t("لا توجد سنوات كافية على طرفي 1980.", "Not enough years on both sides of 1980.")) };
    var mb = mean(before.map(function (y) { return o[y]; })), ma = mean(after.map(function (y) { return o[y]; }));
    return {
      html: figs([
        [t("قبل 1980", "Before 1980"), fmt(mb, 1), t("يوم/سنة", "days/year"), nd(String(before.length)) + " " + t("سنة", "years")],
        [t("من 1980", "From 1980"), fmt(ma, 1), t("يوم/سنة", "days/year"), nd(String(after.length)) + " " + t("سنة", "years")],
        [t("الفرق", "Difference"), sgn(ma - mb, 1), t("يوم", "days"), pct((ma - mb) / mb * 100, 0)]
      ]),
      f: "mean(before) = Σ HOT35(y < 1980) ÷ " + before.length + " = " + fmt(mb, 2) + "\n" +
         "mean(after) = Σ HOT35(y ≥ 1980) ÷ " + after.length + " = " + fmt(ma, 2) + "\n" +
         "difference = " + fmt(ma, 2) + " − " + fmt(mb, 2) + " = " + fmt(ma - mb, 2) + " days",
      as: t("سنة 1980 اختيرت لأنها منتصف السجل تقريباً، ومش نتيجة اختبار تغير مفصل. الكسر المعروض وصفي، وأي اختبار حقيقي يحتاج تحليلاً إحصائياً منفصلاً.",
            "1980 is chosen because it sits near the middle of the record, not from a formal change-point test. The break shown is descriptive, and a real test would need separate statistics."),
      cn: t("متوسط أيام 35° كان " + fmt(mb, 1) + " يوماً قبل 1980 وبقى " + fmt(ma, 1) + " بعدها، أي " + sgn(ma - mb, 1) + " يوماً (" + pct((ma - mb) / mb * 100, 0) + "). " +
            "المستوى اتغير مش الخط فقط: المعدل الخطي على السلسلة كلها بيخلط فترتين، والقراءة الصحيحة هي المقارنة بين المستويين.",
            "The mean was " + fmt(mb, 1) + " days before 1980 and " + fmt(ma, 1) + " after, a change of " + sgn(ma - mb, 1) + " days (" + pct((ma - mb) / mb * 100, 0) + "). " +
            "The level changed, not just the line: a single slope over the whole series mixes two periods, and the honest reading is the comparison of levels.")
    };
  }
});

/* 103 */
ana({
  sec: "extremes",
  t: ["إمتى عدّت كل محطة 100 يوم حرّ؟", "When did each station pass 100 hot days?"],
  s: ["أول سنة وصل فيها عدد أيام 35° إلى 100، وكم سنة بعدها.", "The first year the 35 °C count reached 100, and the years since."],
  ex: { what: ["بيدور في سلسلة كل محطة على أول سنة وصل عدد أيام 35° فيها إلى 100 أو أكثر، ويحسب كم سنة مرت.",
                "It scans each station's series for the first year the 35 °C count reached 100 or more and counts the years since."],
        ana: ["زي ما تحدد أول سنة وصلت فيها لهدف معين: التاريخ بيقول السرعة، وعدد السنين اللي بعده بيقول الاستمرار.",
              "Like pinning the first year you hit a target: the date shows speed, the years since show persistence."],
        why: ["المحطة اللي عدّت 100 يوم من زمان مختلفة عن اللي عدّتها السنة دي، حتى لو الرقم النهائي واحد.",
              "A station that passed 100 days long ago differs from one that passed it this year, even if the final number matches."] },
  run: function () {
    var rows = [];
    SC.forEach(function (s) {
      var o = serOf("HOT35", s), ys = Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
      var hit = ys.filter(function (y) { return o[y] >= 100; });
      if (!hit.length) return;
      rows.push({ s: s, y: hit[0], last: ys[ys.length - 1], n: ys.length, yearsSince: ys[ys.length - 1] - hit[0] });
    });
    if (rows.length < 2) return { html: note(t("لا توجد محطة وصلت 100 يوم.", "No station reached 100 days.")) };
    rows.sort(function (a, b) { return a.y - b.y; });
    return {
      html: tbl([t("المحطة", "Station"), t("أول سنة ≥100", "First year ≥100"), t("آخر سنة", "Last year"), t("سنوات بعدها", "Years since"), t("سنوات بقيمة", "Years with a value")],
        rows.map(function (r) { return [esc(sname(r.s)), nd(String(r.y)), nd(String(r.last)), String(r.yearsSince), String(r.n)]; })) +
        figs([[t("محطات عدّت 100", "Stations past 100"), String(rows.length), t("محطة", "stations"), t("من " + SC.length, "of " + SC.length)]]),
      f: "first(s) = min year with HOT35(y) ≥ 100\n" + rows.slice(0, 3).map(function (r) { return "first(" + sname(r.s) + ") = " + r.y; }).join("\n"),
      as: t("العتبة 100 يوم اختيار توضيحي، وليست حداً منشوراً من NOAA. المحطات اللي سجلها مش بيوصل للعتبة أصلاً مش في الجدول.",
            "The 100-day threshold is an illustrative choice, not a NOAA published limit. Stations whose record never approaches it are not in the table."),
      cn: t("أول محطة عدّت 100 يوم كانت " + sname(rows[0].s) + " في " + rows[0].y + "، وأحدث محطة عدّتها " + sname(rows[rows.length - 1].s) + " في " + rows[rows.length - 1].y + ". " +
            "الفرق بين التاريخين بيقول إن العبور مش حدث واحد في المنطقة، لكنه بيمتد على عقود، وده بيصعّب تحديد «سنة البداية» لأي سياسة.",
            "The first station past 100 days was " + sname(rows[0].s) + " in " + rows[0].y + " and the most recent was " + sname(rows[rows.length - 1].s) + " in " + rows[rows.length - 1].y + ". " +
            "The distance between the two dates shows the crossing is not one regional event but spans decades, which makes a single “start year” for policy hard to fix.")
    };
  }
});

/* 104 */
ana({
  sec: "extremes",
  t: ["محطات مالهاش أي يوم 40 درجة", "Stations with no 40 °C day at all"],
  s: ["المحطات التي لم تسجل أيام 40° في آخر سنة، مع عدد أيام 35° عندها.", "Stations with no 40 °C days in their latest year, with their 35 °C count."],
  ex: { what: ["بيطلع المحطات اللي عدد أيام 40° عندها صفر في آخر سنة مكتملة، ويعرض عدد أيام 35° في نفس السنة للمقارنة.",
                "It lists stations with zero 40 °C days in their latest complete year and shows their 35 °C count for comparison."],
        ana: ["زي ما تلاقي مدن على البحر ما شافتش الحرّ القاتل رغم إن صيفها حار: القرب من المية بيسقف الحرارة.",
              "Like finding coastal cities that never saw lethal heat although their summer is hot: proximity to water caps the temperature."],
        why: ["غياب 40° مش معناه غياب الخطر: مدينة عندها 160 يوم فوق 35 وصفر فوق 40 عندها مشكلة مختلفة عن مدينة عندها 20 يوم فوق 40.",
              "The absence of 40 °C is not the absence of risk: a city with 160 days above 35 and none above 40 has a different problem from one with 20 days above 40."] },
  run: function () {
    var rows = rankAt("HOT40", 9999).map(function (r) {
      var h35 = val("HOT35", r.sid, r.y);
      return { s: r.sid, y: r.y, h40: r.v, h35: h35 };
    });
    var zero = rows.filter(function (r) { return r.h40 === 0; });
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: tbl([t("المحطة", "Station"), t("أيام 40°", "Days ≥40"), t("أيام 35°", "Days ≥35"), t("السنة", "Year")],
        rows.sort(function (a, b) { return a.h40 - b.h40; }).map(function (r) { return [esc(sname(r.s)), fmt(r.h40, 0), r.h35 === null ? "—" : fmt(r.h35, 0), nd(String(r.y))]; })) +
        figs([
          [t("محطات بصفر أيام 40°", "Stations with no 40 °C day"), String(zero.length), " / " + rows.length, ""],
          [t("أعلى عدد أيام 40°", "Most 40 °C days"), fmt(rows[rows.length - 1].h40, 0), t("يوم", "days"), esc(sname(rows[rows.length - 1].s)) + " · " + rows[rows.length - 1].y]
        ]),
      f: "zero(s) = stations with HOT40 = 0 in their latest complete year\n" + zero.map(function (r) { return sname(r.s) + ": 0 days, 35 °C count " + (r.h35 === null ? "—" : fmt(r.h35, 0)); }).join("\n"),
      as: t("الصفر قيمة حقيقية في سنة مكتملة، ومش فراغ. سنة واحدة بصفر لا تنفي أن المحطة شافت 40° في سنة أخرى من سجلها.",
            "A zero is a real value in a complete year, not a gap. One year at zero does not deny that the station has seen 40 °C in another year of its record."),
      cn: t(zero.length + " محطة من " + rows.length + " بصفر أيام 40° في آخر سنة عندها. " +
            "بعضها عندها أيام 35° كثيرة، فالحرارة عندها عالية لكنها مسقوفة تحت 40. " +
            "ده يوضح إن عتبة واحدة مش كفاية لوصف الخطر، وإن المدن الساحلية بتظهر أخف مما هي عليه لو قيست بأيام 40° فقط.",
            zero.length + " of " + rows.length + " stations record no 40 °C day in their latest year. " +
            "Some of them still have many 35 °C days, so their heat is high but capped below 40. " +
            "One threshold cannot describe the hazard, and coastal cities look milder than they are when measured by 40 °C days alone.")
    };
  }
});

/* 105 */
ana({
  sec: "extremes",
  t: ["محطة واحدة فيها الصقيع والحرّ", "One station holding both frost and heat"],
  s: ["المنيا: أيام صقيع وأيام 35° في نفس السجل.", "Minya: frost days and 35 °C days in the same record."],
  ex: { what: ["بيعرض في محطة واحدة أقصى عدد أيام صقيع وأقصى عدد أيام 35°، ويقارن حجم الطرفين.",
                "At a single station it shows the maximum frost-day count and the maximum 35 °C-day count and compares the two ends."],
        ana: ["زي ما تلاقي في نفس المدينة ناس بتشتري تدفئة وناس بتشتري تكييف في نفس الشهر: المناخ الواحد فيه طرفان.",
              "Like finding people buying heaters and others buying air conditioners in the same city in the same month: one climate, two ends."],
        why: ["المحطة اللي فيها الطرفان بتختبر أي خطة بتفترض مناخاً واحداً، وبتوضح إن التصميم لازم يغطي المدى كله.",
              "A station holding both ends tests any plan that assumes a single climate and shows that design must cover the whole range."] },
  run: function () {
    var s = "EGM00062387";
    var fr = serOf("FROST", s), ht = serOf("HOT35", s);
    var fy = Object.keys(fr).map(Number), hy = Object.keys(ht).map(Number);
    if (!fy.length || !hy.length) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    var maxF = Math.max.apply(null, fy.map(function (y) { return fr[y]; }));
    var maxH = Math.max.apply(null, hy.map(function (y) { return ht[y]; }));
    var yF = fy.filter(function (y) { return fr[y] === maxF; })[0], yH = hy.filter(function (y) { return ht[y] === maxH; })[0];
    return {
      html: figs([
        [t("أكثر أيام صقيع", "Most frost days"), fmt(maxF, 0), t("يوماً", "days"), nd(String(yF))],
        [t("أكثر أيام 35°", "Most 35 °C days"), fmt(maxH, 0), t("يوماً", "days"), nd(String(yH))],
        [t("النسبة", "Ratio"), fmt(maxH / (maxF || 1), 1) + "×", "", t("حرّ مقابل صقيع", "heat against frost")],
        [t("سنوات لكل عدّاد", "Years per count"), fy.length + " / " + hy.length, "", t("صقيع / حرّ", "frost / heat")]
      ]),
      f: "max(FROST) = " + fmt(maxF, 0) + " days in " + yF + "\nmax(HOT35) = " + fmt(maxH, 0) + " days in " + yH + "\nratio = " + fmt(maxH, 0) + " ÷ " + fmt(maxF, 0) + " = " + fmt(maxH / (maxF || 1), 1),
      as: t("العدّان يحتاجان 300 يوم قياس صالح، وسنوات كل واحد مختلفة. الصقيع بيخص أدنى حرارة والحرّ بيخص أعلى حرارة، فالاتنين ممكن يحصلوا في سنة واحدة فعلاً.",
            "Both counts need 300 valid measurement days and their year sets differ. Frost concerns the daily minimum and heat the daily maximum, so both can genuinely occur in one year."),
      cn: t("المنيا وصلت " + fmt(maxH, 0) + " يوم 35° في " + yH + " و" + fmt(maxF, 0) + " يوم صقيع في " + yF + "، أي " + fmt(maxH / (maxF || 1), 1) + " ضعفاً. " +
            "المحطة دي بتخدم قراراً واحداً في مكان واحد لازم يستحمل الطرفين، وده يوضح إن «متوسط» المنطقة مش بيوصف أي محطة بعينها.",
            "Minya reached " + fmt(maxH, 0) + " days at 35 °C in " + yH + " and " + fmt(maxF, 0) + " frost days in " + yF + ", a factor of " + fmt(maxH / (maxF || 1), 1) + ". " +
            "One station serves one place whose decisions must cover both ends, which shows a regional “average” describes no single station.")
    };
  }
});

/* 106 */
ana({
  sec: "extremes",
  t: ["أشد سنة حرّ في كل سجل", "The heaviest heat year in each record"],
  s: ["السنة اللي فيها أعلى عدد أيام 35°، ومقارنتها بمتوسط السجل.", "The year with the most 35 °C days, compared with the record's mean."],
  ex: { what: ["بيدور في كل سلسلة على أعلى عدد أيام 35°، ويطلع السنة، ويقارن العدد بمتوسط السجل كله.",
                "It finds the highest 35 °C count in each series, returns its year, and compares the count with the record's mean."],
        ana: ["زي ما تفتكر أسوأ شهر في شغلك: مش المتوسط، لكن الحد الأقصى اللي اتعاملت معاه فعلاً.",
              "Like remembering your worst month at work: not the average, but the maximum you actually handled."],
        why: ["السنة الأشد هي اللي بتحدد سعة الشبكة والمخزون، والتخطيط بيتم عليها مش على المتوسط.",
              "The heaviest year sets grid capacity and reserves, and planning follows it rather than the mean."] },
  run: function () {
    var rows = SC.map(function (s) {
      var o = serOf("HOT35", s), ys = Object.keys(o).map(Number);
      if (ys.length < 10) return null;
      var mx = ys[0];
      ys.forEach(function (y) { if (o[y] > o[mx]) mx = y; });
      var m = meanOf(o);
      return { s: s, y: mx, v: o[mx], m: m, mult: m ? o[mx] / m : null };
    }).filter(function (r) { return r && r.m >= 5; }).sort(function (a, b) { return b.mult - a.mult; });
    if (rows.length < 3) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    return {
      html: tbl([t("المحطة", "Station"), t("أشد سنة", "Heaviest year"), t("أيام 35°", "Days ≥35"), t("متوسط السجل", "Record mean"), t("الضعف", "Multiple")],
        rows.map(function (r) { return [esc(sname(r.s)), nd(String(r.y)), fmt(r.v, 0), fmt(r.m, 1), r.mult === null ? "—" : fmt(r.mult, 2) + "×"]; })) +
        figs([[t("أعلى ضعف", "Highest multiple"), rows[0].mult === null ? "—" : fmt(rows[0].mult, 2) + "×", "", esc(sname(rows[0].s)) + " · " + rows[0].y]]),
      f: "heaviest(s) = argmax HOT35(s); multiple = max ÷ mean of the same series\n" +
         rows.slice(0, 3).map(function (r) { return sname(r.s) + ": " + fmt(r.v, 0) + " ÷ " + fmt(r.m, 1) + " = " + fmt(r.mult, 2); }).join("\n"),
      as: t("المحطات اللي متوسط أيام 35° عندها أقل من 5 أيام في السنة مستبعدة، لأن القسمة على متوسط صغير بتطلع نسباً مضخمة. والمحطات ذات السجل القصير بتبالغ في الضعف أكثر من الطويلة.",
            "Stations averaging fewer than 5 days at 35 °C a year are excluded, because dividing by a small mean inflates the multiple. Short records exaggerate the multiple more than long ones."),
      cn: t("أعلى ضعف عند " + sname(rows[0].s) + " (" + fmt(rows[0].mult, 2) + "× متوسطه في " + rows[0].y + ")، وأقل ضعف عند " + sname(rows[rows.length - 1].s) + " (" + fmt(rows[rows.length - 1].mult, 2) + "×). " +
            "ده بيقول إن أشد سنة في السجل بتختلف عن المتوسط بشكل كبير، وإن أي حساب سعة مبني على المتوسط هيكون أقل من الواقع في السنة الأشد.",
            "The highest multiple is " + sname(rows[0].s) + " (" + fmt(rows[0].mult, 2) + "× its own mean in " + rows[0].y + ") and the lowest is " + sname(rows[rows.length - 1].s) + " (" + fmt(rows[rows.length - 1].mult, 2) + "×). " +
            "The heaviest year sits far from the average, so any capacity estimate built on the mean will fall short in that year.")
    };
  }
});
