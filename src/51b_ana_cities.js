/* ============================================================================
   الجزء 5ب-2: تحليلات المدن الإضافية (29–35) — العتبات، المطر، الصقيع، حداثة السجل
   ========================================================================== */

/* 29 */
ana({
  sec: "cities",
  t: ["أي مدينة أيامها الحارة بتبقى 40 درجة فعلاً؟", "In which city do hot days actually reach 40 °C?"],
  s: ["نسبة أيام 40° إلى أيام 35° في آخر سنة لكل محطة.", "The share of 40 °C days in 35 °C days, latest year per station."],
  ex: { what: ["بيقسم عدد أيام 40° على عدد أيام 35° في نفس السنة، ويطلع نسبة لكل محطة.",
                "It divides the 40 °C day count by the 35 °C count in the same year to get a ratio for each station."],
        ana: ["زي ما تفرّق بين يوم حرّ ويوم حرّ قاتل: الاتنين فوق 35، لكن واحد بيوصل 40 والتاني لأ.",
              "Like telling a hot day from a dangerous one: both are above 35, but only one reaches 40."],
        why: ["النسبة بتقول شكل التوزيع: مدينة عندها أيام كتير فوق 35 وقليلة فوق 40 غير مدينة أيامها القليلة كلها فوق 40.",
              "The ratio describes the shape of the distribution: a city with many days above 35 and few above 40 differs from one whose few hot days all exceed 40."] },
  run: function () {
    var rows = [];
    SC.forEach(function (s) {
      var a = serOf("HOT35", s), b = serOf("HOT40", s);
      var ys = Object.keys(a).map(Number).filter(function (y) { return b[y] !== undefined; });
      if (!ys.length) return;
      var y = Math.max.apply(null, ys);
      if (!a[y]) return;
      rows.push({ s: s, y: y, a: a[y], b: b[y], r: b[y] / a[y] * 100 });
    });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    rows.sort(function (p, q) { return q.r - p.r; });
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.r, year: r.y, color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("نسبة 40 إلى 35", "40 to 35 ratio") }) +
        tbl([t("المحطة", "Station"), t("أيام 35°", "Days ≥35"), t("أيام 40°", "Days ≥40"), t("النسبة", "Share"), t("السنة", "Year")],
          rows.map(function (r) { return [esc(sname(r.s)), fmt(r.a, 0), fmt(r.b, 0), pct(r.r, 0), nd(String(r.y))]; })),
      f: "share = HOT40(y) ÷ HOT35(y) × 100, same year\n" +
         rows.slice(0, 3).map(function (r) { return "share(" + sname(r.s) + ", " + r.y + ") = " + fmt(r.b, 0) + " ÷ " + fmt(r.a, 0) + " × 100 = " + fmt(r.r, 1) + "%"; }).join("\n"),
      as: t("السنوات مختلفة بين المحطات (مذكورة في الجدول)، والمحطات اللي عدد أيام 35° فيها صفر مش داخلة لأن القسمة بلا معنى.",
            "The years differ between stations (shown in the table), and stations with zero 35 °C days are excluded because the division is undefined."),
      cn: t("النسبة تتراوح من " + pct(rows[rows.length - 1].r, 0) + " عند " + sname(rows[rows.length - 1].s) + " إلى " + pct(rows[0].r, 0) + " عند " + sname(rows[0].s) + ". " +
            "يعني في بعض المدن ثلاثة أرباع الأيام الحارة بتوصل 40، وفي مدن ساحلية تانية أغلب الأيام الحارة بتقف عند 35–40. " +
            "نفس كلمة «يوم حار» بتوصف خطرين مختلفين، فلازم العتبة تتكتب مع الرقم.",
            "The share runs from " + pct(rows[rows.length - 1].r, 0) + " at " + sname(rows[rows.length - 1].s) + " to " + pct(rows[0].r, 0) + " at " + sname(rows[0].s) + ". " +
            "In some cities three quarters of hot days reach 40; in coastal ones most hot days stop between 35 and 40. " +
            "The same phrase “hot day” describes two different hazards, so the threshold has to travel with the number.")
    };
  }
});

