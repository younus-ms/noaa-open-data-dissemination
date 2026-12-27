/* ============================================================================
   الجزء 5أ من 6: التحليلات 1–13 — مصر أولاً
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }
function pv(code, sid) { return nd(code) + " · " + esc(slabel(sid)) + " · " + esc(t("NOAA", "NOAA")); }

/* تحليل تغير بسيط: أول قيمة، آخر قيمة، الفرق، والمعدل لكل عقد */
function anaChange(o) {
  var code = o.code, sid = o.sid;
  return ana({
    sec: o.sec, t: o.t, s: o.s, ex: o.ex,
    run: function () {
      var g = chg(code, sid, o.yMin, o.yMax);
      if (!g.ok) return { html: note(t("لا توجد سنتان مكتملتان لهذا المؤشر.", "Fewer than two complete years for this indicator.")) };
      var tr = trend(code, sid, o.yMin, o.yMax);
      var d = idec(code);
      var h = figs([
        [t("في " + g.y0, "In " + g.y0), fmt(g.a, d), esc(iunit(code)), nd(code) + " · " + g.y0],
        [t("في " + g.y1, "In " + g.y1), fmt(g.b, d), esc(iunit(code)), nd(code) + " · " + g.y1],
        [t("الفرق", "Change"), sgn(g.d, d), esc(iunit(code)), g.y0 + "→" + g.y1],
        [t("لكل عقد", "Per decade"), tr.ok ? sgn(tr.perDecade, 2) : "—", esc(iunit(code)), tr.ok ? nd(String(tr.n)) + " " + t("سنة", "years") : t("أقل من 10 سنوات", "under 10 years")]
      ]);
      return {
        html: h,
        f: "change = " + code + "(" + g.y1 + ") − " + code + "(" + g.y0 + ") = " + fmt(g.b, 2) + " − " + fmt(g.a, 2) + " = " + fmt(g.d, 2) +
           "\nper decade = least-squares slope over " + (tr.ok ? tr.n : 0) + " years (" + g.y0 + "–" + g.y1 + ") × 10 = " + (tr.ok ? fmt(tr.perDecade, 3) : "—"),
        as: t("القيمتان منشورتان من نفس المحطة وبنفس التعريف، ومفيش تعديل عليهما. المعدل خطي على كل السنوات المتاحة، ومش معناه إن التغير كان بنفس السرعة كل سنة.",
              "Both values are from the same station under the same definition, unadjusted. The rate is a straight line over all available years and does not mean the change was even each year."),
        cn: t(o.cn(g, tr), o.cnEn(g, tr))
      };
    }
  });
}

sec("eg", "مصر أولاً", "Egypt first");

/* 1 */
anaChange({
  sec: "eg", code: "TMEAN", sid: "62366099999", yMin: 1940,
  t: ["القاهرة: من أول سنة كاملة إلى آخر سنة", "Cairo: from the first complete year to the last"],
  s: ["أول وآخر متوسط سنوي في سجل مطار القاهرة، والفرق بينهما.", "The first and last annual means in the Cairo airport record, and the difference."],
  ex: { what: ["بيحسب الفرق بين أول متوسط سنوي مكتمل وآخر متوسط في سجل القاهرة، ويقسمه على السنين للوصول لمعدل التغير في العقد.",
                "It takes the first and last complete annual means in the Cairo record and divides the difference by the years to get a per-decade rate."],
        ana: ["زي ما تقارن حرارة غرفة في أول يوم سكنت فيه وآخر يوم: الفرق بيقول هل الغرفة بتسخن، ومش بيقول كل سنة كانت إيه.",
              "Like comparing a room's temperature on the first day you moved in and the last: the difference says whether the room is warming, not what each year did."],
        why: ["القاهرة هي أكبر مدينة في اللقطة وأطول سجل مصري فيها، فالرقم ده هو المرجع اللي باقي المدن المصرية بتتقارن بيه.",
              "Cairo is the largest city in the snapshot and has Egypt's longest record, so this number is the reference the other Egyptian cities are compared against."] },
  cn: function (g) { return "متوسط حرارة القاهرة زاد " + fmt(g.d, 1) + " درجة بين " + g.y0 + " و" + g.y1 + ". ده تغير في متوسط سنة كاملة، ومش معناه إن كل يوم بقى أسخن بنفس المقدار."; },
  cnEn: function (g) { return "Cairo's annual mean rose " + fmt(g.d, 1) + " °C between " + g.y0 + " and " + g.y1 + ". That is a change in a whole-year average, not the same amount added to every day."; }
});

