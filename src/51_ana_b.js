/* ============================================================================
   الجزء 5ب من 6: التحليلات 14–30 — المقارنة بين المدن، والمواسم والتطرف
   ========================================================================== */
sec("cities", "المدن والمقارنة", "Cities and comparison");

/* 14 */
ana({
  sec: "cities",
  t: ["ترتيب المدن بآخر متوسط حرارة", "Cities ranked by their latest annual mean"],
  s: ["كل محطة بآخر سنة متاحة عندها، مع السنة وعدد السنوات.", "Each station at its latest available year, with that year and the count of years."],
  ex: { what: ["بياخد آخر متوسط سنوي لكل محطة في اللقطة، ويرتب المحطات من الأسخن للأبرد.",
                "It takes each station's latest annual mean and ranks the stations hottest to coolest."],
        ana: ["زي ما تصف مدن على ميزان حرارة واحد، كل واحدة بآخر قراءة عندها، وتكتب تاريخ كل قراءة.",
              "Like lining cities up on one thermometer, each with its latest reading, with the date of each reading written beside it."],
        why: ["الترتيب بيوصف اختلاف المكان، وبيوضح إن المنطقة فيها مدن بفارق عشر درجات، فمتوسط «المنطقة» رقم مضلل.",
              "The ranking describes how places differ, and shows a ten-degree spread inside the region, which makes a single “regional average” misleading."] },
  run: function () {
    var rows = rankAt("TMEAN", 9999);
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.sid), v: r.v, year: r.y, color: scolor(r.sid) }; }), { dec: 1, ml: 160, aria: t("آخر متوسط حرارة", "Latest annual mean") }) +
        tbl([t("المحطة", "Station"), t("الدولة", "Country"), t("القيمة", "Value"), t("السنة", "Year"), t("سنوات", "Years")],
          rows.map(function (r) { return [esc(sname(r.sid)), esc(cname(r.sid)), fmt(r.v, 1), nd(String(r.y)), String(coverage("TMEAN", r.sid).n)]; })),
      f: "rank = sort of latest(TMEAN, station) descending\nspread = max − min = " + fmt(rows[0].v - rows[rows.length - 1].v, 1) + " °C",
      as: t("السنوات مختلفة (مذكورة في الجدول)، والمحطات في مطارات أو مواقع حضرية، فكل رقم يخص موقعه.",
            "The years differ (shown in the table) and the stations sit at airports or urban sites, so each number belongs to its own site."),
      cn: t("أسخن محطة في آخر سنة عندها " + sname(rows[0].sid) + " بـ" + fmt(rows[0].v, 1) + "° (" + rows[0].y + ")، وأبردها " + sname(rows[rows.length - 1].sid) +
            " بـ" + fmt(rows[rows.length - 1].v, 1) + "° (" + rows[rows.length - 1].y + ")، بفارق " + fmt(rows[0].v - rows[rows.length - 1].v, 1) + " درجة داخل منطقة واحدة.",
            "The hottest station at its latest year is " + sname(rows[0].sid) + " at " + fmt(rows[0].v, 1) + " °C (" + rows[0].y + ") and the coolest is " +
            sname(rows[rows.length - 1].sid) + " at " + fmt(rows[rows.length - 1].v, 1) + " °C (" + rows[rows.length - 1].y + "), a spread of " +
            fmt(rows[0].v - rows[rows.length - 1].v, 1) + " °C inside one region.")
    };
  }
});

