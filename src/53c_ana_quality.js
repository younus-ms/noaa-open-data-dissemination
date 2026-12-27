/* ============================================================================
   الجزء 5د-2: جودة البيانات (69–76) — التغطية، الأيام المقاسة، أثر الفراغات
   ========================================================================== */
sec("quality", "جودة البيانات وأمانة الأرقام", "Data quality and honesty of the numbers");

/* 40 */
ana({
  sec: "quality",
  t: ["كم سنة ناقصة في سجل القاهرة؟", "How many years are missing in the Cairo record?"],
  s: ["نسبة السنوات الناقصة بين أول وآخر سنة، وأين تقع.", "The share of missing years between the first and last, and where they fall."],
  ex: { what: ["بيعد السنوات بين أول وآخر سنة في السجل، ويقارنها بعدد السنوات اللي فيها متوسط مكتمل.",
                "It counts the years between the first and last in the record and compares that with the number holding a complete annual mean."],
        ana: ["زي ما تفتح دفتر حضور وتلاقي صفحات فاضية في النص: الصفحات الفاضية جزء من الحكاية، مش عيب تخفيه.",
              "Like opening an attendance book and finding blank pages in the middle: the blanks are part of the story, not a flaw to hide."],
        why: ["الخط المتصل على فراغ كبير بيدّي انطباع كاذب عن الاستمرارية، والبرنامج بيسيب الفراغ ظاهر.",
              "A line drawn across a big gap gives a false sense of continuity, so the app leaves the gap visible."] },
  run: function () {
    var cv = coverage("TMEAN", "62366099999");
    var span = cv.y1 - cv.y0 + 1;
    return {
      html: figs([
        [t("مدى السجل", "Record span"), nd(cv.y0 + "–" + cv.y1), "", nd(String(span)) + " " + t("سنة", "years")],
        [t("سنوات بقيمة", "Years with a value"), String(cv.n), t("سنة", "years"), pct(cv.n / span * 100, 0)],
        [t("سنوات ناقصة", "Missing years"), String(cv.missing.length), t("سنة", "years"), cv.missing.length ? nd(cv.missing[0] + "–" + cv.missing[cv.missing.length - 1]) : "—"]
      ]) + (cv.missing.length ? cap(t("السنوات الناقصة: " + cv.missing.join(", "), "Missing years: " + cv.missing.join(", "))) : ""),
      f: "span = " + cv.y1 + " − " + cv.y0 + " + 1 = " + span + "\nmissing = span − years with a value = " + span + " − " + cv.n + " = " + cv.missing.length,
      as: t("السنة بتتحسب ناقصة لو مافيهاش 10 شهور مكتملة على الأقل. النقص ممكن يكون في الملف نفسه أو في تغطية القياس.",
            "A year counts as missing when it has fewer than ten complete months. The gap may come from the file itself or from measurement coverage."),
      cn: t("سجل القاهرة فيه " + cv.n + " سنة مكتملة من " + span + "، أي " + pct(cv.n / span * 100, 0) + "، والناقص " + cv.missing.length + " سنة. " +
            "أي حساب اتجاه على السجل ده لازم يعرف الفراغات دي، والبرنامج بيسيبها ظاهرة في الرسم.",
            "The Cairo record holds " + cv.n + " complete years out of " + span + ", " + pct(cv.n / span * 100, 0) + ", with " + cv.missing.length + " missing. " +
            "Any trend computed on this record must know those gaps, and the app leaves them visible in the chart.")
    };
  }
});

/* 41 */
ana({
  sec: "quality",
  t: ["محطات سجلها وقف قبل 2010", "Stations whose record stops before 2010"],
  s: ["آخر سنة مكتملة لكل محطة، ومن لا يصل للحاضر.", "Each station's last complete year, and which do not reach the present."],
  ex: { what: ["بياخد آخر سنة فيها متوسط مكتمل لكل محطة، ويرتب المحطات من الأحدث للأقدم.",
                "It takes each station's last complete year and ranks stations newest to oldest."],
        ana: ["زي ما تسأل كل واحد آخر مرة شاف الدكتور: اللي فاتله سنين محتاج فحص جديد قبل ما تعتمد على رأيه.",
              "Like asking when each person last saw a doctor: whoever has waited years needs a fresh check before you rely on their view."],
        why: ["مقارنة محطة وقفت في 2002 بمحطة أحدث منها بـ20 سنة مش مقارنة عادلة، والبرنامج بيوضح الفرق ده.",
              "Comparing a station that stopped in 2002 with one twenty years newer is not a fair comparison, and the app makes that visible."] },
  run: function () {
    var rows = SC.map(function (s) {
      var cv = coverage("TMEAN", s);
      return { s: s, y1: cv.y1, n: cv.n };
    }).filter(function (r) { return r.y1; }).sort(function (a, b) { return b.y1 - a.y1; });
    var old = rows.filter(function (r) { return r.y1 < 2010; });
    return {
      html: tbl([t("المحطة", "Station"), t("آخر سنة مكتملة", "Last complete year"), t("سنوات", "Years")],
          rows.map(function (r) { return [esc(sname(r.s)), nd(String(r.y1)), String(r.n)]; })) +
        figs([
          [t("محطات وقفت قبل 2010", "Stations stopping before 2010"), String(old.length), t("محطة", "stations"), old.length ? old.map(function (r) { return sname(r.s); }).join(" · ") : "—"],
          [t("أحدث سنة في اللقطة", "Newest year in the snapshot"), nd(String(rows[0].y1)), "", esc(sname(rows[0].s))]
        ]),
      f: "last(s) = max year with a complete TMEAN\ncount = stations with last(s) < 2010",
      as: t("الوقف مش بالضرورة نهاية القياس في المكان، لكنه نهاية ما وصل للملف المنشور. الأسباب مش معروفة من البيانات.",
            "A stop is not necessarily the end of measurement at the site, only the end of what reached the published file. The reasons are not visible in the data."),
      cn: t(old.length + " محطة من " + rows.length + " مابتوصلش لسنة 2010. أحدث محطة هي " + sname(rows[0].s) + " (" + rows[0].y1 + "). " +
            "أي «ترتيب» أو «متوسط» بيخلط المحطات دي بمحطات أحدث لازم يوضح الفرق في التوقيت.",
            old.length + " of " + rows.length + " stations do not reach 2010. The newest is " + sname(rows[0].s) + " (" + rows[0].y1 + "). " +
            "Any ranking or average mixing these with newer stations must state the difference in timing.")
    };
  }
});