/* 2 */
anaChange({
  sec: "eg", code: "HOT35", sid: "62366099999", yMin: 1940,
  t: ["القاهرة: أيام الحرارة 35 درجة وأكثر", "Cairo: days at 35 °C and above"],
  s: ["أول وآخر عدد سنوي لأيام الحرّ، والمعدل لكل عقد.", "The first and last annual counts of hot days, and the rate per decade."],
  ex: { what: ["بيعد الأيام اللي وصلت فيها أعلى حرارة اليومية إلى 35 درجة أو أكثر، ويقارن أول عدد بآخر عدد.",
                "It counts the days whose daily maximum reached 35 °C or more and compares the first count with the last."],
        ana: ["زي ما تعد كام يوم في السنة احتجت فيه تشغّل المروحة من أول النهار: العدد بيرتفع قبل ما المتوسط السنوي يبان فيه حاجة.",
              "Like counting how many days a year you needed the fan from first thing in the morning: the count rises before the annual average shows anything."],
        why: ["المتوسط بيخفي الأيام اللي بتتعب الناس. أيام الحرّ هي اللي بترفع الوفيات وتضغط على الكهرباء.",
              "An average hides the days that hurt people. Hot days are what raise mortality and strain electricity."] },
  cn: function (g, tr) { return "أيام 35 درجة في القاهرة كانت " + fmt(g.a, 0) + " يوماً في " + g.y0 + " و" + fmt(g.b, 0) + " في " + g.y1 + "، أي " + sgn(g.d, 0) + " يوماً. " + (tr.ok ? "المعدل الخطي " + sgn(tr.perDecade, 1) + " يوم لكل عقد." : ""); },
  cnEn: function (g, tr) { return "Cairo's days at 35 °C or more were " + fmt(g.a, 0) + " in " + g.y0 + " and " + fmt(g.b, 0) + " in " + g.y1 + ", a change of " + sgn(g.d, 0) + " days. " + (tr.ok ? "The fitted rate is " + sgn(tr.perDecade, 1) + " days per decade." : ""); }
});

/* 3 */
anaChange({
  sec: "eg", code: "TROP25", sid: "62366099999", yMin: 1940,
  t: ["القاهرة: الليالي التي لا تقل عن 25 درجة", "Cairo: nights that do not fall below 25 °C"],
  s: ["أول وآخر عدد سنوي للليالي الحارة، والمعدل لكل عقد.", "The first and last annual counts of warm nights, and the rate per decade."],
  ex: { what: ["بيعد الليالي اللي مابقاش فيها أدنى حرارة اليومية أقل من 25 درجة.",
                "It counts the nights whose daily minimum never fell below 25 °C."],
        ana: ["زي الليالي اللي تنام فيها من غير غطا وتصحى والأوضة سخنة: الجسم مايقدرش يرتاح ولا يبرد.",
              "Like nights you sleep without a sheet and wake to a warm room: the body gets no chance to cool."],
        why: ["الليالي الحارة أثقل على القلب وكبار السن من حرارة النهار، وأول ما يزيد في المدن اللي بتسخن.",
              "Warm nights weigh more on the heart and on older people than daytime heat, and they are among the first things to rise in a warming city."] },
  cn: function (g) { return "ليالي 25 درجة في القاهرة كانت " + fmt(g.a, 0) + " ليلة في " + g.y0 + " و" + fmt(g.b, 0) + " في " + g.y1 + ". الفرق " + sgn(g.d, 0) + " ليلة، وهو تغير في الراحة الليلية مش في حرارة النهار."; },
  cnEn: function (g) { return "Cairo's nights at 25 °C or above were " + fmt(g.a, 0) + " in " + g.y0 + " and " + fmt(g.b, 0) + " in " + g.y1 + ", a change of " + sgn(g.d, 0) + " nights. That is a change in night-time relief, not in daytime heat."; }
});