/* 15 */
ana({
  sec: "cities",
  t: ["ترتيب المدن بسرعة الدفء", "Cities ranked by how fast they are warming"],
  s: ["معدل التغير لكل محطة، مع عدد السنوات التي بُني عليها.", "Each station's rate of change, with the number of years behind it."],
  ex: { what: ["بيحسب ميل خط الانحدار لمتوسط الحرارة السنوي في كل محطة، ويضربه في 10 ليكون لكل عقد.",
                "It fits a straight line to each station's annual mean and multiplies the slope by ten to give a per-decade rate."],
        ana: ["زي ما تقارن سرعة السخونة في أواني على نار واحدة: اللي فيه مية أقل بيسخن أسرع.",
              "Like comparing how fast pots on one stove heat up: the one with less water heats faster."],
        why: ["سرعة الدفء هي اللي بتحدد إمتى تحتاج المدينة تدابير جديدة، والمدينة الأبطأ مش بالضرورة الأقل خطراً.",
              "The rate decides when a city needs new measures, and the slowest-warming city is not necessarily the least at risk."] },
  run: function () {
    var rows = SC.map(function (s) { return { s: s, tr: trend("TMEAN", s) }; })
      .filter(function (r) { return r.tr.ok; })
      .sort(function (a, b) { return b.tr.perDecade - a.tr.perDecade; });
    if (rows.length < 3) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.tr.perDecade, year: r.tr.n + " " + t("سنة", "yrs"), color: scolor(r.s) }; }),
        { dec: 2, ml: 160, aria: t("معدل الدفء", "Warming rate") }) +
        tbl([t("المحطة", "Station"), t("المعدل", "Rate"), t("السنوات", "Years"), t("المدى", "Span"), t("R²", "R²")],
          rows.map(function (r) { return [esc(sname(r.s)), sgn(r.tr.perDecade, 2), String(r.tr.n), r.tr.y0 + "–" + r.tr.y1, fmt(r.tr.r2, 2)]; })),
      f: "rate(s) = slope of TMEAN(s) × 10  (least squares over all complete years)\nfastest = " + fmt(rows[0].tr.perDecade, 3) + ", slowest = " + fmt(rows[rows.length - 1].tr.perDecade, 3),
      as: t("كل معدل محسوب على مدى مختلف، وبعض المحطات عندها 14 سنة فقط. الرقم بلا عدد السنوات مضلل، فالاتنين معروضان معاً.",
            "Each rate covers a different span and some stations have only 14 years. A rate without its year count misleads, so both are shown."),
      cn: t("أسرع معدل عند " + sname(rows[0].s) + " (" + sgn(rows[0].tr.perDecade, 2) + "°م/عقد، " + rows[0].tr.n + " سنة)، وأبطأه عند " +
            sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].tr.perDecade, 2) + "، " + rows[rows.length - 1].tr.n + " سنة). " +
            "المحطات ذات السجل القصير بتطلع معدلات أعلى أو أقل بسهولة، فلازم تُقرأ مع عمود السنوات.",
            "The fastest rate is " + sname(rows[0].s) + " (" + sgn(rows[0].tr.perDecade, 2) + " °C/decade over " + rows[0].tr.n + " years) and the slowest " +
            sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].tr.perDecade, 2) + " over " + rows[rows.length - 1].tr.n + " years). " +
            "Stations with short records produce high or low rates more easily, so the year column must be read with them.")
    };
  }
});

/* 16 */
ana({
  sec: "cities",
  t: ["أيام 40 درجة وأكثر: أين تصبح الحرارة خطراً", "Days at 40 °C and above: where heat becomes danger"],
  s: ["عدد الأيام في آخر سنة متاحة لكل محطة.", "The count in each station's latest available year."],
  ex: { what: ["بيعد الأيام اللي وصلت فيها أعلى حرارة إلى 40 درجة، ويعرض العدد لكل محطة في آخر سنة عندها.",
                "It counts the days whose maximum reached 40 °C and shows each station's count in its latest year."],
        ana: ["زي ما تعد الأيام اللي ماقدرتش تخرج فيها من البيت قبل المغرب.",
              "Like counting the days you could not leave the house before sunset."],
        why: ["40 درجة حدّ بتتغير عنده حياة الناس: الشغل في الخارج، والأجهزة، والمستشفيات.",
              "Forty degrees is a threshold where daily life changes: outdoor work, equipment, hospitals."] },
  run: function () {
    var rows = rankAt("HOT40", 9999);
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.sid), v: r.v, year: r.y, color: scolor(r.sid) }; }), { dec: 0, ml: 160, aria: t("أيام 40", "Days at 40") }),
      f: "count = days with TMAX ≥ 40.0 °C in the station's latest complete year",
      as: t("بعض المحطات عندها صفر أيام في آخر سنة، وده رقم حقيقي مش فراغ؛ الفراغ يظهر كـ«—» فقط لو السنة غير مكتملة.",
            "Some stations have zero days in their latest year, and that is a real value, not a gap; a gap appears as a dash only when the year is incomplete."),
      cn: t("أعلى عدد أيام 40 درجة عند " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 0) + " يوماً في " + rows[0].y + ")، وأدنى عدد عند " +
            sname(rows[rows.length - 1].sid) + " (" + fmt(rows[rows.length - 1].v, 0) + " في " + rows[rows.length - 1].y + "). " +
            "المدن الساحلية بتقل فيها الأيام دي حتى لو متوسطها السنوي مرتفع، لأن البحر بيسقف الحرارة.",
            "The most days at 40 °C is " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 0) + " days in " + rows[0].y + ") and the fewest is " +
            sname(rows[rows.length - 1].sid) + " (" + fmt(rows[rows.length - 1].v, 0) + " in " + rows[rows.length - 1].y + "). " +
            "Coastal cities see few such days even when their annual mean is high, because the sea caps the temperature.")
    };
  }
});