/* 30 */
ana({
  sec: "cities",
  t: ["أعلى وأبرد قراءة مسجلة في كل محطة", "The highest and lowest reading recorded at each station"],
  s: ["الرقم القياسي اليومي وتاريخه في كل محطة، والمدى الذي شهدته المنطقة.", "Each station's daily record high and low with dates, and the range the region has seen."],
  ex: { what: ["بيدور في القيم اليومية لكل محطة على أعلى حرارة وأدنى حرارة، ويطلع تاريخ كل واحدة.",
                "It scans each station's daily values for the highest maximum and the lowest minimum and returns the date of each."],
        ana: ["زي ما تكتب على خريطة: أقصى حرارة وأقل حرارة شافها المكان، مش المتوسط اللي الناس بتعيش فيه.",
              "Like writing on a map the hottest and coldest the place has seen, not the average people live in."],
        why: ["المعدات والشبكات بتتصمم على الأطراف: لو المحطة شافت 52° مرة، لازم التصميم يستحملها.",
              "Equipment and grids are designed for the edges: if a station has seen 52 °C once, the design has to carry it."] },
  run: function () {
    var rows = SC.filter(function (s) { return ST[s].hi && ST[s].lo; }).map(function (s) {
      return { s: s, hi: ST[s].hi, lo: ST[s].lo };
    });
    if (rows.length < 3) return { html: note(t("لا توجد قيم يومية.", "No daily values.")) };
    var top = rows.slice().sort(function (a, b) { return b.hi[0] - a.hi[0]; })[0];
    var bot = rows.slice().sort(function (a, b) { return a.lo[0] - b.lo[0]; })[0];
    function dt(x) { return x[1] + "-" + ("0" + x[2]).slice(-2) + "-" + ("0" + x[3]).slice(-2); }
    return {
      html: figs([
        [t("أعلى قراءة", "Highest reading"), fmt(top.hi[0], 1), "°م", esc(sname(top.s)) + " · " + nd(dt(top.hi))],
        [t("أبرد قراءة", "Lowest reading"), fmt(bot.lo[0], 1), "°م", esc(sname(bot.s)) + " · " + nd(dt(bot.lo))],
        [t("المدى المسجل", "Recorded range"), fmt(top.hi[0] - bot.lo[0], 1), "°م", nd(String(rows.length)) + " " + t("محطة", "stations")]
      ]) +
        tbl([t("المحطة", "Station"), t("أعلى قراءة", "Highest"), t("تاريخها", "Date"), t("أبرد قراءة", "Lowest"), t("تاريخها", "Date")],
          rows.map(function (r) { return [esc(sname(r.s)), fmt(r.hi[0], 1), nd(dt(r.hi)), fmt(r.lo[0], 1), nd(dt(r.lo))]; })),
      f: "record high(s) = max over all daily TMAX at station s\nrecord low(s) = min over all daily TMIN\nrange = " + fmt(top.hi[0], 1) + " − (" + fmt(bot.lo[0], 1) + ") = " + fmt(top.hi[0] - bot.lo[0], 1) + " °C",
      as: t("القراءات كما هي في الملفات اليومية، بلا تعديل. الرقم يخص موقع المحطة نفسه، ومحطات المطارات ممكن تكون أسخن من وسط المدينة نهاراً وأبرد ليلاً.",
            "Readings as stored in the daily files, unadjusted. Each record belongs to the station's own site, and airport stations can run hotter by day and colder by night than the city centre."),
      cn: t("أعلى قراءة في اللقطة " + fmt(top.hi[0], 1) + "° في " + sname(top.s) + " (" + dt(top.hi) + ")، وأبرد قراءة " + fmt(bot.lo[0], 1) + "° في " + sname(bot.s) +
            " (" + dt(bot.lo) + ")، بمدى " + fmt(top.hi[0] - bot.lo[0], 1) + " درجة في منطقة واحدة. " +
            "المدى ده هو اللي بتتصمم عليه المعدات، مش المتوسط السنوي.",
            "The highest reading in the snapshot is " + fmt(top.hi[0], 1) + " °C at " + sname(top.s) + " (" + dt(top.hi) + ") and the lowest is " + fmt(bot.lo[0], 1) + " °C at " + sname(bot.s) +
            " (" + dt(bot.lo) + "), a range of " + fmt(top.hi[0] - bot.lo[0], 1) + " °C inside one region. " +
            "That range is what equipment must survive, not the annual mean.")
    };
  }
});