/* 4 */
anaChange({
  sec: "eg", code: "DTR", sid: "62366099999", yMin: 1940,
  t: ["القاهرة: المدى بين النهار والليل", "Cairo: the gap between day and night"],
  s: ["الفرق بين متوسط أعلى حرارة ومتوسط أدنى حرارة، وأين ذهب.", "The gap between the mean daily maximum and minimum, and where it went."],
  ex: { what: ["بيحسب الفرق بين متوسط أعلى حرارة ومتوسط أدنى حرارة في السنة نفسها، ويقارن أول سنة بآخر سنة.",
                "It computes the gap between the annual mean maximum and minimum in the same year and compares the first year with the last."],
        ana: ["زي الفرق بين لبسك الضهر ولبسك بالليل: لو الفرق ضاق، يعني الجو بقى أقل تبايناً، وغالباً أكثر رطوبة أو أكثر بناءً.",
              "Like the difference between what you wear at noon and at night: a narrower gap means less contrast, often more humidity or more built-up ground."],
        why: ["ضياع المدى معناه إن الليل مابقاش بيبرد زي الأول، وده اللي بيمنع المدينة من التخلص من حرارة النهار.",
              "A shrinking range means nights no longer cool as they did, which stops the city shedding the day's heat."] },
  cn: function (g) { return "المدى اليومي في القاهرة تغير من " + fmt(g.a, 1) + " درجة في " + g.y0 + " إلى " + fmt(g.b, 1) + " في " + g.y1 + "، أي " + sgn(g.d, 1) + " درجة. المدى بيضيق أساساً من ناحية الليل، مش النهار."; },
  cnEn: function (g) { return "Cairo's diurnal range moved from " + fmt(g.a, 1) + " °C in " + g.y0 + " to " + fmt(g.b, 1) + " °C in " + g.y1 + ", a change of " + sgn(g.d, 1) + " °C. The narrowing comes mainly from the night side, not the day."; }
});

/* 5 */
ana({
  sec: "eg",
  t: ["القاهرة: أعلى وأدنى حرارة سُجلت", "Cairo: the highest and lowest readings on record"],
  s: ["الرقم القياسي اليومي وتاريخه، وأبرد قراءة وتاريخها.", "The daily record high and its date, and the coldest reading and its date."],
  ex: { what: ["بيدور في كل القيم اليومية على أعلى حرارة وأدنى حرارة، ويطلع تاريخ كل واحدة.",
                "It scans every daily value for the highest maximum and the lowest minimum and returns the date of each."],
        ana: ["زي الرقم القياسي في مسابقة: مش المتوسط، لكن أقصى ما وصل له أحد في يوم واحد.",
              "Like a competition record: not the average, but the furthest anyone reached on a single day."],
        why: ["التصميم بيتعمل على الأرقام القياسية مش على المتوسط: الشبكة والمباني لازم تستحمل أقصى ما ممكن يحصل.",
              "Design follows records, not averages: grids and buildings must survive the worst that can happen."] },
  run: function () {
    var s = ST["62366099999"];
    if (!s.hi || !s.lo) return { html: note(t("لا توجد قيم يومية.", "No daily values.")) };
    var hi = s.hi, lo = s.lo;
    return {
      html: figs([
        [t("أعلى حرارة يومية", "Highest daily maximum"), fmt(hi[0], 1), "°م", nd(hi[1] + "-" + ("0" + hi[2]).slice(-2) + "-" + ("0" + hi[3]).slice(-2))],
        [t("أبرد حرارة يومية", "Lowest daily minimum"), fmt(lo[0], 1), "°م", nd(lo[1] + "-" + ("0" + lo[2]).slice(-2) + "-" + ("0" + lo[3]).slice(-2))],
        [t("الفرق بينهما", "Gap between them"), fmt(hi[0] - lo[0], 1), "°م", "—"]
      ]),
      f: "record high = max(TMAX) over all days\nrecord low = min(TMIN) over all days\nrange = " + fmt(hi[0], 2) + " − (" + fmt(lo[0], 2) + ") = " + fmt(hi[0] - lo[0], 2),
      as: t("القيم اليومية كما هي في ملف المحطة، بلا تعديل. الرقم القياسي بيخص مكان المحطة نفسه، ومش بالضرورة المدينة كلها.",
            "Daily values as stored in the station file, unadjusted. The record belongs to the station's own site, not necessarily the whole city."),
      cn: t("أعلى حرارة سُجلت في محطة مطار القاهرة " + fmt(hi[0], 1) + "° في " + hi[1] + "، وأبرد حرارة " + fmt(lo[0], 1) + "° في " + lo[1] + "، بفارق " + fmt(hi[0] - lo[0], 1) + " درجة. ده مدى ما شافته المحطة، ومش تنبؤ بأقصى ما ممكن يحصل.",
            "The highest reading at Cairo airport station was " + fmt(hi[0], 1) + " °C in " + hi[1] + " and the lowest " + fmt(lo[0], 1) + " °C in " + lo[1] + ", a gap of " + fmt(hi[0] - lo[0], 1) + " °C. That is what the station has seen, not a bound on what can happen.")
    };
  }
});