/* 17 */
ana({
  sec: "cities",
  t: ["الليالي التي لا تقل عن 25 درجة", "Nights that do not fall below 25 °C"],
  s: ["أين ينام الناس في جو لا يبرد، وكم ليلة في السنة.", "Where people sleep in air that does not cool, and for how many nights."],
  ex: { what: ["بيعد الليالي اللي مابقاش فيها أدنى حرارة أقل من 25 درجة في آخر سنة مكتملة لكل محطة.",
                "It counts the nights whose minimum stayed at or above 25 °C in each station's latest complete year."],
        ana: ["زي ما تعد الليالي اللي المروحة فيها شغالة لآخر الليل.",
              "Like counting the nights the fan ran until morning."],
        why: ["الليالي غير المبردة هي اللي بترفع الوفيات في موجات الحر، وأكتر من حرارة النهار في بعض الدراسات.",
              "Nights without cooling are what raise deaths in heat waves, sometimes more than daytime heat."] },
  run: function () {
    var rows = rankAt("TROP25", 9999);
    if (!rows.length) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.sid), v: r.v, year: r.y, color: scolor(r.sid) }; }), { dec: 0, ml: 160, aria: t("ليالي 25", "Nights at 25") }),
      f: "count = nights with TMIN ≥ 25.0 °C in the latest complete year (≥300 valid TMIN days)",
      as: t("العدد بيخص الليالي المسجلة في السنة المكتملة، والسنة تختلف بين محطة وأخرى كما هو مكتوب.",
            "The count covers recorded nights in the complete year, and the year differs between stations as shown."),
      cn: t("أكثر ليالي 25 درجة عند " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 0) + " ليلة في " + rows[0].y + "). " +
            "المدن اللي متوسطها السنوي مش الأعلى ممكن تطلع فيها الليالي الحارة عالية، لأن الرطوبة بتمنع الليل من البرودة.",
            "The most nights at or above 25 °C is " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 0) + " nights in " + rows[0].y + "). " +
            "Cities whose annual mean is not the highest can still have many warm nights, because humidity stops the night cooling.")
    };
  }
});