/* 42 */
ana({
  sec: "quality",
  t: ["أضعف مؤشر تغطية في اللقطة", "The indicator with the weakest coverage"],
  s: ["لكل مؤشر: كم محطة عندها 10 سنوات أو أكثر، وكم سنة في المتوسط.", "For each indicator: how many stations have ten years or more, and the average year count."],
  ex: { what: ["بيعد لكل مؤشر عدد المحطات اللي عندها 10 سنوات مكتملة على الأقل، ومتوسط عدد السنوات.",
                "For each indicator it counts stations with at least ten complete years and averages the year counts."],
        ana: ["زي ما تشوف أي جهاز في العيادة أقل استخداماً: مش عيب في الجهاز، لكنه بيقول إنه مايتعتمدش عليه لوحده.",
              "Like seeing which instrument in a clinic is used least: not a fault, but it tells you not to rely on it alone."],
        why: ["المؤشر اللي تغطيته ضعيفة ماينفعش يبقى أساس تحليل مقارن، والبرنامج بيقول ده صريح بدل ما يخبيه.",
              "An indicator with weak coverage cannot carry a comparative analysis, and the app says so plainly instead of hiding it."] },
  run: function () {
    var rows = CODES.map(function (c) {
      var ns = SC.map(function (s) { return coverage(c, s).n; }).filter(function (n) { return n >= 10; });
      return { c: c, stations: ns.length, avg: ns.length ? mean(ns) : 0, total: SC.reduce(function (a, s) { return a + coverage(c, s).n; }, 0) };
    }).sort(function (a, b) { return a.stations - b.stations; });
    return {
      html: tbl([t("المؤشر", "Indicator"), t("محطات عندها 10 سنوات+", "Stations with 10+ years"), t("متوسط السنوات", "Mean years"), t("إجمالي القيم", "Total values")],
          rows.map(function (r) { return [esc(iname(r.c)), String(r.stations), fmt(r.avg, 1), String(r.total)]; })),
      f: "stations(c) = count of stations where coverage(c) ≥ 10 years\nweakest = " + iname(rows[0].c) + " (" + rows[0].stations + " stations)",
      as: t("«10 سنوات» حد أدنى للعرض، ومش كافٍ لاستنتاج اتجاه. المؤشرات اللي أقل من 10 محطات تبقى وصفية فقط.",
            "Ten years is a display minimum, not enough for a trend. Indicators available at fewer than ten stations are descriptive only."),
      cn: t("أضعف تغطية عند «" + iname(rows[0].c) + "» بمحطات " + rows[0].stations + " فقط، وأقواها عند «" + iname(rows[rows.length - 1].c) + "» بمحطات " +
            rows[rows.length - 1].stations + ". المقارنات في هذا البرنامج بتعتمد على المؤشرات القوية، والضعيفة بتُعرض وصفياً.",
            "The weakest coverage is " + iname(rows[0].c) + " with only " + rows[0].stations + " stations, the strongest " + iname(rows[rows.length - 1].c) + " with " +
            rows[rows.length - 1].stations + ". Comparisons in this app rest on the strong indicators; weak ones are shown descriptively.")
    };
  }
});

/* 43 */
ana({
  sec: "quality",
  t: ["الإسكندرية: أعلى حرارة متوفرة أكثر من أدنى حرارة", "Alexandria: more maxima than minima"],
  s: ["عدد السنوات المكتملة في كل عنصر على حدة.", "The number of complete years in each element separately."],
  ex: { what: ["بيعد السنوات المكتملة لمتوسط أعلى حرارة ومتوسط أدنى حرارة في نفس المحطة، ويقارن العددين.",
                "It counts complete years for the mean maximum and for the mean minimum at the same station and compares the two."],
        ana: ["زي ما تلاقي دفتر فيه درجات الأمتحانات بس مش درجات الشغل العملي: نص الصورة موجود ونصها ناقص.",
              "Like finding a record book with exam marks but no practical marks: half the picture is there and half is missing."],
        why: ["غياب أدنى الحرارة بيقلل السنوات اللي يتحسب فيها المتوسط السنوي، وده اللي بيخلي الإسكندرية عندها 11 سنة فقط.",
              "Missing minima reduce the years where an annual mean can be computed, which is why Alexandria has only 11."] },
  run: function () {
    var a = coverage("TMAXM", "EGM00062318"), b = coverage("TMINM", "EGM00062318"), c = coverage("TMEAN", "EGM00062318");
    return {
      html: figs([
        [t("سنوات أعلى حرارة", "Years for the maximum"), String(a.n), t("سنة", "years"), nd("TMAXM")],
        [t("سنوات أدنى حرارة", "Years for the minimum"), String(b.n), t("سنة", "years"), nd("TMINM")],
        [t("سنوات المتوسط", "Years for the mean"), String(c.n), t("سنة", "years"), nd("TMEAN")],
        [t("الفارق", "Difference"), String(a.n - b.n), t("سنة", "years"), "—"]
      ]),
      f: "TMEAN exists only when both TMAXM and TMINM exist in the same year\ncomplete years: " + a.n + " (max) and " + b.n + " (min) → " + c.n + " (mean)",
      as: t("العدد بيتحسب بقواعد الاكتمال نفسها للعنصرين. الفارق مش خطأ حسابي، لكنه فرق في تغطية القياس.",
            "Both counts use the same completeness rules. The difference is not an arithmetic error but a difference in measurement coverage."),
      cn: t("الإسكندرية عندها " + a.n + " سنة مكتملة لأعلى حرارة و" + b.n + " لأدنى حرارة، فالمتوسط السنوي متاح في " + c.n + " سنة فقط. " +
            "ده يفسر قلة سنوات الإسكندرية، ومش معناه إن المدينة بياناتها قليلة، لكن العنصرين مش متوفرين بنفس الدرجة.",
            "Alexandria has " + a.n + " complete years for the maximum and " + b.n + " for the minimum, so the annual mean exists in only " + c.n + ". " +
            "That explains the small count, and it does not mean the city has little data, only that the two elements are not equally covered.")
    };
  }
});