/* 6 */
ana({
  sec: "eg",
  t: ["القاهرة: الصيف بيسخن أسرع من الشتاء؟", "Cairo: is summer warming faster than winter?"],
  s: ["معدل تغير متوسط الصيف مقابل متوسط الشتاء، من نفس السجل.", "The rate of change of the summer mean against the winter mean, from the same record."],
  ex: { what: ["بيحسب معدل التغير الخطي لمتوسط يونيو–أغسطس، ومعدل التغير لمتوسط ديسمبر–فبراير، ويقارن الرقمين.",
                "It fits a straight-line rate to the June–August mean and another to the December–February mean, then compares them."],
        ana: ["زي ما تلاحظ إن الحرّ بقى يبدأ بدري وبيقف متأخر: الصيف بيطول من الطرفين، والشتاء بيقصر.",
              "Like noticing that heat starts earlier and ends later: summer stretches at both ends and winter shrinks."],
        why: ["لو الصيف بيسخن أسرع، الحمل على الكهرباء والمياه بيكبر أسرع من أي حساب مبني على المتوسط السنوي.",
              "If summer warms faster, the load on electricity and water grows faster than any estimate based on the annual mean."] },
  run: function () {
    var a = trend("TSUM", "62366099999"), b = trend("TWIN", "62366099999");
    if (!a.ok || !b.ok) return { html: note(t("لا توجد سنوات كافية للمقارنة.", "Not enough years to compare.")) };
    return {
      html: figs([
        [t("معدل الصيف", "Summer rate"), sgn(a.perDecade, 2), t("°م/عقد", "°C/decade"), nd(String(a.n)) + " " + t("سنة", "years")],
        [t("معدل الشتاء", "Winter rate"), sgn(b.perDecade, 2), t("°م/عقد", "°C/decade"), nd(String(b.n)) + " " + t("سنة", "years")],
        [t("الفرق بينهما", "Difference"), sgn(a.perDecade - b.perDecade, 2), t("°م/عقد", "°C/decade"), "—"]
      ]),
      f: "summer = slope of TSUM over " + a.y0 + "–" + a.y1 + " = " + fmt(a.perDecade, 3) + " °C/decade\nwinter = slope of TWIN over " + b.y0 + "–" + b.y1 + " = " + fmt(b.perDecade, 3) + " °C/decade",
      as: t("الصيف ثلاث شهور كاملة والشتاء ثلاث شهور كاملة، وأي سنة ناقصة شهراً لا تدخل الحساب. المعدلان محسوبان على نفس المحطة لكن على مجموعتين مختلفتين من السنوات.",
            "Summer requires all three months and winter all three, and any year missing a month is excluded. Both rates come from the same station but from two different sets of years."),
      cn: t("متوسط الصيف في القاهرة بيتغير بمعدل " + sgn(a.perDecade, 2) + "°م لكل عقد، والشتاء بمعدل " + sgn(b.perDecade, 2) + "°م لكل عقد. " +
            (a.perDecade > b.perDecade ? "الصيف أسرع، يعني الحمل الصيفي بيكبر أسرع من أي حساب على المتوسط السنوي." : "الشتاء أسرع، يعني البرودة القصوى بتقل بسرعة أكبر من حرارة الصيف."),
            "Cairo's summer mean changes at " + sgn(a.perDecade, 2) + " °C per decade and its winter mean at " + sgn(b.perDecade, 2) + " °C per decade. " +
            (a.perDecade > b.perDecade ? "Summer is faster, so the summer load grows faster than any estimate from the annual mean." : "Winter is faster, so the cold extreme is easing faster than summer heat."))
    };
  }
});