/* 18 */
ana({
  sec: "cities",
  t: ["الصقيع: مين عنده صقيع أصلاً؟", "Frost: which stations have any at all?"],
  s: ["أقصى عدد أيام صقيع في أي سنة، وأقل عدد، لكل محطة عندها صقيع.", "The highest and lowest annual frost-day counts for every station that has any."],
  ex: { what: ["بيدور في سلسلة أيام الصقيع لكل محطة، ويطلع أعلى عدد في سنة، وأقل عدد، ويستبعد المحطات اللي مالهاش أي صقيع.",
                "It scans each station's frost-day series for the highest and lowest annual count and leaves out stations with none."],
        ana: ["زي ما تسأل: مين في العيلة عمره ما شاف تلج؟ الإجابة نفسها معلومة.",
              "Like asking who in the family has never seen snow: the answer is itself information."],
        why: ["الصقيع بيحدد المحاصيل والمواعيد الزراعية، وغيابه من مدينة ساحلية مش خبر حلو لمدينة تانية.",
              "Frost sets crops and planting dates, and its absence in a coastal city is not good news for another city."] },
  run: function () {
    var rows = [];
    SC.forEach(function (s) {
      var ser = SER["FROST"] && SER["FROST"][s];
      if (!ser) return;
      var ys = Object.keys(ser).map(Number), vals = ys.map(function (y) { return ser[y]; });
      var mx = Math.max.apply(null, vals);
      if (mx <= 0) return;
      rows.push({ s: s, max: mx, y: ys[vals.indexOf(mx)], n: ys.length });
    });
    rows.sort(function (a, b) { return b.max - a.max; });
    if (!rows.length) return { html: note(t("لا توجد أيام صقيع في اللقطة.", "No frost days in the snapshot.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.max, year: r.y, color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("أيام الصقيع", "Frost days") }) +
        tbl([t("المحطة", "Station"), t("أقصى عدد", "Highest"), t("في سنة", "In year"), t("سنوات بقيمة", "Years")],
          rows.map(function (r) { return [esc(sname(r.s)), fmt(r.max, 0), nd(String(r.y)), String(r.n)]; })),
      f: "max frost days = max over years of (days with TMIN ≤ 0.0 °C)\nstations with zero in every year are left out",
      as: t("الرقم أقصى ما وصلت له المحطة، مش المتوسط. المحطات اللي مالهاش صقيع مش في الجدول، ومش معناها صفر مسجل.",
            "The figure is the station's maximum, not its average. Stations with no frost are not in the table, which is not the same as a recorded zero."),
      cn: t("الصقيع موجود في " + rows.length + " محطة من " + SC.length + "، وأعلى عدد عند " + sname(rows[0].s) + " (" + fmt(rows[0].max, 0) + " يوماً في " + rows[0].y + "). " +
            "المدن الساحلية والاستوائية مالهاش صقيع في السجل، فمقارنتها بالمدن الداخلية في هذا المؤشر غير ممكنة.",
            "Frost appears at " + rows.length + " of " + SC.length + " stations, the highest being " + sname(rows[0].s) + " (" + fmt(rows[0].max, 0) + " days in " + rows[0].y + "). " +
            "Coastal and tropical cities have none in the record, so comparing them with inland cities on this indicator is not possible.")
    };
  }
});

/* 19 */
ana({
  sec: "cities",
  t: ["المدى اليومي: أي مدينة أوسع فرقاً بين الضهر والليل؟", "Diurnal range: which city swings most between noon and night?"],
  s: ["الفرق بين متوسط أعلى حرارة ومتوسط أدنى حرارة، آخر سنة مكتملة لكل محطة.", "The gap between the mean daily maximum and minimum in each station's latest complete year."],
  ex: { what: ["بيحسب الفرق بين متوسط أعلى حرارة ومتوسط أدنى حرارة في نفس السنة، لكل محطة، ويعرضه مرتباً.",
                "It computes the gap between the mean daily maximum and minimum in the same year for every station and ranks it."],
        ana: ["زي الفرق بين جو الضهر وجو نص الليل: في الصحراء كبير، وعلى البحر صغير.",
              "Like the difference between noon and midnight air: large in the desert, small by the sea."],
        why: ["المدى بيوصف نوع المناخ أكتر من متوسطه، وبيحدد احتياج التبريد بالليل والتدفئة بالفجر.",
              "The range describes the kind of climate better than its mean and sets night cooling and dawn heating needs."] },
  run: function () {
    var rows = rankAt("DTR", 9999);
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.sid), v: r.v, year: r.y, color: scolor(r.sid) }; }), { dec: 1, ml: 160, aria: t("المدى اليومي", "Diurnal range") }),
      f: "DTR(y) = TMAXM(y) − TMINM(y)\nrank descending = " + fmt(rows[0].v, 1) + " … " + fmt(rows[rows.length - 1].v, 1),
      as: t("المدى محسوب من متوسطين سنويين، ومش بيتحسب لو واحد منهم ناقص في تلك السنة.",
            "The range is built from two annual means and is not computed when either is missing in that year."),
      cn: t("أوسع مدى عند " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 1) + " درجة في " + rows[0].y + ") وأضيقه عند " + sname(rows[rows.length - 1].sid) +
            " (" + fmt(rows[rows.length - 1].v, 1) + " في " + rows[rows.length - 1].y + "). الفرق بينهم هو الفرق بين مناخ صحراوي ومناخ ساحلي رطب.",
            "The widest range is " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 1) + " °C in " + rows[0].y + ") and the narrowest " + sname(rows[rows.length - 1].sid) +
            " (" + fmt(rows[rows.length - 1].v, 1) + " in " + rows[rows.length - 1].y + "). The gap between them is the gap between desert and humid coastal climates.")
    };
  }
});