/* 44 */
ana({
  sec: "quality",
  t: ["أصفار مش ممكنة: أين يظهر صفر بين قيم موجبة؟", "Impossible zeros: where does a zero sit between positive values?"],
  s: ["سنوات بأيام مطر صفر بين سنوات فيها مطر واضح.", "Years with zero rain days between years with clear rain."],
  ex: { what: ["بيدور على كل سنة قيمتها صفر في أيام المطر، والسنة اللي قبلها واللي بعدها فيها 3 أيام أو أكثر، ويعرضها.",
                "It looks for years with zero rain days whose nearest previous and next values are three days or more, and lists them."],
        ana: ["زي ما تلاقي في كشف حسابك شهر مصروفه صفر بين شهرين فيهم مصاريف: الصفر مش ممكن، فالأغلب إن الكشف ناقص.",
              "Like finding a month with zero spending between two months with spending: zero is implausible, so the statement is probably incomplete."],
        why: ["الصفر اللي مكانه غلط بيسحب المتوسطات لتحت ويخفي اتجاه المطر. البرنامج بيعرضه بدل ما يعدله.",
              "A zero in the wrong place drags averages down and hides a rainfall trend. The app shows it rather than adjusting it."] },
  run: function () {
    var flags = [];
    SC.forEach(function (s) {
      var ys = years("RAIN1", s);
      for (var i = 1; i < ys.length - 1; i++) {
        var v = val("RAIN1", s, ys[i]);
        if (v !== 0) continue;
        var prev = val("RAIN1", s, ys[i - 1]), next = val("RAIN1", s, ys[i + 1]);
        if (prev >= 3 && next >= 3 && ys[i] - ys[i - 1] <= 3 && ys[i + 1] - ys[i] <= 3) {
          flags.push({ s: s, y: ys[i], prev: prev, next: next });
        }
      }
    });
    if (!flags.length) {
      return { html: note(t("لا توجد أصفار مش ممكنة في هذه اللقطة وفق الشرط المحدد.", "No impossible zeros in this snapshot under the stated rule.")),
        f: "flag when RAIN1(y) = 0 and RAIN1(y−1) ≥ 3 and RAIN1(y+1) ≥ 3 within 3 years on each side",
        as: t("الشرط اختيار هذا البرنامج: صفر محصور بين قيمتين موجبتبن قريبتين. الصفر ممكن فعلاً في مدينة جافة لسنوات.",
              "The rule is this app's choice: a zero squeezed between two nearby positive values. A genuine zero is possible in a dry city for years."),
        cn: t("الفحص لم يجد صفراً مشبوهاً في أيام المطر في هذه اللقطة.", "The check found no suspicious zero in rain days in this snapshot.") };
    }
    return {
      html: tbl([t("المحطة", "Station"), t("السنة", "Year"), t("قبلها", "Before"), t("بعدها", "After")],
          flags.map(function (f) { return [esc(sname(f.s)), nd(String(f.y)), fmt(f.prev, 0), fmt(f.next, 0)]; })),
      f: "flag when RAIN1(y) = 0 and RAIN1(y−1) ≥ 3 and RAIN1(y+1) ≥ 3 within 3 years each side\nfound = " + flags.length,
      as: t("البرنامج مابيعدلش القيمة ولا يشيلها؛ بيعرضها كإشارة على احتمال نقص في التسجيل. القرار النهائي لأي باحث يحتاج ملف المحطة كاملاً.",
            "The app neither adjusts nor removes the value; it flags a likely recording gap. Any final judgement needs the full station file."),
      cn: t("الفحص وجد " + flags.length + " حالة صفر محصورة بين قيم موجبة، أولها " + sname(flags[0].s) + " في " + flags[0].y + ". " +
            "البرنامج بيعرضها ومابيغيّرهاش، وده الفرق بين تنقية البيانات وتزييفها.",
            "The check found " + flags.length + " zeros squeezed between positive values, the first at " + sname(flags[0].s) + " in " + flags[0].y + ". " +
            "The app shows them and changes nothing, which is the difference between cleaning data and doctoring it.")
    };
  }
});

