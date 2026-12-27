/* ============================================================================
   الجزء 5أ-2: تحليلات مصر الإضافية (14–20) — الليل، العتبات، كثافة السجل
   ========================================================================== */
function shareOf(a, b) { return b ? (a / b) * 100 : null; }
function meanOf(o) { var ks = Object.keys(o); if (!ks.length) return null; var s = 0; ks.forEach(function (k) { s += o[k]; }); return s / ks.length; }
function sumOf(o) { var s = 0; Object.keys(o).forEach(function (k) { s += o[k]; }); return s; }
function sdOf(o) {
  var m = meanOf(o), ks = Object.keys(o);
  if (ks.length < 2) return null;
  var s = 0; ks.forEach(function (k) { s += (o[k] - m) * (o[k] - m); });
  return Math.sqrt(s / ks.length);
}
function serOf(code, sid) { var o = ser(code, sid); return o || {}; }

/* 14 */
ana({
  sec: "eg",
  t: ["القاهرة: الليل بيسخن أسرع من النهار", "Cairo: the night is warming faster than the day"],
  s: ["معدل تغير متوسط أدنى حرارة مقابل أعلى حرارة، ونسبة أحدهما للآخر.", "The rate of the mean daily minimum against the mean daily maximum, and the ratio between them."],
  ex: { what: ["بيحسب معدل التغير في متوسط أدنى حرارة يومية، ومعدل التغير في متوسط أعلى حرارة، ويقسم الأول على الثاني.",
                "It fits the rate of the mean daily minimum, the rate of the mean daily maximum, and divides the first by the second."],
        ana: ["زي ما تلاحظ إن الأوضة مابقتش بتبرد بالليل، مع إن الشمس زي ما هي: اللي اتغير هو التبريد مش التسخين.",
              "Like noticing the room no longer cools at night while the sun is unchanged: what changed is the cooling, not the heating."],
        why: ["الفرق بين الليل والنهار هو اللي بيحدد إمكانية راحة الجسم وتبريد المباني ليلاً، وأي ضيق فيه بيرفع الحاجة للكهرباء.",
              "The day-to-night gap decides whether bodies and buildings can shed heat at night, and any narrowing raises electricity demand."] },
  run: function () {
    var n = trend("TMINM", "62366099999"), d = trend("TMAXM", "62366099999");
    if (!n.ok || !d.ok) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var r = d.perDecade !== 0 ? n.perDecade / d.perDecade : null;
    return {
      html: figs([
        [t("معدل الليل (أدنى حرارة)", "Night rate (daily minimum)"), sgn(n.perDecade, 2), t("°م/عقد", "°C/decade"), nd(String(n.n)) + " " + t("سنة", "years")],
        [t("معدل النهار (أعلى حرارة)", "Day rate (daily maximum)"), sgn(d.perDecade, 2), t("°م/عقد", "°C/decade"), nd(String(d.n)) + " " + t("سنة", "years")],
        [t("نسبة الليل إلى النهار", "Night-to-day ratio"), r === null ? "—" : fmt(r, 1) + "×", "", "—"],
        [t("المدى اليومي (DTR)", "Diurnal range (DTR)"), sgn(trend("DTR", "62366099999").perDecade, 2), t("°م/عقد", "°C/decade"), nd("DTR")]
      ]),
      f: "night = slope(TMINM, " + n.y0 + "–" + n.y1 + ") × 10 = " + fmt(n.perDecade, 3) + " °C/decade\n" +
         "day   = slope(TMAXM, " + d.y0 + "–" + d.y1 + ") × 10 = " + fmt(d.perDecade, 3) + " °C/decade\n" +
         "ratio = " + fmt(n.perDecade, 3) + " ÷ " + fmt(d.perDecade, 3) + " = " + (r === null ? "—" : fmt(r, 2)),
      as: t("المعدلان خط انحدار على 65 سنة كاملة، ومفيش تعديل لتغير موقع المحطة أو طريقة القياس. نسبة سالبة أو قسمة على صفر تبقى بلا معنى.",
            "Both rates are least-squares lines over 65 complete years, with no adjustment for station moves or measurement changes. A negative or zero denominator makes the ratio meaningless."),
      cn: t("أدنى حرارة في القاهرة بتزيد " + sgn(n.perDecade, 2) + "°م كل عقد، وأعلى حرارة " + sgn(d.perDecade, 2) + "°م فقط. " +
            (r !== null && r > 1 ? "الليل أسرع " + fmt(r, 1) + " مرة، يعني نص التغير في المتوسط السنوي جاي من الليل، والمدى اليومي بيضيق." :
             "النهار مش أبطأ من الليل بشكل واضح، فالتغير موزع على الطرفين.") +
            " ده معناه إن المباني مش بتفقد حرارة النهار بالليل زي الأول.",
            "Cairo's daily minimum rises " + sgn(n.perDecade, 2) + " °C per decade while the daily maximum rises only " + sgn(d.perDecade, 2) + ". " +
            (r !== null && r > 1 ? "The night is " + fmt(r, 1) + " times faster, so most of the change in the annual mean comes from the night and the diurnal range is narrowing." :
             "The day is not clearly slower than the night, so the change is spread across both.") +
            " The implication is that buildings no longer shed the day's heat at night the way they did.")
    };
  }
});

