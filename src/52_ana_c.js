/* ============================================================================
   الجزء 5ج من 6: التحليلات 22–30 — المواسم والتطرف
   ========================================================================== */
sec("season", "المواسم والتطرف", "Seasons and extremes");

/* 22 */
ana({
  sec: "season",
  t: ["القاهرة: شكل السنة في شهر واحد لكل صف", "Cairo: the shape of the year, one month per step"],
  s: ["متوسط الحرارة في كل شهر، وأحر شهر وأبرد شهر.", "The mean temperature in each month, and the hottest and coldest month."],
  ex: { what: ["بيحسب متوسط الحرارة لكل شهر من شهور السنة على مدى ثلاثين سنة، ويحدد أحر شهر وأبرد شهر.",
                "It averages each calendar month over thirty years and identifies the hottest and coldest month."],
        ana: ["زي ما ترسم شكل اليوم: برد الفجر، حرّ الضهر، وبرودة الليل. الشكل ده هو المناخ، مش حالة يوم.",
              "Like drawing the shape of a day: cold at dawn, hot at noon, cool at night. That shape is climate, not one day's weather."],
        why: ["شكل السنة بيحدد مواعيد الزراعة والمدارس والبناء، وتغيّره أهم من رقم سنة واحدة.",
              "The shape of the year sets farming, school and construction calendars, and its shift matters more than one year's number."] },
  run: function () {
    var cl = META.clim["62366099999"] || {};
    var vals = [], MN = isAr() ? ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"]
                               : ["January","February","March","April","May","June","July","August","September","October","November","December"];
    for (var m = 1; m <= 12; m++) if (cl[String(m)] !== undefined) vals.push({ m: m, v: cl[String(m)] });
    if (vals.length < 12) return { html: note(t("لا توجد تغطية كافية لكل الشهور.", "Not enough coverage for all months.")) };
    var hi = vals[0], lo = vals[0];
    vals.forEach(function (x) { if (x.v > hi.v) hi = x; if (x.v < lo.v) lo = x; });
    var series = [{ label: t("القاهرة", "Cairo"), color: COLORS[0], vals: (function () { var o = {}; vals.forEach(function (x) { o[x.m] = x.v; }); return o; })() }];
    return {
      html: svgSeason(series, { aria: t("متوسط الحرارة الشهري", "Monthly mean temperature") }) +
        figs([
          [t("أحر شهر", "Hottest month"), fmt(hi.v, 1), "°م", esc(MN[hi.m - 1])],
          [t("أبرد شهر", "Coldest month"), fmt(lo.v, 1), "°م", esc(MN[lo.m - 1])],
          [t("سعة السنة", "Annual amplitude"), fmt(hi.v - lo.v, 1), "°م", t("أحر ناقص أبرد", "hottest minus coldest")]
        ]),
      f: "monthly(m) = mean of that month over 1991–2020 (≥15 years)\namplitude = max(monthly) − min(monthly) = " + fmt(hi.v, 1) + " − " + fmt(lo.v, 1) + " = " + fmt(hi.v - lo.v, 1),
      as: t("المتوسط على 1991–2020، ومش بيتضمن سنة واحدة بعينها. الشهور اللي عندها أقل من 15 سنة مش داخلة.",
            "Averages cover 1991–2020, not any single year. Months with fewer than 15 years are excluded."),
      cn: t("أحر شهر في القاهرة " + MN[hi.m - 1] + " بمتوسط " + fmt(hi.v, 1) + "°، وأبرد شهر " + MN[lo.m - 1] + " بـ" + fmt(lo.v, 1) +
            "°، بسعة " + fmt(hi.v - lo.v, 1) + " درجة. السعة دي هي اللي بتحدد حجم احتياج التبريد والتدفئة على مدار السنة.",
            "Cairo's hottest month is " + MN[hi.m - 1] + " at " + fmt(hi.v, 1) + " °C and its coldest " + MN[lo.m - 1] + " at " + fmt(lo.v, 1) +
            ", an amplitude of " + fmt(hi.v - lo.v, 1) + " °C. That amplitude sets the size of year-round cooling and heating demand.")
    };
  }
});

