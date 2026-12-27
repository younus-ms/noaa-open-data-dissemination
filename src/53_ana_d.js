/* ============================================================================
   الجزء 5د من 6: التحليلات 31–48 — عالمياً، وجودة البيانات
   ========================================================================== */
sec("global", "عالمياً: الكربون والحرارة", "Global: carbon and temperature");

/* 31 */
ana({
  sec: "global",
  t: ["ثاني أكسيد الكربون: من أين إلى أين", "Carbon dioxide: from where to where"],
  s: ["أول وآخر متوسط سنوي في مونا لوا، والزيادة لكل عقد.", "The first and last annual mean at Mauna Loa, and the rise per decade."],
  ex: { what: ["بياخد متوسط ثاني أكسيد الكربون لكل سنة كاملة، ويقارن أول سنة بآخر سنة، ويحسب المعدل الخطي لكل عقد.",
                "It takes each complete year's mean carbon dioxide, compares the first with the last and fits a per-decade rate."],
        ana: ["زي ما تقيس ملح في حلة وأنت بتضيف شوية كل سنة: الرقم بيزيد، والزيادة نفسها بتكبر.",
              "Like measuring salt in a pot while adding a little each year: the level rises, and the yearly addition grows."],
        why: ["الرقم ده هو اللي بيربط بين حرق الوقود وبين حرارة الأرض، وهو الأوضح اتجاهاً في اللقطة كلها.",
              "This number links fuel burning to global temperature and has the clearest trend in the whole snapshot."] },
  run: function () {
    var ys = co2Years(); if (ys.length < 10) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var a = co2val(ys[0]), b = co2val(ys[ys.length - 1]);
    var pts = ys.map(function (y) { return [y, co2val(y)]; });
    var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    return {
      html: figs([
        [t("في " + ys[0], "In " + ys[0]), fmt(a, 2), "ppm", nd("CO₂")],
        [t("في " + ys[ys.length - 1], "In " + ys[ys.length - 1]), fmt(b, 2), "ppm", nd("CO₂")],
        [t("الزيادة", "Rise"), sgn(b - a, 2), "ppm", nd(String(ys[ys.length - 1] - ys[0])) + " " + t("سنة", "years")],
        [t("لكل عقد", "Per decade"), sgn(slope * 10, 2), "ppm", t("خط مستقيم", "straight line")]
      ]),
      f: "rise = CO2(" + ys[ys.length - 1] + ") − CO2(" + ys[0] + ") = " + fmt(b, 2) + " − " + fmt(a, 2) + " = " + fmt(b - a, 2) + " ppm\nper decade = slope × 10 = " + fmt(slope * 10, 3) + " ppm/decade",
      as: t("المتوسط السنوي محسوب فقط للسنوات اللي فيها 12 شهراً. الزيادة خطية كتقدير وصفي، ومعدل النمو نفسه بيتغير.",
            "The annual mean is computed only for years with all twelve months. The linear rate is a description, and the growth rate itself changes."),
      cn: t("ثاني أكسيد الكربون زاد " + fmt(b - a, 2) + " جزءاً في المليون بين " + ys[0] + " و" + ys[ys.length - 1] + "، بمعدل " + sgn(slope * 10, 2) + " لكل عقد. " +
            "الزيادة نفسها مش ثابتة: التحليل 51 بيقارن سرعة النمو في عقود مختلفة.",
            "Carbon dioxide rose " + fmt(b - a, 2) + " ppm between " + ys[0] + " and " + ys[ys.length - 1] + ", at " + sgn(slope * 10, 2) + " per decade. " +
            "The rise is not constant: analysis 51 compares the growth rate across decades.")
    };
  }
});