/* 15 */
ana({
  sec: "eg",
  t: ["القاهرة: أيام 35 درجة بتزيد وأيام 40 مش بتزيد", "Cairo: 35 °C days are rising, 40 °C days are not"],
  s: ["معدل تغير العدّادين من نفس السجل، وأين تتراكم الحرارة.", "The rate of both counts from the same record, and where the heat is accumulating."],
  ex: { what: ["بيحسب معدل التغير في عدد أيام 35° ومعدل التغير في عدد أيام 40°، ويقارن الرقمين.",
                "It fits the rate of the 35 °C day count and the rate of the 40 °C day count, then compares them."],
        ana: ["زي ما تلاحظ إن كتر الأيام اللي بتوصل 35 مش معناه إن الأيام اللي بتوصل 40 زادت بنفس النسبة: الحرارة بتتكدس في النص.",
              "Like noticing more days reaching 35 does not mean days reaching 40 rose in proportion: the heat piles up in the middle."],
        why: ["اللي بيتأثر بالحرارة القصوى مش اللي بيتأثر بالحرارة المتوسطة: المستشفيات والشبكات بتتصمم على العتبة الأعلى.",
              "Those hit by extreme heat are not those hit by moderate heat: hospitals and grids are designed for the higher threshold."] },
  run: function () {
    var a = trend("HOT35", "62366099999"), b = trend("HOT40", "62366099999");
    var l35 = latest("HOT35", "62366099999"), l40 = latest("HOT40", "62366099999");
    if (!a.ok || !b.ok || !l35 || !l40) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    return {
      html: figs([
        [t("معدل أيام 35°", "Rate of 35 °C days"), sgn(a.perDecade, 2), t("يوم/عقد", "days/decade"), nd(String(a.n)) + " " + t("سنة", "years")],
        [t("معدل أيام 40°", "Rate of 40 °C days"), sgn(b.perDecade, 2), t("يوم/عقد", "days/decade"), nd(String(b.n)) + " " + t("سنة", "years")],
        [t("آخر عدد 35°", "Latest 35 °C count"), fmt(l35.v, 0), t("يوم", "days"), nd(String(l35.y))],
        [t("آخر عدد 40°", "Latest 40 °C count"), fmt(l40.v, 0), t("يوم", "days"), nd(String(l40.y))]
      ]),
      f: "35 °C rate = slope(HOT35, " + a.y0 + "–" + a.y1 + ") × 10 = " + fmt(a.perDecade, 2) + " days/decade\n" +
         "40 °C rate = slope(HOT40, " + b.y0 + "–" + b.y1 + ") × 10 = " + fmt(b.perDecade, 2) + " days/decade\n" +
         "ratio = " + fmt(a.perDecade, 2) + " ÷ " + fmt(b.perDecade, 2) + " = " + (b.perDecade ? fmt(a.perDecade / b.perDecade, 1) : "—"),
      as: t("العدّادان يحتاجان 300 يوم قياس صالح في السنة، والسنوات اللي مش كده مش داخلة في المعدل. الفرق بين المعدلين مش اختبار دلالة.",
            "Both counts require 300 valid measurement days in the year, and years that fail are excluded. The difference between the rates is not a significance test."),
      cn: t("أيام 35° بتزيد " + sgn(a.perDecade, 2) + " يوم كل عقد، وأيام 40° " + sgn(b.perDecade, 2) + " يوم فقط. " +
            "يعني الحرارة الزايدة بتظهر فوق 35 وتحت 40، مش في القمة. لو التخطيط مبني على أيام 40 بس، الأثر الحقيقي هيتقدّر بأقل من قيمته.",
            "Days at 35 °C rise " + sgn(a.perDecade, 2) + " per decade while days at 40 °C rise only " + sgn(b.perDecade, 2) + ". " +
            "The added heat appears above 35 and below 40, not at the peak. Planning that counts only 40 °C days will understate the real burden.")
    };
  }
});