/* 7 */
anaChange({
  sec: "eg", code: "TMEAN", sid: "EG000062414", yMin: 1950,
  t: ["أسوان: اتجاه الحرارة في الجنوب", "Aswan: the temperature trend in the south"],
  s: ["أول وآخر متوسط سنوي في أسوان، والمعدل لكل عقد.", "Aswan's first and last annual means, and the rate per decade."],
  ex: { what: ["نفس حساب القاهرة، لكن على محطة أسوان، وهي أحر محطة في اللقطة.",
                "The same calculation as Cairo, applied to Aswan, the hottest station in the snapshot."],
        ana: ["زي ما تقيس حرارة أحر أوضة في البيت: لو هي كمان بتزيد، المشكلة مش في الأوضة اللي إنت فيها.",
              "Like measuring the hottest room in the house: if it is also heating up, the problem is not just the room you are in."],
        why: ["لو الجنوب بيسخن بنفس سرعة الشمال، يبقى التغير إقليمي مش محلي؛ ولو أسرع، يبقى الحمل الأكبر هناك.",
              "If the south warms at the same rate as the north the change is regional rather than local; if faster, the heavier load is there."] },
  cn: function (g) { return "متوسط أسوان تغير " + sgn(g.d, 1) + " درجة بين " + g.y0 + " و" + g.y1 + ". في مدينة حرارتها أصلاً قريبة من الحد الأعلى، أي زيادة صغيرة بترفع أيام الحرّ بشكل أكبر."; },
  cnEn: function (g) { return "Aswan's annual mean moved " + sgn(g.d, 1) + " °C between " + g.y0 + " and " + g.y1 + ". In a city already near the upper limit, a small rise pushes hot days up disproportionately."; }
});

/* 8 */
anaChange({
  sec: "eg", code: "TMEAN", sid: "EGM00062387", yMin: 1950,
  t: ["المنيا: محطة في منتصف المسافة", "Minya: a station halfway between"],
  s: ["أول وآخر متوسط سنوي في المنيا، والمعدل لكل عقد.", "Minya's first and last annual means, and the rate per decade."],
  ex: { what: ["حساب التغير لمحطة داخلية في وسط الصعيد، بعيدة عن الساحل وعن العاصمة.",
                "The change calculation for an inland station in middle Egypt, away from both the coast and the capital."],
        ana: ["زي نقطة في نص الطريق بين مدينتين: بتوريك إذا كان التغير متدرج ولا بيقفز من مكان لمكان.",
              "Like a point halfway along the road between two cities: it shows whether the change is gradual or jumps between places."],
        why: ["بدون محطة في النص، أي فرق بين القاهرة وأسوان ممكن يكون فرقاً في المدينة نفسها مش في المكان.",
              "Without a station in between, any difference between Cairo and Aswan could be about the city itself rather than the place."] },
  cn: function (g) { return "متوسط المنيا تغير " + sgn(g.d, 1) + " درجة بين " + g.y0 + " و" + g.y1 + "، وهو أقرب لمعدل القاهرة من معدل أسوان، فالدفء في مصر مش جاي من الجنوب بس."; },
  cnEn: function (g) { return "Minya's annual mean moved " + sgn(g.d, 1) + " °C between " + g.y0 + " and " + g.y1 + ", closer to Cairo's rate than to Aswan's, so Egypt's warming is not only a southern effect."; }
});

/* 9 */
ana({
  sec: "eg",
  t: ["الإسكندرية: سجل طويل بأعوام قليلة", "Alexandria: a long record with few usable years"],
  s: ["المحطة عندها بيانات من 1957 لـ 2023، لكن سنوات المتوسط السنوي المكتملة 11 فقط.", "The station has data from 1957 to 2023 but only 11 complete annual means."],
  ex: { what: ["بيعد السنوات اللي فيها متوسط سنوي مكتمل، ويقارنها بمدى السجل الكامل، ويحسب المعدل من السنوات المتاحة فقط.",
                "It counts the years that hold a complete annual mean, compares that with the full span of the record, and fits a rate on the available years only."],
        ana: ["زي دفتر مذكرات فيه صفحات كتير ناقصة: اللي مكتوب صحيح، لكن مش كل يوم، فمش تقدر تحكم على السنة من صفحة واحدة.",
              "Like a diary with many missing pages: what is written is correct, but not every day, so you cannot judge a year from one page."],
        why: ["الفرق بين «السجل طويل» و«البيانات كاملة» فرق كبير. أي اتجاه من 11 سنة غير متتالية لازم يتقرأ بحذر.",
              "A long record and complete data are two different things. A trend from 11 scattered years must be read with care."] },
  run: function () {
    var cv = coverage("TMEAN", "EGM00062318"), tr = trend("TMEAN", "EGM00062318");
    var full = 2023 - 1957 + 1;
    return {
      html: figs([
        [t("سنوات بقيمة", "Years with a value"), String(cv.n), t("سنة", "years"), nd("TMEAN")],
        [t("مدى السجل", "Record span"), String(full), t("سنة", "years"), nd("1957–2023")],
        [t("نسبة الاكتمال", "Completeness"), pct(cv.n / full * 100, 0), "", "—"],
        [t("المعدل من المتاح", "Rate from what exists"), tr.ok ? sgn(tr.perDecade, 2) : "—", t("°م/عقد", "°C/decade"), tr.ok ? nd(String(tr.n)) + " " + t("سنة", "years") : "—"]
      ]),
      f: "completeness = years with a complete annual mean ÷ years in the record\n             = " + cv.n + " ÷ " + full + " = " + fmt(cv.n / full * 100, 1) + "%",
      as: t("المعدل محسوب على 11 سنة متفرقة، وده أقل من الحد اللي يسمح بثقة عالية. الرقم معروض لأنه موجود، ومش لأننا بنوصي بالبناء عليه.",
            "The rate rests on 11 scattered years, below what supports high confidence. The number is shown because it exists, not because we recommend building on it."),
      cn: t("الإسكندرية عندها 11 سنة متوسطة مكتملة من 67 سنة في السجل، أي " + pct(cv.n / full * 100, 0) + ". " +
            (tr.ok ? "المعدل المحسوب منها " + sgn(tr.perDecade, 2) + "°م/عقد، لكن ثقته منخفضة لأن السنوات قليلة ومتفرقة." : "ولا يكفي عددها لحساب معدل.") +
            " الحكم على ساحل مصر يحتاج محطة أكمل أو دمج أكثر من محطة.",
            "Alexandria has 11 complete annual means across a 67-year record, " + pct(cv.n / full * 100, 0) + ". " +
            (tr.ok ? "The rate from them is " + sgn(tr.perDecade, 2) + " °C/decade, with low confidence because the years are few and scattered." : "There are too few to fit a rate.") +
            " A judgement about Egypt's coast needs a more complete station or several stations combined.")
    };
  }
});