/* 45 */
ana({
  sec: "quality",
  t: ["سنوات بقياس أقل من 300 يوم", "Years with fewer than 300 measured days"],
  s: ["نسبة السنوات غير الكاملة في كل محطة.", "The share of incomplete years at each station."],
  ex: { what: ["بينظر في جدول الأيام الصالحة لكل سنة، ويعد السنوات اللي أقل من 300 يوم، ويقارنها بكل السنوات المسجلة.",
                "It reads the valid-day table for every year, counts years below 300 days and compares them with all recorded years."],
        ana: ["زي ما تفرّق بين شهر كامل وشهر سافرت فيه نصه: الرقم موجود، لكنه مش وصف كامل للشهر.",
              "Like telling a full month from one you spent half of travelling: the number exists, but it does not describe the whole month."],
        why: ["السنوات الناقصة هي سبب الفراغات في المؤشرات، والبرنامج بيقول سبب كل فراغ بدل ما يسيبه بلا تفسير.",
              "Incomplete years are why indicators have gaps, and the app explains each gap rather than leaving it unexplained."] },
  run: function () {
    var rows = SC.map(function (s) {
      var v = ST[s].valid || {}, ks = Object.keys(v), low = 0;
      ks.forEach(function (k) { if (v[k][0] < 300) low++; });
      return { s: s, n: ks.length, low: low, share: ks.length ? low / ks.length * 100 : 0 };
    }).sort(function (a, b) { return b.share - a.share; });
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.share, year: r.low + "/" + r.n, color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("نسبة السنوات الناقصة", "Share of incomplete years") }),
      f: "share = years with < 300 valid TMAX days ÷ years present in the file\nhighest = " + sname(rows[0].s) + " " + fmt(rows[0].share, 1) + "%",
      as: t("300 يوم حد العرض للعدّادات (أيام الحرّ والصقيع والمطر). المتوسطات السنوية بتستخدم قاعدة أوسع: 10 شهور مكتملة.",
            "300 days is the threshold for counts (hot days, frost, rain). Annual means use a looser rule: ten complete months."),
      cn: t("أعلى نسبة سنوات ناقصة عند " + sname(rows[0].s) + " (" + pct(rows[0].share, 0) + ")، وأقلها عند " + sname(rows[rows.length - 1].s) +
            " (" + pct(rows[rows.length - 1].share, 0) + "). السنوات الناقصة هي اللي بتخلي المؤشرات فيها فراغ، والفراغ مقصود.",
            "The highest share of incomplete years is " + sname(rows[0].s) + " (" + pct(rows[0].share, 0) + ") and the lowest " + sname(rows[rows.length - 1].s) +
            " (" + pct(rows[rows.length - 1].share, 0) + "). Incomplete years are why indicators have gaps, and the gaps are deliberate.")
    };
  }
});

/* 46 */
ana({
  sec: "quality",
  t: ["محطة استُبعدت: الخرطوم", "One station left out: Khartoum"],
  s: ["محطة فُحصت ولم تدخل اللقطة، والسبب بالأرقام.", "A station examined but not included, with the reason in numbers."],
  ex: { what: ["بيعرض المحطة المستبعدة وعدد أيام القياس فيها في المتوسط، وعدد سنواتها المكتملة، وقارنها بحد الدخول.",
                "It shows the excluded station, its average measured days, its complete years, and compares that with the entry threshold."],
        ana: ["زي ما ترفض شاهد في قضية لأنه ماكانش موجود أغلب الوقت: مش لأنه كذاب، لكنه ماعندوش اللي يكفي.",
              "Like declining a witness who was absent most of the time: not because they lie, but because they do not have enough."],
        why: ["الاستبعاد بقرار مكتوب وسبب رقمي أهم من إخفاء المحطة. أي حد يقدر يراجع القرار.",
              "An exclusion with a written reason and a number is better than a hidden station. Anyone can review the decision."] },
  run: function () {
    var ex = (META.excluded || [])[0];
    if (!ex) return { html: note(t("لا توجد محطة مستبعدة.", "No excluded station.")) };
    return {
      html: figs([
        [t("المحطة", "Station"), esc(t(ex.ar, ex.en)), "", nd(ex.id)],
        [t("سنوات في الملف", "Years in the file"), String(ex.years), t("سنة", "years"), nd(ex.y0 + "–" + ex.y1)],
        [t("متوسط أيام القياس", "Mean measured days"), fmt(ex.avg, 0), t("يوم", "days"), t("من 365", "of 365")],
        [t("سنوات مكتملة (300+)", "Complete years (300+)"), String(ex.complete), t("سنة", "years"), t("حد الدخول", "entry threshold")]
      ]),
      f: "entry requires ≥10 complete months per year\nKhartoum mean = " + fmt(ex.avg, 1) + " days/year → " + ex.complete + " years with ≥300 days",
      as: t("الاستبعاد بيخص هذا البرنامج ومؤشراته، ومش حكم على بيانات المحطة نفسها اللي ممكن تنفع لتحليل موسمي أو لقياس آخر.",
            "The exclusion is this app's decision for these indicators, not a judgement on the station's data, which may serve seasonal or other analysis."),
      cn: t("الخرطوم عندها " + ex.years + " سنة في الملف، لكن متوسط القياس " + fmt(ex.avg, 0) + " يوماً في السنة، وسنوات مكتملة " + ex.complete + " فقط، فاتستبعدت. " +
            "ده معناه إن السودان مش ممثل في اللقطة، والبرنامج بيقول ده بدل ما يقدم محطة ناقصة كأنها كاملة.",
            "Khartoum has " + ex.years + " years in the file but averages " + fmt(ex.avg, 0) + " measured days a year and only " + ex.complete + " complete years, so it was left out. " +
            "Sudan is therefore not represented in the snapshot, and the app says so rather than presenting an incomplete station as complete.")
    };
  }
});