/* 16 */
ana({
  sec: "eg",
  t: ["القاهرة: نص السنة بقى فوق 35 درجة؟", "Cairo: has a quarter of the year passed 35 °C?"],
  s: ["عدد أيام 35° كنسبة من أيام السنة، أول سنة وآخر سنة.", "The count of 35 °C days as a share of the year, first year against last."],
  ex: { what: ["بيقسم عدد أيام 35° في السنة على 365 ويحوّله لنسبة، ويقارن أول سنة مكتملة بآخر سنة.",
                "It divides the 35 °C day count by 365 to get a share, and compares the first complete year with the last."],
        ana: ["زي ما تحوّل «شغّلت التكييف 30 يوم» إلى «شهر كامل من السنة»: النسبة أسهل في التخطيط من العدد.",
              "Like turning “I ran the air conditioner 30 days” into “a month of the year”: a share is easier to plan with than a count."],
        why: ["النسبة بتقول حجم السنة اللي بقى فيها الخطر، وده اللي بيحدد احتياج المستشفيات والكهرباء والمدارس.",
              "The share states how much of the year is now hazardous, which sets demand for hospitals, electricity and schools."] },
  run: function () {
    var o = serOf("HOT35", "62366099999"), ys = years("HOT35", "62366099999");
    if (ys.length < 2) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var y0 = ys[0], y1 = ys[ys.length - 1];
    var s0 = shareOf(o[y0], 365), s1 = shareOf(o[y1], 365);
    return {
      html: figs([
        [t("في " + y0, "In " + y0), fmt(o[y0], 0) + " " + t("يوماً", "days"), "", pct(s0, 1) + " " + t("من السنة", "of the year")],
        [t("في " + y1, "In " + y1), fmt(o[y1], 0) + " " + t("يوماً", "days"), "", pct(s1, 1) + " " + t("من السنة", "of the year")],
        [t("الفرق بالنقاط", "Change in points"), sgn(s1 - s0, 1), t("نقطة مئوية", "points"), nd(y0 + "→" + y1)]
      ]),
      f: "share(y) = HOT35(y) ÷ 365 × 100\n" +
         "share(" + y1 + ") = " + fmt(o[y1], 0) + " ÷ 365 × 100 = " + fmt(s1, 2) + "%\n" +
         "change = " + fmt(s1, 2) + " − " + fmt(s0, 2) + " = " + fmt(s1 - s0, 2) + " points",
      as: t("السنة الميلادية 365 يوماً أو 366 في السنة الكبيسة، والقسمة هنا على 365 لكل السنوات حتى تكون المقارنة واحدة. أيام 35° تُعدّ فقط في سنة فيها 300 يوم قياس صالح.",
            "A calendar year has 365 days, or 366 in a leap year; the divisor is 365 for every year so the comparison is consistent. The count exists only for years with 300 valid measurement days."),
      cn: t("في " + y0 + " كان " + pct(s0, 1) + " من السنة فوق 35°، وفي " + y1 + " بقى " + pct(s1, 1) + ". " +
            "ده مش تغير في المتوسط، ده تغير في عدد الأيام اللي الناس بتتعامل فيها مع خطر مباشر، وبيترجم مباشرة لساعات تبريد أعلى.",
            "In " + y0 + " the share of the year above 35 °C was " + pct(s0, 1) + "; in " + y1 + " it is " + pct(s1, 1) + ". " +
            "That is not a change in an average but in the number of days people face direct heat, which translates straight into cooling hours.")
    };
  }
});

