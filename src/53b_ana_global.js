/* ============================================================================
   الجزء 5د-1: تحليلات الكربون والحرارة الإضافية (61–68)
   ========================================================================== */
function co2Inc() {
  var ys = co2Years(), out = [];
  for (var i = 1; i < ys.length; i++) {
    if (ys[i] - ys[i - 1] === 1) out.push({ y: ys[i], d: co2val(ys[i]) - co2val(ys[i - 1]) });
  }
  return out;
}
function decMeanCO2(d0) {
  var ys = co2Years().filter(function (y) { return y >= d0 && y < d0 + 10; });
  if (!ys.length) return null;
  return mean(ys.map(co2val));
}
function gtDecade(d0) {
  var ys = gtYears().filter(function (y) { return y >= d0 && y < d0 + 10; });
  if (ys.length < 5) return null;
  return { v: mean(ys.map(gtval)), n: ys.length };
}
function gtSlope(y0, y1) {
  var pts = gtYears().filter(function (y) { return y >= y0 && y <= y1; }).map(function (y) { return [y, gtval(y)]; });
  if (pts.length < 10) return null;
  var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
  pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
  return { rate: (n * sxy - sx * sy) / (n * sxx - sx * sx) * 10, n: n, y0: pts[0][0], y1: pts[n - 1][0] };
}

/* 61 */
ana({
  sec: "global",
  t: ["الكربون: كم زاد في كل عقد؟", "Carbon: how much did it rise in each decade?"],
  s: ["متوسط الزيادة السنوية في كل عقد من عقود السلسلة.", "The mean annual rise in each decade of the series."],
  ex: { what: ["بيحسب الفرق بين كل سنة والتي قبلها، ويأخذ متوسط الفروق داخل كل عقد.",
                "It takes the difference between each year and the one before, then averages those differences inside each decade."],
        ana: ["زي ما تقيس سرعة عربية كل عشر دقائق: نفس المسافة، لكن السرعة بتتغير، والفرق بين القراءات هو اللي يهم.",
              "Like reading a car's speed every ten minutes: same road, changing speed, and the difference between readings is what matters."],
        why: ["الزيادة السنوية هي اللي بتوصف المسار الحالي، مش الرقم الكلي. رقم واحد كبير مش بيقول إنت رايح بسرعة كام دلوقتي.",
              "The annual increment describes the current path, not the total. One big number does not say how fast you are moving now."] },
  run: function () {
    var inc = co2Inc(), decs = [];
    for (var d0 = 1960; d0 <= 2020; d0 += 10) {
      var vs = inc.filter(function (x) { return x.y >= d0 && x.y < d0 + 10; }).map(function (x) { return x.d; });
      if (vs.length >= 5) decs.push({ d0: d0, m: mean(vs), n: vs.length });
    }
    if (decs.length < 3) return { html: note(t("لا توجد عقود كافية.", "Not enough decades.")) };
    var first = decs[0], last = decs[decs.length - 1];
    return {
      html: svgBars(decs.map(function (d) { return { label: d.d0 + "s", v: d.m, year: d.n + " " + t("سنة", "yrs"), color: COLORS[0] }; }), { dec: 2, ml: 110, aria: t("الزيادة السنوية", "Annual rise") }) +
        tbl([t("العقد", "Decade"), t("متوسط الزيادة (ppm/سنة)", "Mean rise (ppm/yr)"), t("السنوات", "Years")],
          decs.map(function (d) { return [nd(d.d0 + "s"), fmt(d.m, 2), String(d.n)]; })),
      f: "rise(y) = CO2(y) − CO2(y−1)\ndecade mean = Σ rise ÷ years in the decade\n" +
         first.d0 + "s = " + fmt(first.m, 2) + " ppm/yr ; " + last.d0 + "s = " + fmt(last.m, 2) + " ppm/yr ; ratio = " + fmt(last.m / first.m, 2) + "×",
      as: t("العقد الأخير ناقص (2020–2025)، فمتوسطه على خمس سنوات فقط. الزيادة السنوية بتتأثر بسنة واحدة قوية، فالمتوسط العقدي أهدأ من رقم سنة.",
            "The last decade is incomplete (2020–2025), so its mean rests on five years. A single strong year moves the annual rise, which is why the decade mean is steadier than one year's number."),
      cn: t("الزيادة السنوية ارتفعت من " + fmt(first.m, 2) + " جزء في المليون في " + first.d0 + "s إلى " + fmt(last.m, 2) + " في " + last.d0 + "s، أي " + fmt(last.m / first.m, 1) + " أضعاف. " +
            "المسار بيتسارع مش بيستقر، والرقم الكلي (فوق 420 جزءاً) مش بيوضح ده لوحده.",
            "The annual rise went from " + fmt(first.m, 2) + " ppm in the " + first.d0 + "s to " + fmt(last.m, 2) + " in the " + last.d0 + "s, " + fmt(last.m / first.m, 1) + " times faster. " +
            "The path is accelerating rather than settling, and the total (above 420 ppm) does not show that by itself.")
    };
  }
});