/* 47 */
ana({
  sec: "quality",
  t: ["لماذا 2025 ليست في سلسلة القاهرة؟", "Why 2025 is not in the Cairo series"],
  s: ["آخر سنة في الملف وأيامها، وحد الاكتمال.", "The last year in the file, its day count, and the completeness threshold."],
  ex: { what: ["بياخد آخر سنة في ملف القاهرة، ويعد أيامها الصالحة، ويقارنها بالحد المطلوب لسنة مكتملة.",
                "It takes the last year in the Cairo file, counts its valid days and compares them with the threshold for a complete year."],
        ana: ["زي ما ترفض تحكم على سنة من عشر شهور: الرقم ممكن يكون صح، لكنه مش سنة.",
              "Like refusing to judge a year from ten months: the number may be right, but it is not a year."],
        why: ["السنوات الناقصة هي أكثر سبب للانطباع الكاذب بأن الحرارة انخفضت، لأنها بتظهر كآخر نقطة في الرسم.",
              "Incomplete years are the most common cause of a false impression that temperature fell, because they appear as the last point on a chart."] },
  run: function () {
    var s = ST["62366099999"], v = s.valid || {};
    var ks = Object.keys(v).map(Number).sort(function (a, b) { return a - b; });
    var last = ks[ks.length - 1];
    var lastFull = null;
    ks.forEach(function (y) { if (v[y][0] >= 300) lastFull = y; });
    return {
      html: figs([
        [t("آخر سنة في الملف", "Last year in the file"), nd(String(last)), "", nd(String(v[last][0])) + " " + t("يوم صالح", "valid days")],
        [t("آخر سنة مكتملة", "Last complete year"), nd(String(lastFull)), "", nd(String(v[lastFull][0])) + " " + t("يوم صالح", "valid days")],
        [t("الفرق", "Difference"), String(last - lastFull), t("سنة", "years"), "—"]
      ]),
      f: "complete year requires ≥300 valid days (counts) and ≥10 complete months (means)\n" + last + " has " + v[last][0] + " valid days → not published",
      as: t("السنة الناقصة مش خطأ في الملف؛ هي سنة لسه ماخلصتش أو تغطيتها أقل. البرنامج بيسيبها برة الحساب ومابيكملهاش.",
            "An incomplete year is not a file error; it is a year not yet finished or with lower coverage. The app leaves it out of the calculation and does not complete it."),
      cn: t("ملف القاهرة فيه سنة " + last + " بـ" + v[last][0] + " يوماً صالحاً فقط، فمش داخلة في السلسلة، وآخر سنة مكتملة هي " + lastFull + ". " +
            "لو دخلت، آخر نقطة في الرسم كانت هتبان منخفضة، وده انطباع كاذب.",
            "The Cairo file holds " + last + " with only " + v[last][0] + " valid days, so it is not in the series, and the last complete year is " + lastFull + ". " +
            "Had it been included, the last point on the chart would look low, which is a false impression.")
    };
  }
});

/* 48 */
ana({
  sec: "quality",
  t: ["مؤشرات غائبة تماماً في بعض المحطات", "Indicators entirely absent at some stations"],
  s: ["كل محطة والمؤشرات التي ليس فيها سنة واحدة.", "Each station and the indicators with no single year."],
  ex: { what: ["بيدور على كل محطة وكل مؤشر، ويطلع المؤشرات اللي مالهاش ولا سنة واحدة في تلك المحطة.",
                "It scans every station and indicator and lists the indicators with not a single year at that station."],
        ana: ["زي ما تلاقي في مطعم قائمة فيها أطباق مكتوبة ومش موجودة أصلاً: الأول تعرف إنها مش موجودة قبل ما تطلبها.",
              "Like finding a menu listing dishes that do not exist: you need to know before you order."],
        why: ["الغياب التام مختلف عن الفراغ: الفراغ سنة ناقصة، والغياب معناه إن المؤشر مايتحسبش للمحطة أصلاً.",
              "Total absence differs from a gap: a gap is one missing year, absence means the indicator cannot be computed at all for that station."] },
  run: function () {
    var rows = SC.map(function (s) {
      var miss = CODES.filter(function (c) { return coverage(c, s).n === 0; });
      return { s: s, miss: miss };
    }).filter(function (r) { return r.miss.length; });
    if (!rows.length) return { html: note(t("كل المؤشرات موجودة في كل المحطات.", "Every indicator exists at every station.")) };
    return {
      html: tbl([t("المحطة", "Station"), t("مؤشرات غائبة تماماً", "Indicators entirely absent")],
          rows.map(function (r) { return [esc(sname(r.s)), r.miss.map(function (c) { return esc(iname(c)); }).join(" · ")]; })),
      f: "absent = indicators where the station has zero complete years",
      as: t("الغياب غالباً بسبب طبيعة المكان (مدينة استوائية بلا صقيع) أو بسبب نقص عنصر في الملف، والبرنامج مابيفترضش السبب.",
            "Absence usually comes from the place (a tropical city with no frost) or from a missing element in the file, and the app does not assume which."),
      cn: t("الغياب التام موجود في " + rows.length + " محطة. أشهر مثال: الصقيع في المدن الساحلية والاستوائية، وده غياب حقيقي مش نقص بيانات.",
            "Total absence appears at " + rows.length + " stations. The clearest example is frost in coastal and tropical cities, which is a real absence, not missing data.")
    };
  }
});