/* 23 */
ana({
  sec: "season",
  t: ["أسوان والقاهرة: نفس الشكل بسعة مختلفة", "Aswan and Cairo: the same shape with a different amplitude"],
  s: ["متوسط كل شهر في المدينتين على نفس الرسم.", "Each month's mean in both cities on the same chart."],
  ex: { what: ["بيعرض متوسط الحرارة الشهري في القاهرة وأسوان على نفس المحور، عشان الفرق في السعة يبان بالعين.",
                "It plots the monthly means of Cairo and Aswan on the same axis so the difference in amplitude is visible."],
        ana: ["زي ما تحط مسطرتين جنب بعض: الطول مختلف، والتدرج مختلف، لكن الاتجاه واحد.",
              "Like putting two rulers side by side: different lengths, different scales, the same direction."],
        why: ["المدينة اللي سعتها أكبر بتحتاج تجهيزات مختلفة تماماً عن اللي سعتها أصغر، حتى لو المتوسط واحد.",
              "A city with a bigger amplitude needs entirely different preparations from one with a smaller amplitude, even at the same mean."] },
  run: function () {
    var out = ["62366099999", "EG000062414"].map(function (s) {
      var cl = META.clim[s] || {}, vals = {};
      for (var m = 1; m <= 12; m++) if (cl[String(m)] !== undefined) vals[m] = cl[String(m)];
      return { label: sname(s), color: scolor(s), vals: vals, n: Object.keys(vals).length };
    }).filter(function (x) { return x.n === 12; });
    if (out.length < 2) return { html: note(t("لا توجد تغطية كافية.", "Not enough coverage.")) };
    var amp = out.map(function (x) {
      var vs = Object.keys(x.vals).map(function (m) { return x.vals[m]; });
      return { label: x.label, v: Math.max.apply(null, vs) - Math.min.apply(null, vs), color: x.color };
    });
    return {
      html: svgSeason(out, { aria: t("متوسط شهري", "Monthly means") }) + legend(out.map(function (x) { return { label: x.label, color: x.color }; })) +
        figs(amp.map(function (a) { return [t("سعة " + a.label, "Amplitude " + a.label), fmt(a.v, 1), "°م", "—"]; })),
      f: "amplitude(city) = max(monthly mean) − min(monthly mean)",
      as: t("الفترتان مختلفتان لأن كل محطة تستخدم أفضل 30 سنة متاحة لها، ومكتوب تحت الرسم إن الفترة تختلف.",
            "The periods differ because each station uses its own best 30 years, and the note under the chart says so."),
      cn: t("سعة أسوان " + fmt(amp[1].v, 1) + " درجة وسعة القاهرة " + fmt(amp[0].v, 1) + " درجة. الجنوب بيسخن أكثر بالنهار وبيبرد أكثر بالليل، فالتجهيزات اللازمة له مش نسخة من القاهرة.",
            "Aswan's amplitude is " + fmt(amp[1].v, 1) + " °C and Cairo's " + fmt(amp[0].v, 1) + " °C. The south heats more by day and cools more at night, so its needs are not a copy of Cairo's.")
    };
  }
});

/* 24 */
anaChange({
  sec: "season", code: "TWIN", sid: "62366099999", yMin: 1940,
  t: ["القاهرة: الشتاء بقى أدفأ؟", "Cairo: has winter become warmer?"],
  s: ["متوسط ديسمبر–فبراير، أوله وآخره، ومعدله لكل عقد.", "The December–February mean, its first and last value, and its per-decade rate."],
  ex: { what: ["بيحسب متوسط الشتاء (ثلاثة شهور كاملة) لكل سنة، ويقارن أول قيمة بآخر قيمة ويحسب المعدل.",
                "It computes a full three-month winter mean for each year, compares the first with the last and fits a rate."],
        ana: ["زي ما تلاحظ إنك بقيت بتشغّل الدفاية متأخر كل سنة: مش برد شديد، لكن البرد بيبدأ متأخر.",
              "Like noticing you switch the heater on later each year: not extreme cold, but the cold starts later."],
        why: ["الشتاء الدافئ بيغيّر المحاصيل الشتوية والآفات والحاجة للتدفئة، وبيقلل الثلج في الجبال.",
              "A warmer winter changes winter crops, pests and heating needs, and reduces mountain snow."] },
  cn: function (g) { return "متوسط شتاء القاهرة تغير " + sgn(g.d, 1) + " درجة بين " + g.y0 + " و" + g.y1 + ". الشتاء هنا ثلاثة شهور كاملة، وأي سنة ناقصة شهراً خارج الحساب."; },
  cnEn: function (g) { return "Cairo's winter mean changed " + sgn(g.d, 1) + " °C between " + g.y0 + " and " + g.y1 + ". Winter here is three complete months, and any year missing a month is excluded."; }
});