/* 62 */
ana({
  sec: "global",
  t: ["أكبر وأصغر زيادة سنوية في الكربون", "The largest and smallest annual carbon rise"],
  s: ["السنة اللي زاد فيها الكربون أكثر، والسنة اللي زاد فيها أقل.", "The year carbon rose most and the year it rose least."],
  ex: { what: ["بيدور في الفروق السنوية على أكبرها وأصغرها، ويطلع السنة والتاريخ.",
                "It scans the year-to-year differences for the largest and smallest and returns the year of each."],
        ana: ["زي ما تلاحظ إن فاتورة شهر طلعت ضعف الشهر اللي قبله: مش الاتجاه، لكن الحدث اللي يستحق سؤالاً.",
              "Like noticing one month's bill came out double the month before: not the trend, but an event worth a question."],
        why: ["السنين الشاذة بتكشف حساسية النظام للحرائق والجفاف، وبتختبر أي نموذج بيدّعي إن الزيادة ثابتة.",
              "Outlier years reveal the system's sensitivity to fires and drought and test any model that assumes a constant rise."] },
  run: function () {
    var inc = co2Inc();
    if (inc.length < 10) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var mx = inc[0], mn = inc[0];
    inc.forEach(function (x) { if (x.d > mx.d) mx = x; if (x.d < mn.d) mn = x; });
    var avg = mean(inc.map(function (x) { return x.d; }));
    return {
      html: figs([
        [t("أكبر زيادة", "Largest rise"), sgn(mx.d, 2), "ppm", nd(String(mx.y))],
        [t("أصغر زيادة", "Smallest rise"), sgn(mn.d, 2), "ppm", nd(String(mn.y))],
        [t("المتوسط", "Mean rise"), sgn(avg, 2), "ppm", nd(String(inc.length)) + " " + t("سنة", "years")],
        [t("نسبة الأكبر للأصغر", "Largest to smallest"), fmt(mx.d / mn.d, 1) + "×", "", "—"]
      ]),
      f: "rise(y) = CO2(y) − CO2(y−1)\nmax = " + fmt(mx.d, 2) + " ppm in " + mx.y + "\nmin = " + fmt(mn.d, 2) + " ppm in " + mn.y,
      as: t("السلسلة سنوية متوسطة من قياسات شهرية، فالزيادة هنا صافية على مدار السنة ومش بتخص شهراً واحداً. سنة ناقصة الشهور مش موجودة في السلسلة أصلاً.",
            "The series is an annual mean of monthly measurements, so the rise is net over the year and not tied to one month. A year with missing months is absent from the series altogether."),
      cn: t("أكبر زيادة " + fmt(mx.d, 2) + " جزء في المليون في " + mx.y + "، وأصغرها " + fmt(mn.d, 2) + " في " + mn.y + "، بفارق " + fmt(mx.d / mn.d, 1) + " أضعاف. " +
            "ده يعني إن الزيادة السنوية مش ثابتة، وأي حساب بيفترض معدلاً واحداً هيغلط في السنين الشاذة تحديداً.",
            "The largest rise is " + fmt(mx.d, 2) + " ppm in " + mx.y + " and the smallest " + fmt(mn.d, 2) + " in " + mn.y + ", a factor of " + fmt(mx.d / mn.d, 1) + ". " +
            "The annual rise is not constant, so any calculation assuming one rate will be wrong exactly in the unusual years.")
    };
  }
});