/* 77 */
ana({
  sec: "quality",
  t: ["كام يوم في السنة بتقيسه كل محطة؟", "How many days a year does each station actually measure?"],
  s: ["متوسط أيام القياس الصالحة لكل عنصر في كل محطة.", "The mean count of valid measurement days per element at each station."],
  ex: { what: ["بيحسب متوسط عدد الأيام الصالحة في السنة لأعلى حرارة وأدنى حرارة والمطر، لكل محطة.",
                "It averages the number of valid days a year for maximum temperature, minimum temperature and rain at each station."],
        ana: ["زي ما تسأل عن دفتر يوميات مكتوب فيه كل يوم ولا يومين في الأسبوع: اللي مكتوب صحيح، لكن التغطية هي اللي تحدد إنت تقدر تحكم على إيه.",
              "Like asking whether a diary has an entry every day or twice a week: what is written is right, but coverage decides what you can judge."],
        why: ["المحطة اللي بتقيس 250 يوماً في السنة مش زي اللي بتقيس 355: العدّادات والمتوسطات بتتأثر بده قبل أي تحليل.",
              "A station measuring 250 days a year is not the same as one measuring 355: counts and means feel that before any analysis does."] },
  run: function () {
    var rows = SC.map(function (s) {
      var v = ST[s].valid || {}, ys = Object.keys(v);
      if (!ys.length) return null;
      var t = [], n = [], p = [];
      ys.forEach(function (y) { var a = v[y]; t.push(a[0]); n.push(a[1]); p.push(a[2]); });
      return { s: s, t: mean(t), n: mean(n), p: mean(p), years: ys.length };
    }).filter(function (r) { return r; }).sort(function (a, b) { return b.t - a.t; });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: tbl([t("المحطة", "Station"), t("أعلى حرارة", "Max temp"), t("أدنى حرارة", "Min temp"), t("المطر", "Rain"), t("سنوات", "Years")],
        rows.map(function (r) { return [esc(sname(r.s)), fmt(r.t, 0), fmt(r.n, 0), fmt(r.p, 0), String(r.years)]; })),
      f: "mean days(s) = Σ valid days ÷ years present, per element\n" +
         rows.slice(0, 3).map(function (r) { return sname(r.s) + ": max " + fmt(r.t, 0) + ", min " + fmt(r.n, 0) + ", rain " + fmt(r.p, 0); }).join("\n"),
      as: t("الأيام الصالحة هي الأيام غير المستبعدة بعلم جودة، ومش بالضرورة كل أيام السنة. المحطة ممكن تسجل يوماً بقيمة ناقصة لا تدخل.",
            "Valid days are the days not dropped by a quality flag, not necessarily every day of the year. A station may record a day whose value cannot be used."),
      cn: t("أعلى تغطية عند " + sname(rows[0].s) + " (" + fmt(rows[0].t, 0) + " يوماً في السنة لأعلى حرارة) وأقلها عند " + sname(rows[rows.length - 1].s) +
            " (" + fmt(rows[rows.length - 1].t, 0) + "). " +
            "المحطات اللي تغطيتها أقل من 300 يوم بتفقد سنوات كاملة من العدّادات، وده اللي بيفسر فراغات كتير في التحليلات السابقة.",
            "The best coverage is " + sname(rows[0].s) + " (" + fmt(rows[0].t, 0) + " days a year for maximum temperature) and the weakest is " + sname(rows[rows.length - 1].s) +
            " (" + fmt(rows[rows.length - 1].t, 0) + "). " +
            "Stations below 300 days lose whole years from the counts, which explains many of the gaps in earlier analyses.")
    };
  }
});

/* 78 */
ana({
  sec: "quality",
  t: ["سنوات كاملة سقطت من العدّادات", "Whole years dropped from the counts"],
  s: ["عدد السنوات التي لم تصل إلى 300 يوم قياس صالح.", "The number of years that never reached 300 valid measurement days."],
  ex: { what: ["بيعد في كل محطة السنوات اللي فيها أقل من 300 يوم قياس لأعلى حرارة، ويقارنها بعدد سنوات السجل.",
                "It counts the years with fewer than 300 valid maximum-temperature days at each station and compares that with the record's years."],
        ana: ["زي ما تفقد صفحات من دفتر الحضور فتبقى غير قادر على حساب نسبة الحضور لبعض الشهور.",
              "Like losing pages from an attendance book so you cannot compute attendance for some months."],
        why: ["قاعدة الـ300 يوم بتشيل سنوات كاملة من التحليل. المستخدم لازم يعرف حجم اللي اتشال قبل ما يثق في المعدل.",
              "The 300-day rule removes whole years from the analysis. A reader needs the size of what was removed before trusting a rate."] },
  run: function () {
    var rows = SC.map(function (s) {
      var v = ST[s].valid || {}, ys = Object.keys(v);
      if (!ys.length) return null;
      var low = ys.filter(function (y) { return v[y][0] < 300; }).length;
      return { s: s, low: low, years: ys.length, share: low / ys.length * 100 };
    }).filter(function (r) { return r; }).sort(function (a, b) { return b.share - a.share; });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.share, year: r.low + "/" + r.years, color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("نسبة السنوات الساقطة", "Share of dropped years") }) +
        tbl([t("المحطة", "Station"), t("سنوات أقل من 300 يوم", "Years under 300 days"), t("سنوات السجل", "Record years"), t("النسبة", "Share")],
          rows.map(function (r) { return [esc(sname(r.s)), String(r.low), String(r.years), pct(r.share, 0)]; })),
      f: "share(s) = years with < 300 valid TMAX days ÷ years present\n" +
         rows.slice(0, 3).map(function (r) { return "share(" + sname(r.s) + ") = " + r.low + " ÷ " + r.years + " = " + fmt(r.share, 1) + "%"; }).join("\n"),
      as: t("الحساب على أعلى حرارة فقط، لأنها أكثر عنصر مكتمل. عنصر أدنى حرارة أو المطر ممكن يكون أسوأ في نفس المحطة.",
            "The count uses maximum temperature only, as the most complete element. Minimum temperature or rain can be worse at the same station."),
      cn: t("أعلى نسبة سقوط عند " + sname(rows[0].s) + " (" + pct(rows[0].share, 0) + " من سنواتها) وأقلها عند " + sname(rows[rows.length - 1].s) + " (" + pct(rows[rows.length - 1].share, 0) + "). " +
            "يعني في محطات أغلب سنينها مش داخلة في أي عدّاد، وأي معدل ليها محسوب على أقل من نص السجل.",
            "The highest share of dropped years is " + sname(rows[0].s) + " (" + pct(rows[0].share, 0) + " of its years) and the lowest is " + sname(rows[rows.length - 1].s) + " (" + pct(rows[rows.length - 1].share, 0) + "). " +
            "At some stations most years never enter any count, so any rate there rests on less than half the record.")
    };
  }
});