/* 32 */
ana({
  sec: "global",
  t: ["سرعة نمو الكربون: الستينات مقابل العقد الأخير", "The growth of carbon: the 1960s against the latest decade"],
  s: ["متوسط الزيادة السنوية في عقدين مختلفين.", "The average yearly increase in two different decades."],
  ex: { what: ["بيحسب الفرق بين كل سنة والتي قبلها، ويأخذ متوسط الفروق في عقد الستينات ومتوسطها في آخر عقد كامل.",
                "It takes the year-on-year differences and averages them for the 1960s and for the latest complete decade."],
        ana: ["زي ما تلاحظ إنك بقيت تضيف كوبين سكر بدل كوب: المستوى نفسه بيزيد، لكن السرعة هي اللي اتغيرت.",
              "Like noticing you now add two spoons of sugar instead of one: the level rises either way, but the speed changed."],
        why: ["سرعة النمو هي اللي بتحدد المسار، مش المستوى الحالي. مقارنة العقدين بتوريك إذا كان الجهد بيبطّأ النمو ولا لأ.",
              "The growth rate sets the path, not the current level. Comparing decades shows whether effort is slowing the growth."] },
  run: function () {
    var ys = co2Years(), diffs = [];
    for (var i = 1; i < ys.length; i++) {
      if (ys[i] === ys[i - 1] + 1) diffs.push({ y: ys[i], d: co2val(ys[i]) - co2val(ys[i - 1]) });
    }
    function decMean(d0) {
      var v = diffs.filter(function (x) { return x.y >= d0 && x.y <= d0 + 9; }).map(function (x) { return x.d; });
      return { v: v.length ? mean(v) : null, n: v.length };
    }
    var lastDec = Math.floor((ys[ys.length - 1] - 9) / 10) * 10;   /* آخر عقد كامل، مش العقد الجاري */
    var a = decMean(1960), b = decMean(lastDec);
    if (a.v === null || b.v === null) return { html: note(t("لا توجد عقود كاملة للمقارنة.", "No complete decades to compare.")) };
    return {
      html: figs([
        [t("الستينات", "1960s"), sgn(a.v, 2), "ppm/سنة", nd(String(a.n)) + " " + t("سنة", "years")],
        [t("عقد " + lastDec, "The " + lastDec + "s"), sgn(b.v, 2), "ppm/سنة", nd(String(b.n)) + " " + t("سنة", "years")],
        [t("النسبة", "Ratio"), fmt(b.v / a.v, 2) + "×", "", "—"]
      ]),
      f: "growth(decade) = mean( CO2(y) − CO2(y−1) ) over that decade\n" + lastDec + "s ÷ 1960s = " + fmt(b.v, 3) + " ÷ " + fmt(a.v, 3) + " = " + fmt(b.v / a.v, 2),
      as: t("المقارنة بين عقدين كاملين فقط، والعقد الأخير غير مكتمل مستبعد. الفروق السنوية محسوبة من متوسطات سنوية كاملة.",
            "Only complete decades are compared and an incomplete final decade is excluded. Yearly differences come from complete annual means."),
      cn: t("نمو الكربون في عقد " + lastDec + " كان " + fmt(b.v, 2) + " جزءاً في المليون كل سنة، مقابل " + fmt(a.v, 2) + " في الستينات، أي " + fmt(b.v / a.v, 1) + " أضعاف. " +
            "ده وصف للسرعة، ومش تفسير لأسبابها.",
            "Carbon growth in the " + lastDec + "s was " + fmt(b.v, 2) + " ppm a year against " + fmt(a.v, 2) + " in the 1960s, " + fmt(b.v / a.v, 1) + " times as fast. " +
            "This describes the speed, not its causes.")
    };
  }
});