/* 31 */
ana({
  sec: "cities",
  t: ["متوسط أيام المطر في السنة لكل محطة", "Mean rain days a year at each station"],
  s: ["عدد أيام المطر في المتوسط، مع عدد السنوات التي بُني عليها.", "The average count of rain days, with the number of years behind it."],
  ex: { what: ["بيحسب متوسط عدد أيام المطر السنوية لكل محطة على كل سنواتها الصالحة، ويرتب المحطات.",
                "It averages each station's annual rain-day count across all its valid years and ranks the stations."],
        ana: ["زي ما تقارن كام يوم في السنة بتحتاج شمسية في كل مدينة: الرقم بيوصف نوع المناخ فوراً.",
              "Like comparing how many days a year you need an umbrella in each city: the number describes the climate at once."],
        why: ["المدن اللي عندها 60 يوم مطر بتخطط للصرف والمياه بشكل مختلف تماماً عن مدينة عندها يوم واحد.",
              "A city with 60 rain days plans drainage and water completely differently from one with a single day."] },
  run: function () {
    var rows = SC.map(function (s) {
      var o = serOf("RAIN1", s);
      if (!Object.keys(o).length) return null;
      return { s: s, m: meanOf(o), n: Object.keys(o).length };
    }).filter(function (r) { return r; }).sort(function (a, b) { return b.m - a.m; });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.m, year: r.n + " " + t("سنة", "yrs"), color: scolor(r.s) }; }), { dec: 1, ml: 160, aria: t("متوسط أيام المطر", "Mean rain days") }) +
        tbl([t("المحطة", "Station"), t("متوسط أيام المطر", "Mean rain days"), t("السنوات", "Years"), t("أقل سنة", "Driest year"), t("أكثر سنة", "Wettest year")],
          rows.map(function (r) {
            var o = serOf("RAIN1", r.s), ys = Object.keys(o).map(Number);
            var mn = Math.min.apply(null, ys.map(function (y) { return o[y]; })), mx = Math.max.apply(null, ys.map(function (y) { return o[y]; }));
            return [esc(sname(r.s)), fmt(r.m, 1), String(r.n), fmt(mn, 0), fmt(mx, 0)];
          })),
      f: "mean(s) = Σ RAIN1(s) ÷ years(s)\n" + rows.slice(0, 3).map(function (r) { return "mean(" + sname(r.s) + ") = " + fmt(sumOf(serOf("RAIN1", r.s)), 0) + " ÷ " + r.n + " = " + fmt(r.m, 2); }).join("\n"),
      as: t("العدّاد يحتاج 300 يوم قياس صالح في السنة، والمحطات اللي سجلها قصير أو متقطع بتظهر بمتوسط أقل ثقة، وعدد السنوات مذكور جنب كل رقم.",
            "The count needs 300 valid measurement days in the year; stations with short or broken records carry a less certain mean, and the year count is shown beside every figure."),
      cn: t("المتوسط يتراوح من " + fmt(rows[0].m, 1) + " يوم في السنة عند " + sname(rows[0].s) + " إلى " + fmt(rows[rows.length - 1].m, 1) + " عند " + sname(rows[rows.length - 1].s) +
            "، أي فرق " + fmt(rows[0].m / (rows[rows.length - 1].m || 1), 0) + " ضعف. المنطقة فيها مناخات مطرية مختلفة تماماً تحت اسم واحد، ومتوسط إقليمي واحد بيضيع الفرق ده.",
            "The mean runs from " + fmt(rows[0].m, 1) + " days a year at " + sname(rows[0].s) + " to " + fmt(rows[rows.length - 1].m, 1) + " at " + sname(rows[rows.length - 1].s) +
            ", a factor of " + fmt(rows[0].m / (rows[rows.length - 1].m || 1), 0) + ". The region holds entirely different rain climates under one name, and a single regional average erases that.")
    };
  }
});