/* 79 */
ana({
  sec: "quality",
  t: ["فرق التغطية بين أعلى وأدنى حرارة", "The coverage gap between maxima and minima"],
  s: ["الفرق في أيام القياس بين العنصرين في نفس المحطة.", "The difference in measured days between the two elements at the same station."],
  ex: { what: ["بيقارن متوسط أيام قياس أعلى حرارة بأيام قياس أدنى حرارة في كل محطة، ويطلع الفرق.",
                "It compares the mean days of maximum-temperature measurement with those of minimum temperature at each station."],
        ana: ["زي ما تلاقي شخص بيسجل حرارته كل صباح وبينسى المساء: السجل موجود، لكنه نصف سجل.",
              "Like someone who records their temperature every morning and forgets the evening: a record exists, but it is half a record."],
        why: ["المتوسط السنوي في هذا البرنامج محسوب من العنصرين معاً، فالفرق بين تغطيتهما بيقلل عدد السنوات المكتملة بشكل غير متوقع.",
              "This app's annual mean is built from both elements, so a gap between their coverage cuts complete years unexpectedly."] },
  run: function () {
    var rows = SC.map(function (s) {
      var v = ST[s].valid || {}, ys = Object.keys(v);
      if (!ys.length) return null;
      var t = [], n = [];
      ys.forEach(function (y) { t.push(v[y][0]); n.push(v[y][1]); });
      var mt = mean(t), mn = mean(n);
      return { s: s, t: mt, n: mn, d: mt - mn };
    }).filter(function (r) { return r; }).sort(function (a, b) { return b.d - a.d; });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.d, year: t("يوم", "days"), color: scolor(r.s) }; }), { dec: 0, ml: 160, aria: t("فرق التغطية", "Coverage gap") }) +
        tbl([t("المحطة", "Station"), t("أيام أعلى حرارة", "Max days"), t("أيام أدنى حرارة", "Min days"), t("الفرق", "Gap")],
          rows.map(function (r) { return [esc(sname(r.s)), fmt(r.t, 0), fmt(r.n, 0), sgn(r.d, 0)]; })),
      f: "gap(s) = mean valid TMAX days − mean valid TMIN days\n" +
         rows.slice(0, 3).map(function (r) { return "gap(" + sname(r.s) + ") = " + fmt(r.t, 0) + " − " + fmt(r.n, 0) + " = " + fmt(r.d, 0); }).join("\n"),
      as: t("الفرق محسوب على متوسط الأيام، وممكن يكون أكبر في سنوات معينة. المحطة اللي تغطيتها متساوية تظهر بفرق قريب من الصفر.",
            "The gap uses mean day counts and may be larger in particular years. A station with even coverage shows a gap near zero."),
      cn: t("أكبر فرق عند " + sname(rows[0].s) + " (" + fmt(rows[0].d, 0) + " يوماً في المتوسط) وأصغر فرق عند " + sname(rows[rows.length - 1].s) + " (" + fmt(rows[rows.length - 1].d, 0) + "). " +
            "المحطات ذات الفرق الكبير بتدخل المتوسط السنوي في سنوات قليلة فقط، وده اللي بيفسر ليه بعض المحطات عندها 40 سنة لأعلى حرارة و11 سنة للمتوسط.",
            "The widest gap is " + sname(rows[0].s) + " (" + fmt(rows[0].d, 0) + " days on average) and the narrowest is " + sname(rows[rows.length - 1].s) + " (" + fmt(rows[rows.length - 1].d, 0) + "). " +
            "Stations with a wide gap enter the annual mean in only a few years, which explains why some hold 40 years of maxima but 11 years of means.")
    };
  }
});