/* 10 */
ana({
  sec: "eg",
  t: ["مين أسرع دفء بين المدن المصرية؟", "Which Egyptian city is warming fastest?"],
  s: ["معدل التغير لكل مدينة مصرية في اللقطة، مع عدد السنوات التي بُني عليها.", "The rate for each Egyptian city, with the number of years behind it."],
  ex: { what: ["بيحسب لكل محطة مصرية معدل التغير الخطي لمتوسط الحرارة السنوي، ويرتبهم من الأسرع للأبطأ.",
                "For each Egyptian station it fits a straight line to the annual mean and ranks them fastest to slowest."],
        ana: ["زي ما تقارن كام كيلو زاد وزن كل واحد في العيلة في سنة: الزيادة مش هي الوزن نفسه.",
              "Like comparing how many kilos each family member gained in a year: the gain is not the weight."],
        why: ["المدينة الأسرع دفئاً هي اللي هتحتاج أول استثمار في التبريد والشبكات، وده مختلف عن اللي هي أصلاً أسخن.",
              "The fastest-warming city is where cooling and grid investment is needed first, which is not the same as the hottest city."] },
  run: function () {
    var rows = ["62366099999", "EG000062414", "EGM00062387", "EGM00062318"].map(function (s) {
      var tr = trend("TMEAN", s);
      return { s: s, tr: tr };
    }).filter(function (r) { return r.tr.ok; }).sort(function (a, b) { return b.tr.perDecade - a.tr.perDecade; });
    if (rows.length < 2) return { html: note(t("لا توجد محطات كافية.", "Not enough stations.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.s), v: r.tr.perDecade, year: r.tr.n + " " + t("سنة", "yrs"), color: scolor(r.s) }; }),
        { dec: 2, ml: 150, aria: t("معدل الدفء", "Warming rate") }) +
        tbl([t("المحطة", "Station"), t("المعدل (°م/عقد)", "Rate (°C/decade)"), t("السنوات", "Years"), t("المدى", "Span"), t("R²", "R²")],
          rows.map(function (r) { return [esc(sname(r.s)), sgn(r.tr.perDecade, 2), String(r.tr.n), r.tr.y0 + "–" + r.tr.y1, fmt(r.tr.r2, 2)]; })),
      f: "rate(s) = slope of TMEAN(s) over its complete years × 10\nrank = sort descending by rate",
      as: t("المعدلات محسوبة على فترات مختلفة لكل محطة، ومقارنة المعدلات من فترات مختلفة فيها عدم يقين. عدد السنوات مذكور جنب كل معدل.",
            "The rates cover different periods at each station, and comparing rates from different periods carries uncertainty. Each rate is shown with its year count."),
      cn: t("أسرع معدل في اللقطة المصرية عند " + sname(rows[0].s) + " (" + sgn(rows[0].tr.perDecade, 2) + "°م/عقد على " + rows[0].tr.n + " سنة)، وأبطأه عند " +
            sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].tr.perDecade, 2) + "°م/عقد على " + rows[rows.length - 1].tr.n + " سنة). " +
            "الفرق بينهم ممكن يكون فرقاً حقيقياً في المكان، وممكن يكون أثراً لطول السجل واكتماله.",
            "The fastest rate in the Egyptian snapshot is " + sname(rows[0].s) + " (" + sgn(rows[0].tr.perDecade, 2) + " °C/decade over " + rows[0].tr.n + " years) and the slowest " +
            sname(rows[rows.length - 1].s) + " (" + sgn(rows[rows.length - 1].tr.perDecade, 2) + " °C/decade over " + rows[rows.length - 1].tr.n + " years). " +
            "The gap may be a real difference in place, or an effect of record length and completeness.")
    };
  }
});