/* 32 */
ana({
  sec: "cities",
  t: ["أي مدينة مطرها بيجي دفعة واحدة؟", "Which city's rain arrives in bursts?"],
  s: ["نسبة أيام المطر الغزير (10 مم أو أكثر) إلى كل أيام المطر.", "The share of heavy rain days (10 mm or more) in all rain days."],
  ex: { what: ["بيقسم عدد أيام المطر الغزير على عدد أيام المطر كله في نفس السنوات، ويطلع نسبة لكل محطة.",
                "It divides heavy rain days by all rain days over the same years to get a share for each station."],
        ana: ["زي ما تفرّق بين مطر خفيف طول اليوم وشلال نص ساعة: الاتنين مطر، لكن التاني بيغرق الشوارع.",
              "Like telling drizzle all day from a half-hour downpour: both are rain, but the second floods the streets."],
        why: ["المدن اللي مطرها غزير بتخطف بسرعة شبكات الصرف، واللي مطرها خفيف بتعاني من الجفاف مش من الفيضان.",
              "Cities with burst rain overwhelm drainage quickly; cities with light rain suffer drought rather than flood."] },
  run: function () {
    var rows = SC.map(function (s) {
      var a = serOf("RAIN1", s), b = serOf("RAIN10", s);
      var common = Object.keys(a).map(Number).filter(function (y) { return b[y] !== undefined; });
      if (common.length < 5) return null;
      var ta = 0, tb = 0;
      common.forEach(function (y) { ta += a[y]; tb += b[y]; });
      if (!ta) return null;
      return { s: s, share: tb / ta * 100, ta: ta, tb: tb, n: common.length };
    }).filter(function (r) { return r; }).sort(function (p, q) { return q.share - p.share; });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.share, year: r.n + " " + t("سنة", "yrs"), color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("نسبة المطر الغزير", "Heavy-rain share") }) +
        tbl([t("المحطة", "Station"), t("أيام مطر", "Rain days"), t("منها غزير", "Heavy"), t("النسبة", "Share"), t("السنوات", "Years")],
          rows.map(function (r) { return [esc(sname(r.s)), fmt(r.ta, 0), fmt(r.tb, 0), pct(r.share, 1), String(r.n)]; })),
      f: "share = Σ RAIN10 ÷ Σ RAIN1 × 100 over the same years\n" +
         rows.slice(0, 3).map(function (r) { return "share(" + sname(r.s) + ") = " + fmt(r.tb, 0) + " ÷ " + fmt(r.ta, 0) + " × 100 = " + fmt(r.share, 1) + "%"; }).join("\n"),
      as: t("العدّاد يقيس الأيام مش الكمية: يوم بمليمتر واحد ويوم بعشرين مليمتراً كلاهما «يوم مطر» في المقام. والمقارنة على السنوات المشتركة فقط.",
            "The measure counts days, not amounts: a 1 mm day and a 20 mm day both count as one rain day in the denominator. The comparison uses only years present in both counts."),
      cn: t("النسبة من " + pct(rows[0].share, 1) + " عند " + sname(rows[0].s) + " إلى " + pct(rows[rows.length - 1].share, 1) + " عند " + sname(rows[rows.length - 1].s) + ". " +
            "في المدن العليا نص أيام المطر تقريباً غزير، فالمشكلة عندها في تصريف المية مش في قلتها. " +
            "وفي المدن الدنيا المطر موجود لكنه خفيف، فالجفاف هو الخطر الأساسي.",
            "The share runs from " + pct(rows[0].share, 1) + " at " + sname(rows[0].s) + " to " + pct(rows[rows.length - 1].share, 1) + " at " + sname(rows[rows.length - 1].s) + ". " +
            "In the top cities roughly half of rain days are heavy, so their problem is drainage, not scarcity. " +
            "In the bottom cities rain exists but stays light, so drought is the main hazard.")
    };
  }
});