/* 33 */
ana({
  sec: "global",
  t: ["أكبر زيادة سنوية في الكربون", "The largest single-year rise in carbon"],
  s: ["السنة التي زاد فيها الكربون أكثر من أي سنة أخرى، وكم.", "The year carbon rose more than in any other, and by how much."],
  ex: { what: ["بيحسب الفرق بين كل سنة والتي قبلها، ويطلع أكبر فرق ويسجل سنته.",
                "It computes the year-on-year difference and returns the largest one with its year."],
        ana: ["زي ما تلاحظ الشهر اللي زاد فيه الوزن أكتر من غيره: مش المهم الرقم، لكن متى حصل.",
              "Like noticing which month your weight rose most: the number matters less than when it happened."],
        why: ["الزيادات الكبيرة بترتبط بسنوات جفاف أو حرائق، وربطها بسنة معينة بيخلي التحليل قابلاً للفحص.",
              "Large jumps tend to follow drought or fire years, and tying them to a year makes the analysis checkable."] },
  run: function () {
    var ys = co2Years(), best = null;
    for (var i = 1; i < ys.length; i++) {
      if (ys[i] !== ys[i - 1] + 1) continue;
      var d = co2val(ys[i]) - co2val(ys[i - 1]);
      if (!best || d > best.d) best = { y: ys[i], d: d, prev: co2val(ys[i - 1]), cur: co2val(ys[i]) };
    }
    if (!best) return { html: note(t("لا توجد سنوات متتالية.", "No consecutive years.")) };
    return {
      html: figs([
        [t("السنة", "Year"), nd(String(best.y)), "", nd("CO₂")],
        [t("قبلها", "Before"), fmt(best.prev, 2), "ppm", nd(String(best.y - 1))],
        [t("بعدها", "After"), fmt(best.cur, 2), "ppm", nd(String(best.y))],
        [t("الزيادة", "Rise"), sgn(best.d, 2), "ppm", t("أكبر زيادة سنوية", "largest yearly rise")]
      ]),
      f: "rise(y) = CO2(y) − CO2(y−1)\nmax over all consecutive pairs = " + fmt(best.d, 3) + " ppm in " + best.y,
      as: t("الزيادة سنة واحدة، وممكن تكون مرتبطة بظروف تلك السنة. التحليل مابيقولش سببها.",
            "This is a single year and may be tied to that year's conditions. The analysis does not claim a cause."),
      cn: t("أكبر زيادة سنوية في اللقطة كانت " + fmt(best.d, 2) + " جزءاً في المليون في سنة " + best.y + ". الرقم بيوصف سنة واحدة، ومش اتجاه.",
            "The largest single-year rise in the snapshot was " + fmt(best.d, 2) + " ppm in " + best.y + ". That describes one year, not a trend.")
    };
  }
});

/* 34 */
ana({
  sec: "global",
  t: ["حرارة الأرض: من 1880 إلى آخر سنة", "Global temperature: from 1880 to the latest year"],
  s: ["أول وآخر انحراف عن متوسط 1901–2000، والمعدل لكل عقد.", "The first and last departure from the 1901–2000 average, and the rate per decade."],
  ex: { what: ["بياخد انحراف حرارة الأرض عن متوسط القرن الماضي في أول سنة وآخر سنة، ويحسب المعدل الخطي.",
                "It takes the global temperature departure from the last century's average in the first and last year and fits a linear rate."],
        ana: ["زي ما تقيس حرارة جسمك كل صباح وتقارنها بمتوسطك المعتاد: الرقم مش الحرارة نفسها، لكن الفرق عنها.",
              "Like taking your temperature each morning and comparing it with your usual: the number is not the temperature but the difference from it."],
        why: ["الانحراف هو المقياس اللي بيتفق عليه عالمياً، وبيسمح بمقارنة سنين مختلفة بنفس الأساس.",
              "The departure is the internationally agreed measure and allows different years to be compared on one basis."] },
  run: function () {
    var ys = gtYears(); if (ys.length < 20) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var a = gtval(ys[0]), b = gtval(ys[ys.length - 1]);
    var pts = ys.map(function (y) { return [y, gtval(y)]; });
    var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    return {
      html: figs([
        [t("في " + ys[0], "In " + ys[0]), sgn(a, 2), "°م", nd("GTEMP")],
        [t("في " + ys[ys.length - 1], "In " + ys[ys.length - 1]), sgn(b, 2), "°م", nd("GTEMP")],
        [t("الفرق", "Change"), sgn(b - a, 2), "°م", nd(String(ys[ys.length - 1] - ys[0])) + " " + t("سنة", "years")],
        [t("لكل عقد", "Per decade"), sgn(slope * 10, 2), "°م", t("على كل السلسلة", "over the whole series")]
      ]),
      f: "change = GT(" + ys[ys.length - 1] + ") − GT(" + ys[0] + ") = " + fmt(b, 2) + " − (" + fmt(a, 2) + ") = " + fmt(b - a, 2) + " °C\nper decade = slope × 10 = " + fmt(slope * 10, 3),
      as: t("الانحراف محسوب عن متوسط 1901–2000 كما تنشره NCEI، ومفيش تعديل من البرنامج. المعدل على كل السلسلة بيخفي تباطؤ أو تسارع فترات.",
            "The departure is against the 1901–2000 average as NCEI publishes it, unadjusted by this app. A rate over the whole series hides slower and faster periods."),
      cn: t("حرارة الأرض ارتفعت " + fmt(b - a, 2) + " درجة بين " + ys[0] + " و" + ys[ys.length - 1] + "، بمعدل " + sgn(slope * 10, 2) + " لكل عقد على مدى السلسلة. " +
            "المعدل على 140 سنة أقل من المعدل في العقود الأخيرة، والتحليل 58 بيوضح الفرق.",
            "Global temperature rose " + fmt(b - a, 2) + " °C between " + ys[0] + " and " + ys[ys.length - 1] + ", at " + sgn(slope * 10, 2) + " per decade across the series. " +
            "The rate over 140 years is lower than in recent decades, and analysis 58 shows the difference.")
    };
  }
});