/* 11 */
ana({
  sec: "eg",
  t: ["أيام 35 درجة في آخر سنة لكل مدينة مصرية", "Days at 35 °C in each Egyptian city's latest year"],
  s: ["مقارنة عدد أيام الحرّ في نفس المؤشر، كل مدينة بآخر سنة عندها.", "Hot-day counts on the same indicator, each city at its own latest year."],
  ex: { what: ["بياخد آخر عدد سنوي لأيام 35 درجة لكل محطة مصرية ويعرضهم جانب بعض مع سنة كل واحد.",
                "It takes each Egyptian station's latest annual count of days at 35 °C or more and shows them side by side with their years."],
        ana: ["زي ما تقارن كام يوم حرّ في كل مدينة الصيف اللي فات، مع إن الصيف مش واحد في كل مكان.",
              "Like comparing how many hot days each city had last summer, knowing the summer is not the same everywhere."],
        why: ["العدد بيوصف حجم التعب الفعلي في كل مدينة، وهو اللي بيحدد احتياج المستشفيات والكهرباء.",
              "The count describes the actual burden in each city, and that is what sets hospital and electricity needs."] },
  run: function () {
    var rows = rankAt("HOT35", 9999).filter(function (r) { return ST[r.sid].cc === "EG"; });
    if (!rows.length) return { html: note(t("لا توجد بيانات.", "No data.")) };
    return {
      html: svgBars(rows.map(function (r) { return { label: sname(r.sid), v: r.v, year: r.y, color: scolor(r.sid) }; }), { dec: 0, ml: 150, aria: t("أيام 35", "Days at 35") }) +
        tbl([t("المدينة", "City"), t("أيام 35°", "Days ≥35 °C"), t("السنة", "Year"), t("سنوات بقيمة", "Years with a value")],
          rows.map(function (r) { return [esc(sname(r.sid)), fmt(r.v, 0), nd(String(r.y)), String(coverage("HOT35", r.sid).n)]; })),
      f: "count(y) = number of days in year y with TMAX ≥ 35.0 °C, published only when the year has ≥300 valid TMAX days",
      as: t("السنوات مختلفة بين المدن (مذكورة في الجدول)، ومقارنة عدد في سنة 2019 بعدد في سنة 2024 تقريب مش مطابقة.",
            "The years differ between cities (shown in the table), so comparing a 2019 count with a 2024 count is an approximation."),
      cn: t("في آخر سنة متاحة لكل مدينة، أعلى عدد أيام 35 درجة عند " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 0) + " يوماً في " + rows[0].y + ") وأقلها عند " +
            sname(rows[rows.length - 1].sid) + " (" + fmt(rows[rows.length - 1].v, 0) + " يوماً في " + rows[rows.length - 1].y + "). العدد بيعكس حرارة المكان نفسه، مش حجم المدينة.",
            "In each city's latest available year, the most days at 35 °C is " + sname(rows[0].sid) + " (" + fmt(rows[0].v, 0) + " days in " + rows[0].y + ") and the fewest is " +
            sname(rows[rows.length - 1].sid) + " (" + fmt(rows[rows.length - 1].v, 0) + " days in " + rows[rows.length - 1].y + "). The count reflects the place's heat, not the city's size.")
    };
  }
});