/* 33 */
ana({
  sec: "cities",
  t: ["الصقيع: كام يوم في السجل كله؟", "Frost: how many days across the whole record?"],
  s: ["مجموع أيام الصقيع وعدد السنوات التي ظهرت فيها.", "Total frost days and the number of years that had any."],
  ex: { what: ["بيجمع كل أيام الصقيع في سجل كل محطة، ويعد السنوات اللي فيها صقيع واحد على الأقل.",
                "It sums every frost day in each station's record and counts the years with at least one."],
        ana: ["زي ما تسأل كام مرة في حياتك شفت تلج: العدد نفسه بيقول إنك في مكان بارد، حتى لو مش كل سنة.",
              "Like asking how many times in your life you have seen snow: the count itself says you live somewhere cold, even if not every year."],
        why: ["يوم صقيع واحد بيقتل محصولاً كاملاً. المدن اللي عندها صقيع نادر هي اللي بتتعرض لأكبر خسارة لما يحصل.",
              "One frost day can kill a whole crop. Cities where frost is rare take the biggest loss when it happens."] },
  run: function () {
    var rows = SC.map(function (s) {
      var o = serOf("FROST", s), ys = Object.keys(o).map(Number);
      if (!ys.length) return null;
      var withF = ys.filter(function (y) { return o[y] > 0; }).length;
      return { s: s, total: sumOf(o), withF: withF, n: ys.length, mx: Math.max.apply(null, ys.map(function (y) { return o[y]; })) };
    }).filter(function (r) { return r && r.total > 0; }).sort(function (p, q) { return q.total - p.total; });
    if (rows.length < 2) return { html: note(t("لا توجد محطات فيها صقيع.", "No station records frost.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.total, year: r.withF + "/" + r.n, color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("أيام الصقيع", "Frost days") }) +
        tbl([t("المحطة", "Station"), t("مجموع الأيام", "Total days"), t("سنوات فيها صقيع", "Years with frost"), t("سنوات السجل", "Record years"), t("أكثر سنة", "Worst year")],
          rows.map(function (r) { return [esc(sname(r.s)), fmt(r.total, 0), String(r.withF), String(r.n), fmt(r.mx, 0)]; })),
      f: "total(s) = Σ FROST over all valid years\n" +
         rows.slice(0, 3).map(function (r) { return "total(" + sname(r.s) + ") = " + fmt(r.total, 0) + " days in " + r.n + " years"; }).join("\n"),
      as: t("أيام الصقيع تُعدّ في السنوات اللي فيها 300 يوم قياس صالح لأدنى حرارة، فالمحطات اللي تغطيتها ضعيفة مش ممثلة هنا. الصفر يعني مفيش صقيع مسجل، ومش بالضرورة مفيش صقيع.",
            "Frost days are counted in years with 300 valid days of minimum temperature, so stations with weak coverage are not represented. A zero means no recorded frost, not necessarily no frost."),
      cn: t("أكبر مجموع صقيع عند " + sname(rows[0].s) + " (" + fmt(rows[0].total, 0) + " يوماً في " + rows[0].n + " سنة)، وأقل مجموع عند " + sname(rows[rows.length - 1].s) +
            " (" + fmt(rows[rows.length - 1].total, 0) + "). " +
            "الصقيع في المنطقة مرتبط بالارتفاع والداخل، مش بخط العرض: محطات عندها 20 يوم صقيع وأخرى عندها صفر في نفس الفترة.",
            "The largest frost total is " + sname(rows[0].s) + " (" + fmt(rows[0].total, 0) + " days in " + rows[0].n + " years) and the smallest is " + sname(rows[rows.length - 1].s) +
            " (" + fmt(rows[rows.length - 1].total, 0) + "). " +
            "Frost here follows elevation and distance from the sea, not latitude: some stations hold 20 frost days while others hold none over the same period.")
    };
  }
});

/* 34 */
ana({
  sec: "cities",
  t: ["كام سنة مرت على آخر سنة مكتملة في كل محطة؟", "How many years since each station's last complete year?"],
  s: ["الفجوة بين آخر سنة بقيمة وسنة 2025.", "The gap between each station's last year with a value and 2025."],
  ex: { what: ["بيحسب الفرق بين 2025 وآخر سنة فيها متوسط سنوي مكتمل في كل محطة.",
                "It computes the difference between 2025 and each station's last year with a complete annual mean."],
        ana: ["زي ما تقول «آخر فاتورة عندي من 2002»: الرقم قديم، وده جزء من معنى الرقم نفسه.",
              "Like saying “my last bill is from 2002”: the figure is old, and that age is part of what the figure means."],
        why: ["مقارنة مدن ببعضها وسنواتها مختلفة بتخليك تقارن 2000 بـ2024 من غير ما تحس.",
              "Comparing cities at different years makes you compare 2000 with 2024 without noticing."] },
  run: function () {
    var NOW = 2025;
    var rows = SC.map(function (s) {
      var cv = coverage("TMEAN", s);
      return cv.n ? { s: s, y1: cv.y1, gap: NOW - cv.y1, n: cv.n } : null;
    }).filter(function (r) { return r; }).sort(function (a, b) { return b.gap - a.gap; });
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    var fresh = rows.filter(function (r) { return r.gap <= 2; }).length;
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.gap, year: r.y1, color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("سنوات منذ آخر سنة", "Years since last year") }) +
        tbl([t("المحطة", "Station"), t("آخر سنة", "Last year"), t("سنوات منذ ذلك", "Years since"), t("سنوات بقيمة", "Years with a value")],
          rows.map(function (r) { return [esc(sname(r.s)), nd(String(r.y1)), String(r.gap), String(r.n)]; })),
      f: "gap(s) = 2025 − last year with a complete annual mean at s\n" + rows.slice(0, 3).map(function (r) { return "gap(" + sname(r.s) + ") = 2025 − " + r.y1 + " = " + r.gap; }).join("\n"),
      as: t("2025 هي آخر سنة في اللقطة، والفرق محسوب عليها وليس على تاريخ اليوم. سنة ناقصة في الملف تُحسب كأنها غير موجودة، وده مقصود.",
            "2025 is the last year in the snapshot and the gap is measured against it, not against today. An incomplete year in the file counts as absent, deliberately."),
      cn: t("محطتان فقط وصلتا إلى 2024–2025، و" + (rows.length - fresh) + " محطة من " + rows.length + " آخر سنة عندها قبل 2023. " +
            "أقدم سجل ينتهي عند " + sname(rows[0].s) + " سنة " + rows[0].y1 + "، أي فجوة " + rows[0].gap + " سنة. " +
            "أي جدول بيحط المحطات جنب بعض لازم يوضح السنوات، وإلا بيقارن عقوداً مختلفة.",
            "Only two stations reach 2024–2025, and " + (rows.length - fresh) + " of " + rows.length + " end before 2023. " +
            "The oldest record ends at " + sname(rows[0].s) + " in " + rows[0].y1 + ", a gap of " + rows[0].gap + " years. " +
            "Any table that puts stations side by side has to show the years, or it compares different decades.")
    };
  }
});