/* 25 */
anaChange({
  sec: "season", code: "TSUM", sid: "62366099999", yMin: 1940,
  t: ["القاهرة: الصيف بقى أسخن؟", "Cairo: has summer become hotter?"],
  s: ["متوسط يونيو–أغسطس، أوله وآخره، ومعدله لكل عقد.", "The June–August mean, its first and last value, and its per-decade rate."],
  ex: { what: ["بيحسب متوسط الصيف من ثلاثة شهور كاملة لكل سنة، ويقارن الطرفين ويحسب المعدل.",
                "It computes a full three-month summer mean for each year, compares the ends and fits a rate."],
        ana: ["زي ما تلاحظ إن المروحة بقت شغالة من مايو بدل يونيو: الموسم نفسه بيطول.",
              "Like noticing the fan starts in May instead of June: the season itself is stretching."],
        why: ["الصيف هو الموسم اللي بيحدد ذروة الكهرباء والمياه، وأي زيادة فيه بتتحول لضغط مباشر على الشبكة.",
              "Summer sets the peak in electricity and water, and any increase turns directly into strain on the grid."] },
  cn: function (g) { return "متوسط صيف القاهرة تغير " + sgn(g.d, 1) + " درجة بين " + g.y0 + " و" + g.y1 + "، على " + g.n + " سنة. قارنه بمعدل الشتاء (تحليل 24) لتعرف أي موسم بيتغير أسرع."; },
  cnEn: function (g) { return "Cairo's summer mean changed " + sgn(g.d, 1) + " °C between " + g.y0 + " and " + g.y1 + " over " + g.n + " years. Compare it with the winter rate (analysis 6) to see which season is moving faster."; }
});

/* 26 */
anaChange({
  sec: "season", code: "RAIN1", sid: "TSM00060715", yMin: 1980,
  t: ["تونس: عدد أيام المطر", "Tunis: the number of rain days"],
  s: ["أيام المطر (1 مم أو أكثر) في أول وآخر سنة، ومعدلها لكل عقد.", "Rain days (1 mm or more) in the first and last year, and the rate per decade."],
  ex: { what: ["بيعد الأيام اللي نزل فيها مطر 1 مم أو أكثر في السنة، ويقارن أول عدد بآخر عدد.",
                "It counts the days with 1 mm of rain or more in a year and compares the first count with the last."],
        ana: ["زي ما تعد كام يوم في السنة فتحت فيه الشمسية: العدد بيوصف نظام المطر، مش كميته.",
              "Like counting how many days a year you opened the umbrella: the count describes the rainfall regime, not its amount."],
        why: ["عدد أيام المطر بيحدد الزراعة البعلية وتغذية الخزانات، ومجموع سنوي من أيام ناقصة بيضلل.",
              "Rain-day counts set rain-fed farming and reservoir recharge, and an annual total from missing days misleads."] },
  cn: function (g) { return "أيام المطر في تونس تغيرت من " + fmt(g.a, 0) + " يوماً في " + g.y0 + " إلى " + fmt(g.b, 0) + " في " + g.y1 + ". تونس من أكمل السجلات المطرية في اللقطة، فالرقم قابل للاعتماد أكثر من غيرها."; },
  cnEn: function (g) { return "Tunis rain days moved from " + fmt(g.a, 0) + " in " + g.y0 + " to " + fmt(g.b, 0) + " in " + g.y1 + ". Tunis has one of the most complete rainfall records in the snapshot, so this number can be relied on more than most."; }
});