/* 63 */
ana({
  sec: "global",
  t: ["بالمعدل الحالي: إمتى يوصل الكربون للضعف؟", "At the current rate: when does carbon reach double?"],
  s: ["حساب عكسي لسنة الوصول إلى 560 جزءاً في المليون.", "A reverse calculation for the year 560 ppm is reached."],
  ex: { what: ["بياخد آخر قيمة كربون والمعدل السنوي في العقد الأخير، ويحسب كم سنة يحتاج للوصول إلى ضعف مستوى ما قبل الصناعة (280).",
                "It takes the latest carbon value and the last decade's annual rise, and computes how many years are needed to reach double the pre-industrial level (280)."],
        ana: ["زي ما تحسب إمتى توصل لعدد كيلومترات معين بنفس السرعة الحالية: الحساب سهل، والافتراض هو اللي محتاج انتباه.",
              "Like computing when you will reach a set distance at your current speed: the arithmetic is easy, the assumption needs attention."],
        why: ["الرقم بيديك مسافة زمنية على المسار الحالي، مش تنبؤاً. لو الزيادة بتتسارع، السنة الحقيقية تبقى أقرب.",
              "The number gives a time distance on the current path, not a forecast. If the rise is accelerating, the real year arrives sooner."] },
  run: function () {
    var ys = co2Years(), last = ys[ys.length - 1], v = co2val(last);
    var inc = co2Inc().filter(function (x) { return x.y >= last - 9; });
    if (!inc.length) return { html: note(t("لا توجد زيادة سنوية كافية.", "Not enough annual increments.")) };
    var rate = mean(inc.map(function (x) { return x.d; }));
    var target = 560, yrs = rate > 0 ? (target - v) / rate : null;
    return {
      html: figs([
        [t("آخر قيمة", "Latest value"), fmt(v, 1), "ppm", nd(String(last))],
        [t("المعدل (آخر 10 سنوات)", "Rate (last 10 years)"), sgn(rate, 2), "ppm/سنة", "ppm/yr"],
        [t("الهدف", "Target"), fmt(target, 0), "ppm", t("ضعف 280", "double 280")],
        [t("السنوات المتبقية", "Years remaining"), yrs === null ? "—" : fmt(yrs, 0), t("سنة", "years"), t("إسقاط", "projection")]
      ]),
      f: "rate = mean(CO2(y) − CO2(y−1)) over the last 10 years = " + fmt(rate, 3) + " ppm/yr\n" +
         "years = (target − current) ÷ rate = (" + fmt(target, 0) + " − " + fmt(v, 1) + ") ÷ " + fmt(rate, 3) + " = " + (yrs === null ? "—" : fmt(yrs, 1)) + "\n" +
         "year ≈ " + last + " + " + (yrs === null ? "—" : fmt(yrs, 1)) + " = " + (yrs === null ? "—" : fmt(last + yrs, 0)),
      as: t("الافتراض إن الزيادة السنوية تفضل ثابتة على متوسط العقد الأخير، وإن مفيش تغير في دورة الكربون الطبيعية. السلسلة نفسها بتقول إن الزيادة بتتسارع، فالرقم حد أدنى للانتظار مش موعداً.",
            "The assumption is that the annual rise stays fixed at the last decade's mean and that the natural carbon cycle does not change. The series itself shows acceleration, so the figure is a lower bound on the wait, not a date."),
      cn: t("بمعدل " + fmt(rate, 2) + " جزء في المليون في السنة، يحتاج الكربون " + (yrs === null ? "—" : fmt(yrs, 0)) + " سنة للوصول إلى " + fmt(target, 0) + "، أي حوالي سنة " + (yrs === null ? "—" : fmt(last + yrs, 0)) + ". " +
            "ده حساب على مسار ثابت، ولو الزيادة استمرت في التسارع زي العقود الأخيرة، السنة دي تتحقق قبل كده.",
            "At " + fmt(rate, 2) + " ppm a year, carbon needs " + (yrs === null ? "—" : fmt(yrs, 0)) + " years to reach " + fmt(target, 0) + ", around the year " + (yrs === null ? "—" : fmt(last + yrs, 0)) + ". " +
            "That is arithmetic on a fixed path; if the rise keeps accelerating as in recent decades, the year arrives earlier.")
    };
  }
});