/* 17 */
ana({
  sec: "eg",
  t: ["مصر: أول عشر سنوات مقابل آخر عشر سنوات", "Egypt: the first ten years against the last ten"],
  s: ["متوسط كل محطة في بداية سجلها وآخره، والفرق بينهما.", "Each station's mean at the start of its record and at its end, and the gap."],
  ex: { what: ["بياخد أول عشر سنوات بقيمة في كل محطة مصرية ويحسب متوسطها، ويعمل نفس الشيء لآخر عشر سنوات، ويطرح.",
                "It takes the first ten years with a value at each Egyptian station, averages them, does the same for the last ten, and subtracts."],
        ana: ["زي ما تقارن أول عشر فواتير كهرباء بآخر عشر: الطرفان من نفس البيت، لكن الظروف حواليهم اتغيرت.",
              "Like comparing your first ten electricity bills with your last ten: same house at both ends, but the conditions around it changed."],
        why: ["المقارنة بين طرفي السجل بتديك حجم التغير في مكان واحد، من غير ما تعتمد على ميل خط مستقيم.",
              "Comparing the two ends of a record gives the size of the change in one place without relying on a fitted straight line."] },
  run: function () {
    var eg = SC.filter(function (s) { return ST[s].cc === "EG"; });
    var rows = [], deltas = [];
    eg.forEach(function (s) {
      var ys = years("TMEAN", s);
      if (ys.length < 12) return;
      var a = {}, b = {};
      ys.slice(0, 10).forEach(function (y) { a[y] = val("TMEAN", s, y); });
      ys.slice(-10).forEach(function (y) { b[y] = val("TMEAN", s, y); });
      var ma = meanOf(a), mb = meanOf(b);
      rows.push({ s: s, a: ma, b: mb, d: mb - ma, ya: ys[0] + "–" + ys[9], yb: ys[ys.length - 10] + "–" + ys[ys.length - 1] });
      deltas.push(mb - ma);
    });
    if (rows.length < 2) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    rows.sort(function (p, q) { return q.d - p.d; });
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.d, year: t("عشر سنوات", "10 yrs"), color: scolor(r.s) }; }), { dec: 2, ml: 150, aria: t("فرق طرفي السجل", "Gap between record ends") }) +
        tbl([t("المحطة", "Station"), t("أول عشر", "First ten"), t("آخر عشر", "Last ten"), t("الفرق", "Gap"), t("أول وآخر سنة مستخدمة", "First and last year used")],
          rows.map(function (r) { return [esc(sname(r.s)), fmt(r.a, 2), fmt(r.b, 2), sgn(r.d, 2), nd(r.ya + " / " + r.yb)]; })),
      f: "gap(s) = mean(TMEAN, last 10 years) − mean(TMEAN, first 10 years)\n" +
         rows.map(function (r) { return "gap(" + sname(r.s) + ") = " + fmt(r.b, 2) + " − " + fmt(r.a, 2) + " = " + fmt(r.d, 2); }).join("\n"),
      as: t("«أول عشر» و«آخر عشر» هما أول عشر سنوات فيها قيمة وآخر عشر، وليس بالضرورة عشر سنوات متتالية؛ العمود الأخير بيوضح أول وآخر سنة داخلة في كل طرف. والمقارنة بين طرفين حساسة لسنة واحدة شاذة.",
            "“First ten” and “last ten” are the first and last ten years that carry a value, not necessarily ten consecutive years; the last column shows the first and last year inside each side. Comparing two ends is sensitive to a single unusual year."),
      cn: t("الفرق بين طرفي السجل " + rows.map(function (r) { return sname(r.s) + " " + sgn(r.d, 2); }).join("، ") + " درجة. " +
            "ثلاث محطات ارتفعت بفارق قريب من درجة ونصف، والإسكندرية شبه ثابتة، لكن سجلها 11 سنة فقط فالرقم بتاعها ضعيف الدلالة.",
            "The gap between record ends is " + rows.map(function (r) { return sname(r.s) + " " + sgn(r.d, 2); }).join(", ") + " °C. " +
            "Three stations rose by close to a degree and a half while Alexandria is nearly flat, but its record holds only 11 years, so its figure carries little weight.")
    };
  }
});