/* 27 */
anaChange({
  sec: "season", code: "RAIN10", sid: "MOM00060155", yMin: 1974,
  t: ["الدار البيضاء: أيام المطر الغزير", "Casablanca: days of heavy rain"],
  s: ["أيام 10 مم أو أكثر، أولها وآخرها ومعدلها.", "Days with 10 mm or more, their first and last value and their rate."],
  ex: { what: ["بيعد الأيام اللي نزل فيها 10 مم أو أكثر، ويقارن أول عدد بآخر عدد ويحسب المعدل.",
                "It counts days with 10 mm or more, compares the first count with the last and fits a rate."],
        ana: ["زي ما تفرّق بين مطر بيبل التراب ومطر بيبل الشارع: التاني هو اللي بيعمل سيول.",
              "Like telling rain that wets the dust from rain that floods the street: the second is what causes flash floods."],
        why: ["الأمطار الغزيرة هي اللي بتقفل الطرق وتغرق الأنفاق، وقلتها في العدد مش معناها قلة الخطر.",
              "Heavy rain closes roads and floods underpasses, and fewer such days does not mean less risk."] },
  cn: function (g) { return "أيام المطر الغزير في الدار البيضاء تغيرت من " + fmt(g.a, 0) + " في " + g.y0 + " إلى " + fmt(g.b, 0) + " في " + g.y1 + ". العدد مش شدّة المطر؛ الشدة محتاجة قياساً يومياً كاملاً."; },
  cnEn: function (g) { return "Casablanca's heavy-rain days moved from " + fmt(g.a, 0) + " in " + g.y0 + " to " + fmt(g.b, 0) + " in " + g.y1 + ". This is a count, not intensity; intensity needs a complete daily record."; }
});

/* 28 */
ana({
  sec: "season",
  t: ["أجف المدن: عدد أيام المطر في آخر سنة", "The driest cities: rain days in the latest year"],
  s: ["أقل عدد أيام مطر مسجلة، ومن لا يسجل مطراً أصلاً.", "The fewest recorded rain days, and who records none at all."],
  ex: { what: ["بيرتب المحطات بعدد أيام المطر (1 مم أو أكثر) في آخر سنة مكتملة، من الأقل للأكثر.",
                "It ranks stations by rain days (1 mm or more) in the latest complete year, lowest first."],
        ana: ["زي ما تسأل مين في المنطقة عمره ما فتح شمسية: الإجابة بتوصف المناخ فوراً.",
              "Like asking who in the region never opened an umbrella: the answer describes the climate at once."],
        why: ["المدن الجافة بتتعامل مع المطر كخطر مفاجئ مش كمورد ثابت، والتخطيط ليها مختلف تماماً.",
              "Dry cities treat rain as a sudden hazard rather than a steady resource, and planning for them is entirely different."] },
  run: function () {
    var rows = rankAt("RAIN1", 9999, "asc");
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.sid), v: r.v, year: r.y, color: scolor(r.sid) }; }), { dec: 0, ml: 160, aria: t("أيام المطر", "Rain days") }),
      f: "count = days with PRCP ≥ 1 mm in the latest complete year (≥300 recorded days)",
      as: t("الصفر هنا قيمة حقيقية مسجلة، ومش فراغ. المحطات اللي سنتها الأخيرة غير مكتملة مش في الترتيب.",
            "A zero here is a real recorded value, not a gap. Stations whose latest year is incomplete are not ranked."),
      cn: t("أقل عدد أيام مطر عند " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 0) + " يوماً في " + rows[0].y + "). " +
            "المنطقة فيها مدن بمطر شبه معدوم وأخرى بمطر موسمي، وده فرق في نوع الخطر مش في كميته.",
            "The fewest rain days is " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 0) + " in " + rows[0].y + "). " +
            "The region holds cities with almost no rain and cities with seasonal rain, which is a difference in the kind of hazard, not its size.")
    };
  }
});