/* 20 */
ana({
  sec: "cities",
  t: ["الفارق بين أسخن وأبرد مدينة في نفس السنة", "The gap between the hottest and coolest city in one year"],
  s: ["سنة واحدة مشتركة بين أكبر عدد من المحطات، والفرق بين طرفيها.", "One year shared by the most stations, and the gap between its two ends."],
  ex: { what: ["بيدور على أحدث سنة فيها قيم مكتملة لأكبر عدد من المحطات، ويحسب الفرق بين أعلى قيمة وأدنى قيمة فيها.",
                "It finds the most recent year with complete values at the most stations and computes the gap between its highest and lowest values."],
        ana: ["زي ما تصوّر حي كامل في يوم واحد: نفس اليوم، لكن كل مكان بحرارته.",
              "Like photographing a whole district on one day: the same day, each place with its own temperature."],
        why: ["المقارنة في سنة واحدة بتشيل أثر الزمن، وبتخلي الفرق بين الأماكن هو اللي ظاهر.",
              "A same-year comparison removes the effect of time and leaves the difference between places."] },
  run: function () {
    var best = null;
    for (var y = 2025; y >= 1980; y--) {
      var vals = SC.map(function (s) { return { s: s, v: val("TMEAN", s, y) }; }).filter(function (x) { return x.v !== null; });
      if (vals.length >= 6) { best = { y: y, vals: vals }; break; }
    }
    if (!best) return { html: note(t("لا توجد سنة مشتركة كافية.", "No sufficiently shared year.")) };
    best.vals.sort(function (a, b) { return b.v - a.v; });
    return {
      html: figs([
        [t("السنة", "Year"), nd(String(best.y)), "", t("مشتركة بين " + best.vals.length + " محطة", "shared by " + best.vals.length + " stations")],
        [t("الأسخن", "Hottest"), fmt(best.vals[0].v, 1) + "°", esc(sname(best.vals[0].s)), nd("TMEAN")],
        [t("الأبرد", "Coolest"), fmt(best.vals[best.vals.length - 1].v, 1) + "°", esc(sname(best.vals[best.vals.length - 1].s)), nd("TMEAN")],
        [t("الفارق", "Gap"), fmt(best.vals[0].v - best.vals[best.vals.length - 1].v, 1) + "°", "", "—"]
      ]),
      f: "year = most recent year with complete TMEAN at ≥6 stations\ngap = max(TMEAN(y)) − min(TMEAN(y)) = " + fmt(best.vals[0].v, 2) + " − " + fmt(best.vals[best.vals.length - 1].v, 2),
      as: t("المحطات المشاركة في السنة دي أقل من كل المحطات، والعدد مذكور. الفارق بيوصف المحطات المتاحة في تلك السنة، مش المنطقة كلها.",
            "Fewer than all stations contribute in that year and the count is stated. The gap describes the stations available in that year, not the whole region."),
      cn: t("في سنة " + best.y + "، الفارق بين " + sname(best.vals[0].s) + " و" + sname(best.vals[best.vals.length - 1].s) + " كان " +
            fmt(best.vals[0].v - best.vals[best.vals.length - 1].v, 1) + " درجة، على " + best.vals.length + " محطة.",
            "In " + best.y + " the gap between " + sname(best.vals[0].s) + " and " + sname(best.vals[best.vals.length - 1].s) + " was " +
            fmt(best.vals[0].v - best.vals[best.vals.length - 1].v, 1) + " °C across " + best.vals.length + " stations.")
    };
  }
});