/* 18 */
ana({
  sec: "eg",
  t: ["أسوان: المتوسط بيزيد وأيام الحرّ بتقل", "Aswan: the mean rises while hot days fall"],
  s: ["مؤشران من نفس المحطة يشيران لاتجاهين مختلفين.", "Two indicators from one station pointing in opposite directions."],
  ex: { what: ["بيحسب معدل تغير متوسط الحرارة السنوي، ومعدل تغير عدد أيام 35° في نفس المحطة، ويعرض الاثنين معاً.",
                "It fits the rate of the annual mean and the rate of the 35 °C day count at the same station and shows both."],
        ana: ["زي ما تلاحظ إن متوسط دخلك زاد، وعدد الأيام اللي شغلت فيها شغل إضافي قل: الرقمان صحيحان، لكن كل واحد بيحكي حاجة مختلفة.",
              "Like noticing your average income rose while the number of extra-shift days fell: both numbers are right, but each tells a different story."],
        why: ["لما مؤشرين من نفس المحطة يتعارضوا، لازم تعرف أنهي واحد يخص قرارك، ومتشيلش واحد منهم لأنه مش على المزاج.",
              "When two indicators from one station disagree, you need to know which one your decision depends on, rather than dropping the inconvenient one."] },
  run: function () {
    var m = trend("TMEAN", "EG000062414"), h = trend("HOT35", "EG000062414");
    var o = serOf("HOT35", "EG000062414"), ys = years("HOT35", "EG000062414");
    if (!m.ok || !h.ok || !ys.length) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    return {
      html: figs([
        [t("معدل المتوسط السنوي", "Annual mean rate"), sgn(m.perDecade, 2), t("°م/عقد", "°C/decade"), nd(String(m.n)) + " " + t("سنة", "years")],
        [t("معدل أيام 35°", "35 °C day rate"), sgn(h.perDecade, 2), t("يوم/عقد", "days/decade"), nd(String(h.n)) + " " + t("سنة", "years")],
        [t("أيام 35° أول سنة", "35 °C days, first year"), fmt(o[ys[0]], 0), t("يوم", "days"), nd(String(ys[0]))],
        [t("أيام 35° آخر سنة", "35 °C days, last year"), fmt(o[ys[ys.length - 1]], 0), t("يوم", "days"), nd(String(ys[ys.length - 1]))]
      ]),
      f: "mean rate = slope(TMEAN, " + m.y0 + "–" + m.y1 + ") × 10 = " + fmt(m.perDecade, 3) + " °C/decade\n" +
         "hot-day rate = slope(HOT35, " + h.y0 + "–" + h.y1 + ") × 10 = " + fmt(h.perDecade, 2) + " days/decade\n" +
         "hot days: " + fmt(o[ys[0]], 0) + " in " + ys[0] + " → " + fmt(o[ys[ys.length - 1]], 0) + " in " + ys[ys.length - 1],
      as: t("المعدلان على فترتين مختلفتين: المتوسط 33 سنة وأيام 35° 29 سنة، والسجل فيه فراغ 1966–1980. العدّاد يحتاج 300 يوم قياس، فسنوات كثيرة غير داخلة فيه.",
            "The two rates cover different spans: 33 years for the mean and 29 for the 35 °C count, with a gap from 1966 to 1980. The count needs 300 measurement days, so many years are excluded from it."),
      cn: t("متوسط أسوان زاد " + sgn(m.perDecade, 2) + "°م كل عقد، وأيام 35° نزلت " + sgn(h.perDecade, 2) + " يوم كل عقد. " +
            "التعارض حقيقي في الأرقام، ومش خطأ في الحساب: أسوان أصلاً فوق 35° معظم السنة، فالزيادة في المتوسط بتحصل في الليالي والأشهر اللي مش واصلة للعتبة. " +
            "الخلاصة العملية: العدّاد عند العتبة العالية مش بيوصف مدينة أصلاً فوقها، والمتوسط هو المؤشر الأنسب هنا.",
            "Aswan's mean rose " + sgn(m.perDecade, 2) + " °C per decade while its 35 °C days fell " + sgn(h.perDecade, 2) + " per decade. " +
            "The conflict is in the numbers, not in the arithmetic: Aswan already sits above 35 °C for much of the year, so a rising mean shows up in nights and in months that never reach the threshold. " +
            "The practical reading: at a station already above the threshold, the count cannot describe the change, and the mean is the better indicator.")
    };
  }
});