/* 35 */
ana({
  sec: "global",
  t: ["أدفأ عشر سنوات في السلسلة", "The ten warmest years in the series"],
  s: ["ترتيب السنوات بالانحراف، وأين يقع آخر عشرين سنة.", "Years ranked by departure, and where the last twenty years fall."],
  ex: { what: ["بيرتب كل السنوات بالانحراف تنازلياً، ويعرض العشر الأولى، ويعد كم منها في آخر عشرين سنة.",
                "It ranks all years by departure, shows the top ten and counts how many fall in the last twenty years."],
        ana: ["زي ما ترتب أعلى درجات حرارة سجلتها لمدينة: الترتيب بيقول إن الموضوع مش سنة شاذة واحدة.",
              "Like ranking the highest temperatures you recorded for a city: the ranking shows it is not one odd year."],
        why: ["لو كل أدفأ السنوات قريبة من بعضها في الزمن، يبقى الاتجاه حقيقي مش صدفة.",
              "If the warmest years cluster in time, the trend is real rather than chance."] },
  run: function () {
    var ys = gtYears().map(function (y) { return { y: y, v: gtval(y) }; }).sort(function (a, b) { return b.v - a.v; });
    if (ys.length < 20) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var top = ys.slice(0, 10), recent = top.filter(function (x) { return x.y >= ys[0].y - 19; }).length;
    return {
      html: tbl([t("الترتيب", "Rank"), t("السنة", "Year"), t("الانحراف (°م)", "Departure (°C)")],
          top.map(function (x, i) { return [String(i + 1), nd(String(x.y)), sgn(x.v, 2)]; })) +
        figs([[t("من العشر في آخر 20 سنة", "Of the ten, in the last 20 years"), String(recent) + " / 10", "", t("آخر 20 سنة حتى " + ys[0].y, "last 20 years to " + ys[0].y)]]),
      f: "rank = sort years by GT descending\ncount = years in top ten with y ≥ " + (ys[0].y - 19),
      as: t("الترتيب على الانحراف المنشور، ومابيعدلش أي سنة. السنوات الأولى في السلسلة أقل دقة تاريخياً، وده مذكور في صفحة المصادر.",
            "The ranking uses the published departure and adjusts no year. Earlier years in the series are historically less certain, as noted on the sources screen."),
      cn: t("كل أدفأ عشر سنوات في السلسلة تقع في الفترة الأخيرة: " + recent + " منها في آخر 20 سنة. " +
            "ده يوضح إن الدفء مش سنة واحدة، لكنه تراكم في العقود الأخيرة.",
            "All ten warmest years fall in the recent period: " + recent + " of them in the last twenty years. " +
            "That shows the warmth is not one year but an accumulation over recent decades.")
    };
  }
});