/* 64 */
ana({
  sec: "global",
  t: ["تسارع حرارة الأرض: نافذة بنافذة", "The acceleration of global temperature, window by window"],
  s: ["معدل الحرارة في نوافذ زمنية مختلفة من نفس السلسلة.", "The warming rate over different windows of the same series."],
  ex: { what: ["بيحسب ميل خط الانحدار في أربع نوافذ: السلسلة كلها، ونصف القرن الماضي، والخمسون سنة الأخيرة، والعشرون سنة الأخيرة.",
                "It fits a slope in four windows: the whole series, the last half century, the last fifty years and the last twenty."],
        ana: ["زي ما تقيس سرعة طفل وهو بيكبر في سنين مختلفة: نفس الطفل، لكن السرعة مش ثابتة.",
              "Like measuring a child's growth at different ages: same child, different speed."],
        why: ["لو المعدل بيكبر مع كل نافذة أقرب، فالتخطيط على معدل السلسلة كلها بيقلل من حجم التغير الجاي.",
              "If the rate grows in each more recent window, planning on the full-series rate understates the change ahead."] },
  run: function () {
    var wins = [[1880, 2025], [1950, 2000], [1975, 2025], [2005, 2025]], rows = [];
    wins.forEach(function (w) { var s = gtSlope(w[0], w[1]); if (s) rows.push({ w: w, s: s }); });
    if (rows.length < 3) return { html: note(t("لا توجد نوافذ كافية.", "Not enough windows.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: r.w[0] + "–" + r.w[1], v: r.s.rate, year: r.s.n + " " + t("سنة", "yrs"), color: COLORS[3] }; }), { dec: 2, ml: 130, aria: t("معدل الحرارة", "Warming rate") }) +
        tbl([t("النافذة", "Window"), t("المعدل (°م/عقد)", "Rate (°C/decade)"), t("السنوات", "Years")],
          rows.map(function (r) { return [nd(r.w[0] + "–" + r.w[1]), sgn(r.s.rate, 3), String(r.s.n)]; })),
      f: "rate(window) = least-squares slope of the annual series inside the window × 10\n" +
         rows.map(function (r) { return r.w[0] + "–" + r.w[1] + " = " + fmt(r.s.rate, 3); }).join(" ; "),
      as: t("النوافذ متداخلة، فالأرقام مش مستقلة عن بعضها، والنافذة الأقصر عندها تقلب سنة سنتين أكبر. النوافذ مذكورة صريحة عشان الفرق يبقى مقروءاً.",
            "The windows overlap, so the figures are not independent, and the shorter windows carry more year-to-year noise. The windows are stated explicitly so the difference can be read."),
      cn: t("المعدل في السلسلة كلها " + fmt(rows[0].s.rate, 3) + "°م/عقد، وفي العشرين سنة الأخيرة " + fmt(rows[rows.length - 1].s.rate, 3) + "، أي " + fmt(rows[rows.length - 1].s.rate / rows[0].s.rate, 1) + " أضعاف. " +
            "الزيادة في المعدل نفسه هي الرسالة: التغير مش بس مستمر، لكنه بيسرّع.",
            "The rate over the whole series is " + fmt(rows[0].s.rate, 3) + " °C/decade and over the last twenty years " + fmt(rows[rows.length - 1].s.rate, 3) + ", " + fmt(rows[rows.length - 1].s.rate / rows[0].s.rate, 1) + " times faster. " +
            "The rise in the rate is the message: the change is not only continuing, it is speeding up.")
    };
  }
});

/* 65 */
ana({
  sec: "global",
  t: ["متى عبرت حرارة الأرض كل عتبة؟", "When did global temperature cross each threshold?"],
  s: ["أول سنة وصلت لكل عتبة، وعدد السنوات فوقها.", "The first year to reach each threshold, and how many years sit above it."],
  ex: { what: ["بيدور في السلسلة على أول سنة وصلت أو تجاوزت 0.0 و0.5 و1.0 درجة فوق متوسط 1901–2000، ويعد السنوات فوق كل عتبة.",
                "It finds the first year at or above 0.0, 0.5 and 1.0 °C over the 1901–2000 average, and counts the years above each."],
        ana: ["زي ما تحدد أول يوم في السنة وصلت فيه الحرارة 30 درجة: العتبة بتحول السلسلة إلى أحداث لها تواريخ.",
              "Like pinning the first day of the year the temperature hit 30: a threshold turns a series into dated events."],
        why: ["العتبات هي اللي بتتحول لسياسات والتزامات، والسنة اللي اتعبرت فيها بتحدد من إمتى بيُحاسب من.",
              "Thresholds are what turn into policies and commitments, and the year each is crossed sets when accountability starts."] },
  run: function () {
    var ys = gtYears(), ths = [0, 0.5, 1.0], rows = [];
    ths.forEach(function (th) {
      var over = ys.filter(function (y) { return gtval(y) >= th; });
      if (!over.length) { rows.push({ th: th, first: null, n: 0 }); return; }
      rows.push({ th: th, first: over[0], n: over.length, last: over[over.length - 1] });
    });
    if (!rows[0].n) return { html: note(t("لا توجد سنوات فوق العتبة.", "No year above the threshold.")) };
    return {
      html: tbl([t("العتبة", "Threshold"), t("أول سنة", "First year"), t("عدد السنوات", "Years above"), t("نسبة السلسلة", "Share of series")],
        rows.map(function (r) {
          return [sgn(r.th, 1) + " °C", r.first ? nd(String(r.first)) : "—", String(r.n), pct(r.n / ys.length * 100, 1)];
        })) +
        figs(rows.map(function (r) { return [sgn(r.th, 1) + "°", r.first ? String(r.first) : "—", t("أول سنة", "first year"), r.n + " " + t("سنة فوقها", "years above")]; })),
      f: "first(th) = min year with GT(y) ≥ th\n" +
         rows.map(function (r) { return "th=" + fmt(r.th, 1) + ": first " + (r.first || "—") + ", count " + r.n + " of " + ys.length; }).join("\n"),
      as: t("السلسلة سنوية، فالعتبة بتُعبر بسنة كاملة مش بشهر. متوسط 1901–2000 هو المرجع المنشور في الملف نفسه، ومفيش تغيير فيه هنا.",
            "The series is annual, so a threshold is crossed by a whole year, not a month. The 1901–2000 average is the reference published in the file itself and is not altered here."),
      cn: t("أول سنة فوق المتوسط كانت " + rows[0].first + "، وأول سنة فوق نصف درجة " + (rows[1].first || "—") + "، وأول سنة فوق درجة كاملة " + (rows[2].first || "—") + ". " +
            "الفجوات بين العتبات بتقصر: من 0 إلى 0.5 أخدت " + (rows[1].first && rows[0].first ? rows[1].first - rows[0].first : "—") + " سنة، ومن 0.5 إلى 1.0 أخدت " +
            (rows[2].first && rows[1].first ? rows[2].first - rows[1].first : "—") + " سنة. ده مؤشر على تسارع مش على تقدم ثابت.",
            "The first year above the average was " + rows[0].first + ", the first above half a degree " + (rows[1].first || "—") + ", and the first above a full degree " + (rows[2].first || "—") + ". " +
            "The gaps between thresholds shorten: from 0 to 0.5 took " + (rows[1].first && rows[0].first ? rows[1].first - rows[0].first : "—") + " years and from 0.5 to 1.0 took " +
            (rows[2].first && rows[1].first ? rows[2].first - rows[1].first : "—") + " years. That points to acceleration rather than steady progress.")
    };
  }
});

/* 66 */
ana({
  sec: "global",
  t: ["أبرد عقد وأدفأ عقد", "The coldest decade and the warmest"],
  s: ["متوسط كل عقد، وأقصى فرق بين عقدين.", "Each decade's mean, and the widest gap between two."],
  ex: { what: ["بيقسم السلسلة إلى عقود، ويحسب متوسط كل عقد، ويطلع أبردها وأدفأها والفرق بينهما.",
                "It splits the series into decades, averages each, and returns the coldest, the warmest and the gap."],
        ana: ["زي ما تقارن متوسط حرارة كل عقد من حياتك: العقد نفسه وحدة يفهمها الناس أحسن من سنة واحدة.",
              "Like comparing the average warmth of each decade of your life: a decade is a unit people grasp better than a single year."],
        why: ["الفرق بين عقدين بيحوّل النقاش من سنة شاذة إلى مستوى ثابت، وده اللي بيبني عليه التخطيط طويل المدى.",
              "The gap between two decades moves the discussion from an odd year to a sustained level, which is what long-term planning builds on."] },
  run: function () {
    var rows = [];
    for (var d0 = 1880; d0 <= 2020; d0 += 10) {
      var d = gtDecade(d0);
      if (d) rows.push({ d0: d0, v: d.v, n: d.n });
    }
    if (rows.length < 8) return { html: note(t("لا توجد عقود كافية.", "Not enough decades.")) };
    var cold = rows[0], warm = rows[0];
    rows.forEach(function (r) { if (r.v < cold.v) cold = r; if (r.v > warm.v) warm = r; });
    return {
      html: svgBars(rows.map(function (r) { return { label: r.d0 + "s", v: r.v, year: r.n + " " + t("سنة", "yrs"), color: r.v >= 0 ? COLORS[1] : COLORS[0] }; }), { dec: 2, ml: 110, aria: t("متوسط العقود", "Decade means") }),
      f: "decade mean = Σ GT ÷ years in the decade\ncoldest = " + cold.d0 + "s: " + fmt(cold.v, 3) + " °C\nwarmest = " + warm.d0 + "s: " + fmt(warm.v, 3) + " °C\ngap = " + fmt(warm.v - cold.v, 3) + " °C",
      as: t("عقد 2020 ناقص (2020–2025)، فمتوسطه على ست سنوات فقط ومقارنته بعقد كامل مش دقيقة تماماً. باقي العقود كاملة.",
            "The 2020s decade is incomplete (2020–2025), so its mean rests on six years and comparing it with a full decade is not exact. The other decades are complete."),
      cn: t("أبرد عقد كان " + cold.d0 + "s بمتوسط " + sgn(cold.v, 2) + "°، وأدفأ عقد " + warm.d0 + "s بمتوسط " + sgn(warm.v, 2) + "، بفارق " + fmt(warm.v - cold.v, 2) + " درجة. " +
            "العقود الأولى كلها تحت المتوسط والعقود الأخيرة كلها فوقه، والفاصل بينهم مش سنة واحدة شاذة بل مستوى ثابت اتغير.",
            "The coldest decade was the " + cold.d0 + "s at " + sgn(cold.v, 2) + " °C and the warmest the " + warm.d0 + "s at " + sgn(warm.v, 2) + ", a gap of " + fmt(warm.v - cold.v, 2) + " °C. " +
            "The early decades all sit below the average and the recent ones all above it; the distance between them is a changed level, not one odd year.")
    };
  }
});

/* 67 */
ana({
  sec: "global",
  t: ["كام درجة لكل 100 جزء كربون؟", "How many degrees per 100 ppm of carbon?"],
  s: ["ميل علاقة الكربون بحرارة الأرض على السلسلتين معاً.", "The slope of carbon against global temperature across both series."],
  ex: { what: ["بيربط كل سنة كربون بمتوسط حرارتها، ويحسب ميل خط الانحدار: كم درجة تزيد لكل 100 جزء في المليون.",
                "It pairs each year's carbon with that year's temperature and fits a line: how many degrees per 100 ppm."],
        ana: ["زي ما تلاحظ إن كل ما تشتري بنزين أكتر الشهر بيطول: الرقمان ماشيين مع بعض، لكن ده مش دليل إن البنزين هو اللي بيطوّل الشهر.",
              "Like noticing that the more fuel you buy the longer the month feels: the numbers move together, but that is not proof the fuel lengthens the month."],
        why: ["الميل رقم مفيد للمقارنة بين مسارات، وخطر لما يتحول إلى «سبب» من غير تحليل. البرنامج بيقول الرقم وبيسيب السبب بره.",
              "The slope is useful for comparing paths and dangerous when turned into a cause without analysis. The app gives the number and leaves the cause outside."] },
  run: function () {
    var ys = co2Years().filter(function (y) { return gtval(y) !== null; });
    if (ys.length < 20) return { html: note(t("لا توجد سنوات مشتركة كافية.", "Not enough shared years.")) };
    var pts = ys.map(function (y) { return [co2val(y), gtval(y)]; });
    var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var b = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    var r = pearson(pts);
    return {
      html: figs([
        [t("الميل لكل جزء", "Slope per ppm"), fmt(b, 4), t("°م/جزء", "°C/ppm"), nd(String(n)) + " " + t("سنة", "years")],
        [t("لكل 100 جزء", "Per 100 ppm"), fmt(b * 100, 2), t("°م", "°C"), "—"],
        [t("معامل الارتباط", "Correlation"), r === null ? "—" : fmt(r, 3), "", "r"]
      ]),
      f: "slope = Σ(x−x̄)(y−ȳ) ÷ Σ(x−x̄)² with x = CO2(ppm), y = GT(°C), n = " + n + "\n" +
         "= " + fmt(b, 5) + " °C/ppm = " + fmt(b * 100, 2) + " °C per 100 ppm\nr = " + (r === null ? "—" : fmt(r, 3)),
      as: t("العلاقة بين سلسلتين زمنيتين بتتحرك مع بعض مش دليل سببية، والانحدار بيفترض خطاً مستقيماً على 67 سنة. المتغيران مرتبطان بالزمن، وده بيضخم الارتباط.",
            "Two time series moving together is not evidence of cause, and the regression assumes a straight line over 67 years. Both variables trend with time, which inflates the correlation."),
      cn: t("الميل " + fmt(b * 100, 2) + " درجة لكل 100 جزء في المليون، والارتباط " + (r === null ? "—" : fmt(r, 2)) + ". " +
            "الرقم بيوصف مساراً مشتركاً على 67 سنة: كل زيادة في الكربون صاحبها ارتفاع في الحرارة بنسبة ثابتة تقريباً. " +
            "البرنامج مايقولش إن الكربون هو السبب، بيقول إن الرقمين ماشيين مع بعض بنسبة محددة.",
            "The slope is " + fmt(b * 100, 2) + " °C per 100 ppm and the correlation is " + (r === null ? "—" : fmt(r, 2)) + ". " +
            "The figure describes a shared path over 67 years: each rise in carbon came with a roughly fixed rise in temperature. " +
            "The app does not say carbon is the cause; it says the two move together at a stated ratio.")
    };
  }
});

/* 68 */
ana({
  sec: "global",
  t: ["كام سنة مرت على آخر سنة أبرد من المتوسط؟", "How many years since the last below-average year?"],
  s: ["آخر سنة كانت تحت متوسط 1901–2000، وعدد السنوات بعدها.", "The last year below the 1901–2000 average, and the years since."],
  ex: { what: ["بيدور في السلسلة على آخر سنة قيمتها أقل من صفر، ويعد السنوات اللي بعدها.",
                "It finds the last year whose value is below zero and counts the years after it."],
        ana: ["زي ما تقول «آخر مرة شفت فيها برد قارس كانت سنة كذا»: طول المدة نفسها معلومة.",
              "Like saying “the last time I saw a hard frost was such a year”: the length of the gap is itself information."],
        why: ["لما جيل كامل يكبر من غير سنة أبرد من المتوسط، بيتغير إحساس الناس بما هو «طبيعي»، وده بيأثر على الاستجابة.",
              "When a whole generation grows up without a below-average year, people's sense of “normal” shifts, and that affects how they respond."] },
  run: function () {
    var ys = gtYears();
    var below = ys.filter(function (y) { return gtval(y) < 0; });
    if (!below.length) return { html: note(t("لا توجد سنة تحت المتوسط.", "No year below the average.")) };
    var last = below[below.length - 1], lastY = ys[ys.length - 1];
    return {
      html: figs([
        [t("آخر سنة تحت المتوسط", "Last year below the average"), String(last), "", nd(fmt(gtval(last), 2) + "°")],
        [t("السنوات بعدها", "Years since"), String(lastY - last), t("سنة", "years"), nd(last + "→" + lastY)],
        [t("سنوات تحت المتوسط في السلسلة", "Years below in the series"), String(below.length), "/ " + ys.length, pct(below.length / ys.length * 100, 0)]
      ]),
      f: "last_below = max year with GT(y) < 0\n= " + last + " (GT = " + fmt(gtval(last), 2) + " °C)\nyears since = " + lastY + " − " + last + " = " + (lastY - last),
      as: t("المتوسط المرجعي هو 1901–2000 المنشور في الملف. أي تغيير في المرجع بيغيّر السنة، والبرنامج مايغيّرش المرجع.",
            "The reference average is the published 1901–2000 one. Any change of reference would move the year, and the app does not change the reference."),
      cn: t("آخر سنة تحت متوسط 1901–2000 كانت " + last + "، أي قبل " + (lastY - last) + " سنة من نهاية السلسلة. " +
            "يعني اللي اتولد بعد " + last + " عمره ما شاف سنة أبرد من متوسط القرن الماضي في السلسلة دي. " +
            "ده بيغيّر تعريف «الطبيعي» عند الناس، ومش مجرد رقم في جدول.",
            "The last year below the 1901–2000 average was " + last + ", " + (lastY - last) + " years before the end of the series. " +
            "Anyone born after " + last + " has never seen a year cooler than the last century's average in this series. " +
            "That shifts what people call normal, and it is more than a number in a table.")
    };
  }
});