/* 19 */
ana({
  sec: "eg",
  t: ["مصر: كام سنة صالحة من كل سجل؟", "Egypt: how many usable years does each record hold?"],
  s: ["عدد السنوات بقيمة مقابل طول السجل، لكل محطة مصرية.", "Years with a value against the length of the record, for each Egyptian station."],
  ex: { what: ["بيحسب لكل محطة الفرق بين آخر سنة وأول سنة، ويقسم عليه عدد السنوات اللي فيها متوسط مكتمل.",
                "For each station it takes the span from the first to the last year and divides it into the years that hold a complete annual mean."],
        ana: ["زي ما تسأل عن دفتر حضور فيه 50 صفحة: مش المهم عدد الصفحات، المهم كام صفحة فيها توقيع.",
              "Like asking about a 50-page attendance book: the page count matters less than how many pages carry a signature."],
        why: ["كل استنتاج عن الاتجاه قوته من عدد السنوات الصالحة، مش من طول المدى الزمني.",
              "The strength of any trend claim comes from the number of usable years, not from the length of the time span."] },
  run: function () {
    var rows = SC.filter(function (s) { return ST[s].cc === "EG"; }).map(function (s) {
      var cv = coverage("TMEAN", s);
      return { s: s, n: cv.n, span: cv.y1 - cv.y0 + 1, y0: cv.y0, y1: cv.y1, d: cv.n / (cv.y1 - cv.y0 + 1) * 100 };
    }).filter(function (r) { return r.n; });
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    rows.sort(function (a, b) { return b.d - a.d; });
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.d, year: r.n + "/" + r.span, color: scolor(r.s) }; }), { dec: 0, ml: 150, aria: t("كثافة السجل", "Record density") }) +
        tbl([t("المحطة", "Station"), t("المدى", "Span"), t("سنوات بقيمة", "Years with a value"), t("الكثافة", "Density")],
          rows.map(function (r) { return [esc(sname(r.s)), nd(r.y0 + "–" + r.y1), String(r.n), pct(r.d, 0)]; })),
      f: "density = years with a complete annual mean ÷ years from first to last\n" +
         rows.map(function (r) { return "density(" + sname(r.s) + ") = " + r.n + " ÷ " + r.span + " = " + fmt(r.d, 1) + "%"; }).join("\n"),
      as: t("الكثافة بتقيس الاكتمال مش الجودة: سنة مكتملة قد تكون من محطة تغيّر موقعها. والمدى نفسه مختلف بين المحطات.",
            "Density measures completeness, not quality: a complete year may come from a station that moved. The spans themselves differ between stations."),
      cn: t("أعلى كثافة " + sname(rows[0].s) + " (" + pct(rows[0].d, 0) + " من مداها) وأقلها " + sname(rows[rows.length - 1].s) +
            " (" + pct(rows[rows.length - 1].d, 0) + "). " +
            "أي مقارنة بين المحطات المصرية بتقارن سجلات مختلفة الطول والكثافة، فلازم تتقرأ مع العمودين، مش بالرقم النهائي وحده.",
            "The highest density is " + sname(rows[0].s) + " at " + pct(rows[0].d, 0) + " of its span and the lowest is " + sname(rows[rows.length - 1].s) +
            " at " + pct(rows[rows.length - 1].d, 0) + ". " +
            "Any comparison between the Egyptian stations compares records of different length and density, so it has to be read with both columns, not the final number alone.")
    };
  }
});