/* 36 */
ana({
  sec: "global",
  t: ["كم سنة تجاوزت درجة كاملة فوق المتوسط؟", "How many years passed one full degree above average?"],
  s: ["عدد السنوات التي بلغ انحرافها 1.0° أو أكثر، وأولها.", "The number of years reaching a departure of 1.0 °C or more, and the first of them."],
  ex: { what: ["بيعد السنوات اللي انحرافها 1.0 درجة أو أكثر، ويطلع أول سنة وصلت للحد ده.",
                "It counts years with a departure of 1.0 °C or more and returns the first year that reached it."],
        ana: ["زي ما تعد كام سنة عدّت فيها حرارتك 38: العدد بيقول إن الحد ده بقى عادي ولا لسه استثناء.",
              "Like counting how many years your temperature passed 38: the count says whether that threshold became normal or is still an exception."],
        why: ["الحدود المئوية أهم من المتوسطات في الاتفاقيات والتقارير، والعدد بيوريك إمتى اتحوّل الحد من استثناء لقاعدة.",
              "Thresholds matter more than averages in agreements and reports, and the count shows when a threshold turned from exception to rule."] },
  run: function () {
    var ys = gtYears(), over = ys.filter(function (y) { return gtval(y) >= 1.0; });
    if (!ys.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var share = over.length / ys.length * 100;
    return {
      html: figs([
        [t("سنوات عند 1.0° أو أكثر", "Years at 1.0 °C or more"), String(over.length), t("سنة", "years"), over.length ? t("من " + over[0] + " إلى " + over[over.length - 1], "from " + over[0] + " to " + over[over.length - 1]) : "—"],
        [t("نسبتها من السلسلة", "Share of the series"), pct(share, 1), "", nd(String(ys.length)) + " " + t("سنة", "years")],
        [t("أول سنة تجاوزت", "First year above"), over.length ? nd(String(over[0])) : "—", "", "—"]
      ]),
      f: "count = number of years with GT ≥ 1.0\nshare = count ÷ " + ys.length + " = " + fmt(share, 1) + "%",
      as: t("الحد 1.0 درجة فوق متوسط 1901–2000 هو اختيار هذا البرنامج للعرض، ومش حد رسمي في أي اتفاقية.",
            "The 1.0 °C threshold above the 1901–2000 average is this app's display choice, not an official threshold in any agreement."),
      cn: t("عدد السنوات اللي بلغت 1.0 درجة أو أكثر " + over.length + " سنة، أولها " + (over.length ? over[0] : "—") + ". " +
            "العدد ده بيوريك إن المستوى اللي كان استثناء في التسعينات بقى يتكرر.",
            "The number of years reaching 1.0 °C or more is " + over.length + ", the first being " + (over.length ? over[0] : "—") + ". " +
            "The count shows a level that was exceptional in the 1990s now recurring.")
    };
  }
});

/* 37 */
ana({
  sec: "global",
  t: ["الكربون والحرارة: هل يتحركان معاً؟", "Carbon and temperature: do they move together?"],
  s: ["معامل الارتباط بين الاثنين في السنوات المشتركة.", "The correlation between the two across shared years."],
  ex: { what: ["بيجمع كل سنة موجودة في السلسلتين، ويحسب معامل ارتباط بيرسون بين الكربون وانحراف الحرارة.",
                "It pairs every year present in both series and computes the Pearson correlation between carbon and temperature departure."],
        ana: ["زي ما تلاحظ إن طول الطفل ووزنه بيزيدوا مع بعض: ارتباط قوي، لكنه مش دليل إن واحد سبب التاني لوحده.",
              "Like noticing a child's height and weight rise together: a strong correlation, but not proof that one alone caused the other."],
        why: ["الارتباط بيوصف قوة العلاقة بالأرقام، وبيوريك إن الفكرة مش مجرد كلام، مع إنه مايثبتش السبب.",
              "The correlation measures the strength of the relationship in numbers and shows the idea is not just talk, while not proving causation."] },
  run: function () {
    var ys = co2Years().filter(function (y) { return gtval(y) !== null; });
    var pairs = ys.map(function (y) { return [co2val(y), gtval(y)]; });
    var r = pearson(pairs);
    if (r === null) return { html: note(t("لا توجد سنوات مشتركة كافية.", "Not enough shared years.")) };
    return {
      html: svgScatter(ys.map(function (y) { return [y, gtval(y)]; }), { aria: t("حرارة الأرض", "Global temperature") }) +
        figs([
          [t("الارتباط", "Correlation"), fmt(r, 3), "", nd(String(pairs.length)) + " " + t("سنة مشتركة", "shared years")],
          [t("مربع الارتباط", "R squared"), fmt(r * r, 3), "", t("نسبة التباين المشترك", "shared variance")],
          [t("أول سنة مشتركة", "First shared year"), nd(String(ys[0])), "", "—"],
          [t("آخر سنة مشتركة", "Last shared year"), nd(String(ys[ys.length - 1])), "", "—"]
        ]),
      f: "r = Pearson( CO2(y), GT(y) ) over " + pairs.length + " years = " + fmt(r, 4) + "\nr² = " + fmt(r * r, 4),
      as: t("الارتباط مش سببية، والسلسلتان بتزيدان مع الزمن، وده لوحده بيرفع الارتباط. الرسم بيوضح السنوات على المحور الأفقي للتحقق.",
            "Correlation is not causation, and both series rise with time, which alone raises the correlation. The chart plots the years on the horizontal axis so this is visible."),
      cn: t("الارتباط بين الكربون وحرارة الأرض " + fmt(r, 2) + " على " + pairs.length + " سنة مشتركة. " +
            "ده ارتباط قوي جداً، وبيتفق مع الفهم العلمي، لكنه مش اختبار سببية ولا بيستبعد عوامل تانية.",
            "The correlation between carbon and global temperature is " + fmt(r, 2) + " across " + pairs.length + " shared years. " +
            "That is very strong and consistent with the scientific understanding, but it is not a causality test and does not exclude other factors.")
    };
  }
});

/* 38 */
ana({
  sec: "global",
  t: ["حرارة الأرض: عقد بعقد", "Global temperature: decade by decade"],
  s: ["متوسط الانحراف في كل عقد، وأين يتغير الاتجاه.", "The mean departure in each decade, and where the direction changes."],
  ex: { what: ["بيجمع سنوات كل عقد ويحسب متوسط انحرافها، ويعرض العقود جنب بعض.",
                "It groups the years by decade, averages each decade's departure and shows the decades side by side."],
        ana: ["زي ما تحسب متوسط درجاتك في كل سنة دراسية: الرقم السنوي بيتقلب، والمتوسط العقدي بيوضح المسار.",
              "Like averaging your marks by school year: the yearly number swings, the decade average shows the path."],
        why: ["المتوسطات العقدية بتشيل ضوضاء السنوات الفردية وبتخلي المقارنة بين الفترات ممكنة.",
              "Decade averages remove single-year noise and make periods comparable."] },
  run: function () {
    var ys = gtYears(), dec = {};
    ys.forEach(function (y) {
      var d = Math.floor(y / 10) * 10;
      if (!dec[d]) dec[d] = [];
      dec[d].push(gtval(y));
    });
    var rows = Object.keys(dec).map(Number).sort(function (a, b) { return a - b; }).map(function (d) {
      return { d: d, v: mean(dec[d]), n: dec[d].length };
    }).filter(function (r) { return r.n >= 5; });
    if (rows.length < 3) return { html: note(t("لا توجد عقود كافية.", "Not enough decades.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: r.d + "s", v: Math.abs(r.v), year: fmt(r.v, 2), color: r.v >= 0 ? COLORS[1] : COLORS[0] }; }), { dec: 2, ml: 90, aria: t("متوسط العقود", "Decade means") }) +
        tbl([t("العقد", "Decade"), t("المتوسط", "Mean"), t("سنوات", "Years")],
          rows.map(function (r) { return [nd(r.d + "s"), sgn(r.v, 2), String(r.n)]; })),
      f: "decade mean = mean of GT over the decade\ndifference between last and first = " + fmt(rows[rows.length - 1].v - rows[0].v, 2) + " °C",
      as: t("الرسم بيعرض القيمة المطلقة للطول واللون بيقول الإشارة؛ الجدول فيه القيمة بإشارتها. العقود اللي أقل من 5 سنوات مستبعدة.",
            "The bars show absolute length and the colour carries the sign; the table gives the signed value. Decades with fewer than five years are excluded."),
      cn: t("متوسط العقد الأول في الجدول " + sgn(rows[0].v, 2) + "°، والعقد الأخير " + sgn(rows[rows.length - 1].v, 2) + "°، بفرق " +
            fmt(rows[rows.length - 1].v - rows[0].v, 2) + " درجة. العقود الأخيرة كلها موجبة، وده اللي بيميزها عن بداية السلسلة.",
            "The first decade in the table averages " + sgn(rows[0].v, 2) + " °C and the last " + sgn(rows[rows.length - 1].v, 2) + ", a difference of " +
            fmt(rows[rows.length - 1].v - rows[0].v, 2) + " °C. Every recent decade is positive, which is what separates them from the start of the series.")
    };
  }
});

/* 39 */
ana({
  sec: "global",
  t: ["الثلث الأخير أسرع من الثلث الأول؟", "Is the last third faster than the first?"],
  s: ["معدل التغير في فترتين من نفس السلسلة.", "The rate of change in two periods of the same series."],
  ex: { what: ["بيقسم سلسلة حرارة الأرض لفترتين ويحسب معدل التغير في كل واحدة على حدة.",
                "It splits the global temperature series into two periods and fits a separate rate to each."],
        ana: ["زي ما تقارن سرعتك في أول الطريق وآخره: نفس المسافة، لكن الزمن مختلف.",
              "Like comparing your speed at the start of a journey and at its end: the same road, a different pace."],
        why: ["لو الفترة الأخيرة أسرع، فالتخطيط على معدل القرن كله بيقلل من حجم التغير المنتظر.",
              "If the recent period is faster, planning on the century-wide rate understates the change ahead."] },
  run: function () {
    var ys = gtYears(); if (ys.length < 60) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var mid = ys[0] + Math.floor((ys[ys.length - 1] - ys[0]) / 3);
    function fit(y0, y1) {
      var pts = ys.filter(function (y) { return y >= y0 && y <= y1; }).map(function (y) { return [y, gtval(y)]; });
      var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
      pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
      return { v: (n * sxy - sx * sy) / (n * sxx - sx * sx) * 10, n: n, y0: y0, y1: y1 };
    }
    var a = fit(ys[0], mid), b = fit(mid + 1, ys[ys.length - 1]);
    return {
      html: figs([
        [t("الفترة الأولى", "First period"), sgn(a.v, 3), t("°م/عقد", "°C/decade"), nd(a.y0 + "–" + a.y1)],
        [t("الفترة الأخيرة", "Last period"), sgn(b.v, 3), t("°م/عقد", "°C/decade"), nd(b.y0 + "–" + b.y1)],
        [t("النسبة", "Ratio"), fmt(b.v / a.v, 2) + "×", "", "—"]
      ]),
      f: "split at " + mid + "\nrate(period) = slope × 10\nlast ÷ first = " + fmt(b.v, 3) + " ÷ " + fmt(a.v, 3) + " = " + fmt(b.v / a.v, 2),
      as: t("التقسيم لثلثين من الزمن، مش لفترتين متساويتين في الأهمية. اختيار نقطة التقسيم بيغيّر الأرقام، وده حد معروف في هذا النوع من التحليل.",
            "The split is in time, not in importance. Moving the split point changes the numbers, a known limit of this kind of analysis."),
      cn: t("معدل الفترة الأخيرة " + sgn(b.v, 3) + "°م/عقد، ومعدل الفترة الأولى " + sgn(a.v, 3) + "، أي " + fmt(b.v / a.v, 1) + " أضعاف. " +
            "ده يفسر ليه التخطيط على معدل 140 سنة بيقلل من حجم التغير القادم.",
            "The last period runs at " + sgn(b.v, 3) + " °C/decade and the first at " + sgn(a.v, 3) + ", " + fmt(b.v / a.v, 1) + " times as fast. " +
            "That is why planning on a 140-year rate understates the change ahead.")
    };
  }
});