/* 80 */
ana({
  sec: "quality",
  t: ["سنوات عدّت العتبة بالعافية", "Years that barely cleared the threshold"],
  s: ["السنوات التي عندها 300–319 يوم قياس فقط.", "Years holding only 300–319 measurement days."],
  ex: { what: ["بيعد السنوات اللي عدد أيامها بين 300 و319، أي فوق حد العدّاد بقليل، ويقارنها بكل السنوات اللي دخلت العدّادات.",
                "It counts the years with 300–319 valid days, just above the counting threshold, and compares them with all years that entered the counts."],
        ana: ["زي ما تنجح بدرجة واحدة فوق النجاح: النتيجة مقبولة، لكنها هشة.",
              "Like passing an exam by one mark: the result counts, but it is fragile."],
        why: ["لو نسبة كبيرة من السنوات على الحد، فالعدّاد نفسه بيتأثر بفقد يوم أو يومين، والمقارنة بين السنين تصبح أقل ثباتاً.",
              "If a large share of years sits at the threshold, the count itself moves with a day or two lost, and year-to-year comparison becomes less stable."] },
  run: function () {
    var rows = SC.map(function (s) {
      var v = ST[s].valid || {}, ys = Object.keys(v);
      if (!ys.length) return null;
      var ok = ys.filter(function (y) { return v[y][0] >= 300; });
      var edge = ok.filter(function (y) { return v[y][0] < 320; });
      return { s: s, ok: ok.length, edge: edge.length, share: ok.length ? edge.length / ok.length * 100 : null };
    }).filter(function (r) { return r && r.ok; }).sort(function (a, b) { return b.share - a.share; });
    if (rows.length < 3) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: tbl([t("المحطة", "Station"), t("سنوات دخلت العدّادات", "Years in the counts"), t("منها 300–319 يوماً", "Of which 300–319"), t("النسبة", "Share")],
        rows.map(function (r) { return [esc(sname(r.s)), String(r.ok), String(r.edge), pct(r.share, 0)]; })),
      f: "share(s) = years with 300–319 valid TMAX days ÷ years with ≥300\n" +
         rows.slice(0, 3).map(function (r) { return "share(" + sname(r.s) + ") = " + r.edge + " ÷ " + r.ok + " = " + fmt(r.share, 1) + "%"; }).join("\n"),
      as: t("النطاق 300–319 اختيار لعرض الهشاشة، والحد الرسمي في البرنامج 300 يوم. أي تعديل في الحد بيغير عدد السنوات الداخلة.",
            "The 300–319 band is a choice to show fragility; the app's official threshold is 300 days. Moving the threshold changes how many years qualify."),
      cn: t("أعلى نسبة سنوات على الحد عند " + sname(rows[0].s) + " (" + pct(rows[0].share, 0) + ") وأقلها عند " + sname(rows[rows.length - 1].s) + " (" + pct(rows[rows.length - 1].share, 0) + "). " +
            "المحطات اللي نسبة الهشاشة فيها عالية لازم تُقرأ أرقامها كتقريب، لأن يومين ضايعين كانوا ممكن يخرجوا السنة من الحساب.",
            "The highest share of edge years is " + sname(rows[0].s) + " (" + pct(rows[0].share, 0) + ") and the lowest is " + sname(rows[rows.length - 1].s) + " (" + pct(rows[rows.length - 1].share, 0) + "). " +
            "At stations with high fragility the numbers should be read as approximations, because two missing days could have dropped the year.")
    };
  }
});

/* 81 */
ana({
  sec: "quality",
  t: ["هل السنوات الناقصة بتقرأ أسخن؟", "Do sparse years read hotter?"],
  s: ["ارتباط عدد أيام القياس بالمتوسط السنوي في كل محطة.", "The correlation between measured days and the annual mean at each station."],
  ex: { what: ["بيربط عدد الأيام الصالحة في السنة بالمتوسط السنوي في نفس السنة، ويحسب الارتباط لكل محطة.",
                "It pairs each year's valid day count with that year's annual mean and computes the correlation at each station."],
        ana: ["زي ما تشك إن اللي بيجاوب على أسئلة أقل بياخد متوسط أعلى: لو الارتباط قوي، الأرقام فيها تحيز من طريقة الجمع.",
              "Like suspecting that whoever answers fewer questions gets a higher average: a strong correlation means the numbers carry a collection bias."],
        why: ["لو السنوات الناقصة أسخن بشكل منهجي، فكل اتجاه محسوب بيتأثر بتراجع التغطية مش بالمناخ وحده.",
              "If sparse years read systematically warmer, every computed trend is affected by falling coverage rather than by climate alone."] },
  run: function () {
    var rows = SC.map(function (s) {
      var v = ST[s].valid || {}, o = serOf("TMEAN", s);
      var pts = Object.keys(o).map(Number).filter(function (y) { return v[y]; }).map(function (y) { return [v[y][0], o[y]]; });
      if (pts.length < 10) return null;
      return { s: s, r: pearson(pts), n: pts.length };
    }).filter(function (r) { return r && r.r !== null; }).sort(function (a, b) { return Math.abs(b.r) - Math.abs(a.r); });
    if (rows.length < 3) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    return {
      html: tbl([t("المحطة", "Station"), t("الارتباط", "Correlation"), t("السنوات", "Years")],
        rows.map(function (r) { return [esc(sname(r.s)), sgn(r.r, 2), String(r.n)]; })),
      f: "r(s) = Pearson correlation between valid TMAX days and TMEAN within station s\n" +
         rows.slice(0, 3).map(function (r) { return "r(" + sname(r.s) + ") = " + fmt(r.r, 3) + " over " + r.n + " years"; }).join("\n"),
      as: t("الارتباط داخل المحطة الواحدة، فمش بيتأثر باختلاف المناخ بين المدن. لكنه مش دليل سببية، وارتباط ضعيف لا ينفي تحيزاً في سنوات معينة.",
            "The correlation is within one station, so it is not driven by climate differences between cities. It is not evidence of cause, and a weak value does not rule out bias in particular years."),
      cn: t("أقوى ارتباط عند " + sname(rows[0].s) + " (" + sgn(rows[0].r, 2) + ") وأضعفه عند " + sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].r, 2) + "). " +
            (Math.abs(rows[0].r) > 0.4 ? "في محطة واحدة على الأقل الارتباط ملحوظ، فالسنوات الناقصة عندها بتميل لتكون أسخن أو أبرد بشكل منهجي، وده تحيز يستحق ذكراً مع أي اتجاه." :
             "الارتباطات كلها ضعيفة، فمفيش دليل على تحيز منهجي من نقص التغطية في هذه المحطات."),
            "The strongest correlation is " + sname(rows[0].s) + " (" + sgn(rows[0].r, 2) + ") and the weakest is " + sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].r, 2) + "). " +
            (Math.abs(rows[0].r) > 0.4 ? "At least one station shows a noticeable correlation, so its sparse years tend to read warmer or cooler systematically, a bias worth naming beside any trend." :
             "All correlations are weak, so there is no evidence of a systematic bias from sparse coverage at these stations."))
    };
  }
});

/*__Q_END__*/