/* 29 */
anaChange({
  sec: "season", code: "FROST", sid: "JOM00040265", yMin: 1950,
  t: ["إربد: أيام الصقيع", "Irbid: frost days"],
  s: ["أيام الصفر وأقل، أولها وآخرها ومعدلها.", "Days at or below zero, their first and last value and their rate."],
  ex: { what: ["بيعد الأيام اللي نزلت فيها أدنى حرارة إلى صفر أو أقل، ويقارن أول عدد بآخر عدد.",
                "It counts days whose minimum fell to 0 °C or below and compares the first count with the last."],
        ana: ["زي ما تلاحظ إن المية بقت مش بتتجمد في الحنفية كل شتاء: الصقيع بيقل.",
              "Like noticing the tap water no longer freezes every winter: frost is becoming rarer."],
        why: ["الصقيع بيحدد المحاصيل والآفات وموسم الزراعة في المناطق المرتفعة.",
              "Frost sets crops, pests and the planting season in highland areas."] },
  cn: function (g) { return "أيام الصقيع في إربد تغيرت من " + fmt(g.a, 0) + " في " + g.y0 + " إلى " + fmt(g.b, 0) + " في " + g.y1 + ". الأردن من المناطق القليلة في اللقطة اللي عندها صقيع مسجل، فالرقم ده يخصها وحدها."; },
  cnEn: function (g) { return "Irbid's frost days moved from " + fmt(g.a, 0) + " in " + g.y0 + " to " + fmt(g.b, 0) + " in " + g.y1 + ". Jordan is one of the few places in the snapshot with recorded frost, so this number belongs to it alone."; }
});

/* 30 */
ana({
  sec: "season",
  t: ["أين تتفق المدن وأين تختلف؟", "Where do the cities agree and where do they differ?"],
  s: ["مقارنة اتجاه كل محطة على مؤشر واحد، وأكبر مخالف للمتوسط.", "Every station's trend on one indicator, and the biggest outlier."],
  ex: { what: ["بيحسب معدل التغير في كل محطة، ويحسب متوسط المعدلات، ويحدد المحطة الأبعد عن المتوسط في أي اتجاه.",
                "It fits a rate at every station, averages the rates and identifies the station furthest from the average in either direction."],
        ana: ["زي ما تسأل هل كل الناس في الحي بيسخنوا بنفس السرعة، ولا في بيت واحد مختلف؟",
              "Like asking whether everyone in the neighbourhood is warming at the same rate, or one house is different."],
        why: ["الاتجاه المشترك بيقول إن السبب إقليمي، والمخالف بيقول إن في سبب محلي يستحق فحصاً.",
              "A shared direction points to a regional cause; an outlier points to a local cause worth examining."] },
  run: function () {
    var rows = SC.map(function (s) { return { s: s, tr: trend("TMEAN", s) }; }).filter(function (r) { return r.tr.ok; });
    if (rows.length < 4) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    var m = mean(rows.map(function (r) { return r.tr.perDecade; }));
    rows.sort(function (a, b) { return Math.abs(b.tr.perDecade - m) - Math.abs(a.tr.perDecade - m); });
    var pos = rows.filter(function (r) { return r.tr.perDecade > 0; }).length;
    return {
      html: figs([
        [t("متوسط المعدلات", "Mean of the rates"), sgn(m, 2), t("°م/عقد", "°C/decade"), nd(String(rows.length)) + " " + t("محطة", "stations")],
        [t("محطات بتزيد", "Stations rising"), String(pos), t("محطة", "stations"), pct(pos / rows.length * 100, 0)],
        [t("أكبر مخالف", "Biggest outlier"), sgn(rows[0].tr.perDecade, 2), t("°م/عقد", "°C/decade"), esc(sname(rows[0].s)) + " · " + rows[0].tr.n + " " + t("سنة", "yrs")]
      ]),
      f: "mean rate = mean over stations of slope(TMEAN) × 10 = " + fmt(m, 3) + "\noutlier = station with the largest |rate − mean| = " + sname(rows[0].s),
      as: t("المتوسط هنا متوسط بين محطات، وليس متوسط المنطقة. المحطات اللي عندها سجل قصير بتطلع مخالفة أسهل.",
            "This mean is an average across stations, not a regional average. Stations with short records become outliers more easily."),
      cn: t(rows.length + " محطة، منها " + pos + " بمعدل موجب. متوسط المعدلات " + sgn(m, 2) + "°م/عقد، وأبعد محطة عن المتوسط " + sname(rows[0].s) +
            " (" + sgn(rows[0].tr.perDecade, 2) + "). الاتجاه العام واحد، والاختلافات في الحجم تستحق فحص موقع كل محطة.",
            "Across " + rows.length + " stations, " + pos + " have a positive rate. The mean rate is " + sgn(m, 2) + " °C/decade and the furthest from it is " + sname(rows[0].s) +
            " (" + sgn(rows[0].tr.perDecade, 2) + "). The direction is shared; the differences in size warrant checking each station's siting.")
    };
  }
});

/*__C_END__*/