/* 21 */
ana({
  sec: "cities",
  t: ["الساحل مقابل الداخل: مين بيسخن أسرع؟", "Coast against inland: which warms faster?"],
  s: ["متوسط معدل التغير في مجموعتين محددتين بالاسم.", "The average rate in two groups named explicitly."],
  ex: { what: ["بيقسم المحطات لمجموعتين: ساحلية وداخلية، ويحسب متوسط معدل التغير في كل مجموعة.",
                "It splits the stations into a coastal group and an inland group and averages the rate in each."],
        ana: ["زي ما تقارن حرارة أوضة شباكها على البحر بأوضة في نص البيت: البحر بيمتص الحرارة بالنهار وبيرجعها بالليل.",
              "Like comparing a room with a window on the sea to a room inside: the sea absorbs heat by day and gives it back at night."],
        why: ["لو الساحل بيسخن أبطأ، فخطط التكيّف في الداخل أولى، والعكس صحيح.",
              "If the coast warms more slowly, inland adaptation comes first, and the reverse."] },
  run: function () {
    var coast = ["EGM00062318", "SA000041024", "MOM00060155", "TUM00017300", "SFM00068816", "TSM00060715", "AG000060390", "KU000405820", "AEM00041217", "LYE00147744"];
    var inland = ["62366099999", "EG000062414", "EGM00062387", "JOM00040265"];
    function avg(list) {
      var rs = list.map(function (s) { return trend("TMEAN", s); }).filter(function (t) { return t.ok; });
      return { n: rs.length, v: mean(rs.map(function (t) { return t.perDecade; })) };
    }
    var a = avg(coast), b = avg(inland);
    return {
      html: figs([
        [t("الساحل", "Coast"), sgn(a.v, 2), t("°م/عقد", "°C/decade"), nd(String(a.n)) + " " + t("محطة", "stations")],
        [t("الداخل", "Inland"), sgn(b.v, 2), t("°م/عقد", "°C/decade"), nd(String(b.n)) + " " + t("محطة", "stations")],
        [t("الفرق", "Difference"), sgn(b.v - a.v, 2), t("°م/عقد", "°C/decade"), "—"]
      ]) +
        cap(t("المجموعة الساحلية: الإسكندرية، جدة، الدار البيضاء، أنطاليا، كيب تاون، تونس، الجزائر، الكويت، أبوظبي، طرابلس. الداخلية: القاهرة، أسوان، المنيا، إربد.",
              "Coastal group: Alexandria, Jeddah, Casablanca, Antalya, Cape Town, Tunis, Algiers, Kuwait City, Abu Dhabi, Tripoli. Inland: Cairo, Aswan, Minya, Irbid.")),
      f: "coastal mean = mean(rate of " + a.n + " coastal stations) = " + fmt(a.v, 3) + "\ninland mean = mean(rate of " + b.n + " inland stations) = " + fmt(b.v, 3),
      as: t("التقسيم اختيار هذا البرنامج بناءً على موقع المحطة بالنسبة للبحر، ومش تصنيف رسمي من NOAA. والمتوسط بين محطات مش متوسط للمنطقة.",
            "The grouping is this app's choice based on the station's position relative to the sea, not an official NOAA classification. An average over stations is not a regional average."),
      cn: t("متوسط معدل الساحل " + sgn(a.v, 2) + "°م/عقد، والداخل " + sgn(b.v, 2) + "°م/عقد. " +
            (b.v > a.v ? "الداخل أسرع في هذه اللقطة، وهو ما يتفق مع إن المدن الداخلية أقل تعرضاً لتلطيف البحر." : "الساحل أسرع في هذه اللقطة، وده يستدعي سؤالاً عن نمو المدن الساحلية وموقع محطاتها."),
            "The coastal average is " + sgn(a.v, 2) + " °C/decade and the inland average " + sgn(b.v, 2) + ". " +
            (b.v > a.v ? "Inland is faster in this snapshot, consistent with inland cities getting less moderation from the sea." : "The coast is faster in this snapshot, which raises a question about coastal city growth and station siting."))
    };
  }
});

/*__B_END__*/