/* 12 */
anaChange({
  sec: "eg", code: "TMAXM", sid: "62366099999", yMin: 1940,
  t: ["القاهرة: النهار نفسه سخن أكتر ولا الليل؟", "Cairo: did the days heat up, or the nights?"],
  s: ["تغير متوسط أعلى حرارة يومية مقابل تغير متوسط أدنى حرارة.", "The change in the mean daily maximum against the mean daily minimum."],
  ex: { what: ["بيحسب الفرق بين أول وآخر قيمة لمتوسط أعلى حرارة، ونفس الشيء لأدنى حرارة، ويقارن الحجمين.",
                "It computes the change in the mean daily maximum and the change in the mean daily minimum and compares the two sizes."],
        ana: ["زي ما تسأل: الحرّ زاد في الضهر ولا الأوضة مابقتش بتبرد بالليل؟ الإجابة بتحدد نوع المشكلة.",
              "Like asking whether the heat rose at noon or the room stopped cooling at night. The answer decides which problem you have."],
        why: ["لو الليل هو اللي اتغير أكتر، فالمشكلة في التبريد والرطوبة والبناء، مش في الشمس بس.",
              "If the night changed more, the problem is cooling, humidity and buildings, not only sunshine."] },
  cn: function (g) { return "متوسط أعلى حرارة في القاهرة تغير " + sgn(g.d, 1) + " درجة بين " + g.y0 + " و" + g.y1 + ". قارنه بالتحليل 4 (المدى اليومي) لتعرف نص التغير اللي جاي من الليل."; },
  cnEn: function (g) { return "Cairo's mean daily maximum changed " + sgn(g.d, 1) + " °C between " + g.y0 + " and " + g.y1 + ". Compare it with analysis 4 (diurnal range) to see how much of the change comes from the night."; }
});

/* 13 */
ana({
  sec: "eg",
  t: ["القاهرة وأسوان: نفس الاتجاه بسرعات مختلفة", "Cairo and Aswan: the same direction at different speeds"],
  s: ["مقارنة معدل التغير بين العاصمة وأحر مدينة، مع مدى كل سجل.", "The rate in the capital against the hottest city, with each record's span."],
  ex: { what: ["بيحسب معدل التغير في القاهرة وأسوان ويعرض الفرق بين المعدلين مع عدد السنوات وراء كل واحد.",
                "It fits the rate in Cairo and in Aswan and shows the difference, with the year count behind each."],
        ana: ["زي ما تقارن سرعة عربيتين على طريقين مختلفين: الاتجاه واحد، لكن الطريقين مش نفس الطول.",
              "Like comparing two cars' speeds on two different roads: the same direction, but the roads are not the same length."],
        why: ["الفارق بين معدل الشمال ومعدل الجنوب بيحدد فين تبدأ خطط التكيّف.",
              "The gap between the northern and southern rates decides where adaptation planning starts."] },
  run: function () {
    var a = trend("TMEAN", "62366099999"), b = trend("TMEAN", "EG000062414");
    if (!a.ok || !b.ok) return { html: note(t("لا توجد سنوات كافية.", "Not enough years.")) };
    return {
      html: figs([
        [t("القاهرة", "Cairo"), sgn(a.perDecade, 2), t("°م/عقد", "°C/decade"), nd(String(a.n)) + " " + t("سنة", "years")],
        [t("أسوان", "Aswan"), sgn(b.perDecade, 2), t("°م/عقد", "°C/decade"), nd(String(b.n)) + " " + t("سنة", "years")],
        [t("الفرق", "Difference"), sgn(a.perDecade - b.perDecade, 2), t("°م/عقد", "°C/decade"), "—"]
      ]),
      f: "cairo = slope(TMEAN, Cairo) × 10 = " + fmt(a.perDecade, 3) + "\naswan = slope(TMEAN, Aswan) × 10 = " + fmt(b.perDecade, 3),
      as: t("السجلان مختلفان في الطول والتغطية (القاهرة 65 سنة، أسوان 33)، والفرق بين المعدلين مش اختبار دلالة إحصائية.",
            "The two records differ in length and coverage (Cairo 65 years, Aswan 33), and the difference between the rates is not a significance test."),
      cn: t("معدل القاهرة " + sgn(a.perDecade, 2) + "°م/عقد وأسوان " + sgn(b.perDecade, 2) + "°م/عقد. " +
            (Math.abs(a.perDecade - b.perDecade) < 0.1 ? "الفرق صغير، يعني الاتجاه إقليمي مش محلي." : "الفرق ملحوظ، ويستحق سؤالاً عن موقع المحطة وتغير البيئة حولها."),
            "Cairo's rate is " + sgn(a.perDecade, 2) + " °C/decade and Aswan's " + sgn(b.perDecade, 2) + ". " +
            (Math.abs(a.perDecade - b.perDecade) < 0.1 ? "The gap is small, so the trend is regional rather than local." : "The gap is noticeable and deserves a question about station siting and the changing surroundings."))
    };
  }
});

/*__A_END__*/