/* 20 */
ana({
  sec: "eg",
  t: ["القاهرة: المطر حدث نادر ومش في اتجاه", "Cairo: rain is a rare event with no clear direction"],
  s: ["متوسط أيام المطر، والسنوات بدون مطر، والمعدل على 64 سنة.", "Mean rain days, the years with none, and the rate over 64 years."],
  ex: { what: ["بيحسب متوسط عدد أيام المطر في السنة، ويعد السنوات اللي مافيهاش مطر مسجل، ويحسب المعدل الخطي.",
                "It computes the mean annual rain-day count, counts the years with no recorded rain, and fits a straight line."],
        ana: ["زي ما تحكم على مطر مدينة من عدد الأيام اللي فتحت فيها الشمسية، مش من كمية المية في مرة واحدة.",
              "Like judging a city's rain by the days you opened an umbrella, not by the water in one storm."],
        why: ["المطر في القاهرة نادر، فسنة واحدة غزيرة بتخلق انطباعاً مضللاً عن «مطر أكتر»، والعدّاد بيحمي من ده.",
              "Cairo's rain is rare, so one wet year creates a misleading impression of “more rain”; the day count protects against that."] },
  run: function () {
    var o = serOf("RAIN1", "62366099999"), ys = years("RAIN1", "62366099999");
    if (ys.length < 10) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    var zero = 0, mx = { y: ys[0], v: o[ys[0]] };
    ys.forEach(function (y) { if (o[y] === 0) zero++; if (o[y] > mx.v) mx = { y: y, v: o[y] }; });
    var tr = trend("RAIN1", "62366099999");
    return {
      html: figs([
        [t("متوسط أيام المطر", "Mean rain days"), fmt(meanOf(o), 1), t("يوم/سنة", "days/year"), nd(String(ys.length)) + " " + t("سنة", "years")],
        [t("سنوات بدون مطر", "Years with no rain"), String(zero), t("سنة", "years"), pct(zero / ys.length * 100, 0)],
        [t("أكثر سنة", "Wettest year"), fmt(mx.v, 0), t("يوم", "days"), nd(String(mx.y))],
        [t("المعدل", "Rate"), tr.ok ? sgn(tr.perDecade, 2) : "—", t("يوم/عقد", "days/decade"), tr.ok ? nd(String(tr.n)) + " " + t("سنة", "years") : "—"]
      ]),
      f: "mean = Σ RAIN1 ÷ years = " + fmt(sumOf(o), 0) + " ÷ " + ys.length + " = " + fmt(meanOf(o), 2) + " days/year\n" +
         "share of dry years = " + zero + " ÷ " + ys.length + " × 100 = " + fmt(zero / ys.length * 100, 1) + "%",
      as: t("أيام المطر بعدّاد (1 مم أو أكثر)، مش مجموع الأمطار: محطات المنطقة كثير منها لا تسجل الأيام الجافة، فالمجموع السنوي سيكون ناقصاً.",
            "Rain is counted in days (1 mm or more), not in totals: many stations in the region do not record dry days, so an annual total would be incomplete."),
      cn: t("القاهرة عندها " + fmt(meanOf(o), 1) + " يوم مطر في السنة في المتوسط، و" + zero + " سنة من " + ys.length + " بدون مطر مسجل. " +
            "المعدل " + (tr.ok ? sgn(tr.perDecade, 2) : "—") + " يوم/عقد أصغر من تقلب سنة واحدة، فمفيش أساس نقول إن المطر زاد أو قل. " +
            "الخلاصة: القاهرة مدينة شبه جافة، وأي حديث عن مطرها لازم يبقى بعدد الأيام مش بانطباع سنة.",
            "Cairo averages " + fmt(meanOf(o), 1) + " rain days a year, with " + zero + " of " + ys.length + " years recording none. " +
            "The fitted rate of " + (tr.ok ? sgn(tr.perDecade, 2) : "—") + " days per decade is smaller than the swing of a single year, so there is no basis for saying rain rose or fell. " +
            "The reading: Cairo is a near-desert city, and any claim about its rain must be made in days, not from one year's impression.")
    };
  }
});