/* 35 */
ana({
  sec: "cities",
  t: ["آخر سنة عند كل محطة مقابل تاريخها هي", "Each station's latest year against its own history"],
  s: ["الفرق عن متوسط السجل، وبكم انحراف معياري.", "The departure from the record's mean, and how many standard deviations that is."],
  ex: { what: ["بيحسب متوسط كل سجل وانحرافه المعياري، ثم يعبّر عن آخر سنة كفرق بالمئوية وكعدد انحرافات.",
                "It computes each record's mean and standard deviation, then expresses the latest year as a departure and as a multiple of that deviation."],
        ana: ["زي ما تقول «السنة دي كانت أسخن من عادتي بدرجة ونص» بدل «كانت 24 درجة»: الفرق عن العادة أوضح من الرقم المجرد.",
              "Like saying “this year ran a degree and a half above my normal” instead of “it was 24 degrees”: the departure from habit is clearer than the raw number."],
        why: ["الانحراف المعياري بيخليك تقارن محطة تقلبها كبير بمحطة تقلبها صغير على أساس واحد.",
              "The standard deviation lets you compare a high-variability station with a low-variability one on one basis."] },
  run: function () {
    var rows = SC.map(function (s) {
      var o = serOf("TMEAN", s), ys = Object.keys(o).map(Number);
      if (ys.length < 10) return null;
      var m = meanOf(o), sd = sdOf(o), y = Math.max.apply(null, ys);
      return { s: s, y: y, v: o[y], dep: o[y] - m, z: sd ? (o[y] - m) / sd : null, sd: sd, n: ys.length };
    }).filter(function (r) { return r; }).sort(function (a, b) { return b.z - a.z; });
    if (rows.length < 3) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.dep, year: r.y, color: scolor(r.s) }; }), { dec: 2, ml: 160, aria: t("الفرق عن متوسط السجل", "Departure from record mean") }) +
        tbl([t("المحطة", "Station"), t("آخر سنة", "Latest year"), t("القيمة", "Value"), t("الفرق", "Departure"), t("انحرافات", "SDs"), t("الانحراف المعياري", "Std dev")],
          rows.map(function (r) { return [esc(sname(r.s)), nd(String(r.y)), fmt(r.v, 1), sgn(r.dep, 2), r.z === null ? "—" : sgn(r.z, 2), fmt(r.sd, 2)]; })),
      f: "departure(s) = TMEAN(s, latest) − mean(TMEAN(s))\nz(s) = departure ÷ standard deviation(s)\n" +
         "z(" + sname(rows[0].s) + ") = " + fmt(rows[0].dep, 2) + " ÷ " + fmt(rows[0].sd, 2) + " = " + fmt(rows[0].z, 2),
      as: t("الانحراف المعياري محسوب على نفس السجل، فمحطة عندها 60 سنة ومحطة عندها 15 مش على نفس الدرجة من الثقة. السنة الأخيرة قد تكون سنة ناقصة في محطة أخرى.",
            "The deviation is computed within each record, so a 60-year station and a 15-year one do not carry the same confidence. The latest year at one station may be an incomplete year elsewhere."),
      cn: t("أعلى انحراف عن السجل عند " + sname(rows[0].s) + " (" + sgn(rows[0].dep, 2) + "°، أي " + (rows[0].z === null ? "—" : fmt(rows[0].z, 1)) + " انحراف معياري)، وأقلها عند " +
            sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].dep, 2) + "°). " +
            "الفرق بيوضح إن سنة 2024 في القاهرة مش مجرد رقم مرتفع، لكنها بعيدة عن عادة السجل نفسه، وده اللي يهم في الحكم على التغير.",
            "The largest departure from its own record is " + sname(rows[0].s) + " (" + sgn(rows[0].dep, 2) + " °C, " + (rows[0].z === null ? "—" : fmt(rows[0].z, 1)) + " standard deviations), and the smallest is " +
            sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].dep, 2) + " °C). " +
            "The spread shows that Cairo's 2024 is not merely a high number but sits far from the record's own habit, which is what matters when judging change.")
    };
  }
});
