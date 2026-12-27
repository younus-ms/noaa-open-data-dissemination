/* ============================================================================
   الجزء 5هـ من 6: التحليلات 49–56 — الكتالوج نفسه
   ========================================================================== */
sec("catalog", "الكتالوج نفسه", "The catalogue itself");

/* 49 */
ana({
  sec: "catalog",
  t: ["كم مجموعة بيانات في الكتالوج؟", "How many datasets are in the catalogue?"],
  s: ["إجمالي الصفوف وتوزيعها على الجهات المنتجة.", "Total rows and their distribution across line offices."],
  ex: { what: ["بيعد صفوف الكتالوج كلها، ويقسمها على الأقسام الستة حسب الجهة المنتجة.",
                "It counts all catalogue rows and splits them across the six sections by producing line office."],
        ana: ["زي ما تعد كتب مكتبة بالرف: الرقم الكلي مش مفيد لوحده، لكنه مع توزيعه بيقول المكتبة قوية في إيه.",
              "Like counting a library's books by shelf: the total alone is not useful, but with its distribution it says what the library is strong in."],
        why: ["العدد بيحدد حجم الاختيار المتاح، والتوزيع بيقول أي نوع بيانات هو الأكثر توفراً.",
              "The total sets the size of the choice, and the distribution says which kind of data is most available."] },
  run: function () {
    var cat = META.catalog;
    return {
      html: figs([
        [t("إجمالي الصفوف", "Total rows"), String(cat.total), t("صفاً", "rows"), nd(META.retrieved_utc.slice(0, 10))],
        [t("الأقسام", "Sections"), String(cat.sections.length), "", t("حسب الجهة المنتجة", "by line office")],
        [t("أكبر قسم", "Largest section"), String(cat.sections[0].n), t("صفاً", "rows"), nd(cat.sections[0].id)],
        [t("صفوف بسحابة معروفة", "Rows with a named cloud"), String(cat.rows.filter(function (r) { return r.prov.length; }).length), t("صفاً", "rows"),
          t("الباقي بدون سحابة", "the rest name none")]
      ]) +
        tbl([t("القسم", "Section"), t("الصفوف", "Rows"), t("النسبة", "Share")],
          cat.sections.map(function (s) { return [nd(s.id), String(s.n), pct(s.n / cat.total * 100, 1)]; })),
      f: "total = Σ rows = " + cat.total + "\nshare(section) = rows ÷ total",
      as: t("العدّ على الصفوف كما ظهرت في الصفحة، والصف قد يمثل مجموعة رئيسية أو منتجاً فرعياً تحتها. الرقم مش عدد ملفات البيانات. الصفوف اللي بدون سحابة معروفة بتتحسب صفوفاً، والعدّ على الصفوف اللي بسحابة هو الرقم الرابع فوق.",
            "The count is of rows as they appear on the page, and a row may be a main collection or a sub-product beneath it. It is not a count of data files. Rows naming no recognised cloud still count as rows; the count of rows with a named cloud is the fourth figure above."),
      cn: t("الكتالوج فيه " + cat.total + " صفاً في " + cat.sections.length + " أقسام، أكبرها " + cat.sections[0].id + " بـ" + cat.sections[0].n +
            " صفاً (" + pct(cat.sections[0].n / cat.total * 100, 0) + " من الإجمالي).",
            "The catalogue holds " + cat.total + " rows across " + cat.sections.length + " sections, the largest being " + cat.sections[0].id + " with " + cat.sections[0].n +
            " rows (" + pct(cat.sections[0].n / cat.total * 100, 0) + " of the total).")
    };
  }
});

/* 50 */
ana({
  sec: "catalog",
  t: ["أي جهة تملك أكبر جزء من الكتالوج؟", "Which line office holds the largest share?"],
  s: ["تركيز الكتالوج في جهة واحدة، وأثره على الاختيار.", "How concentrated the catalogue is, and what that means for choice."],
  ex: { what: ["بيحسب حصة أكبر قسم من إجمالي الصفوف، ويقارنها بمتوسط الحصص لو كانت متساوية.",
                "It computes the largest section's share of all rows and compares it with the share if all were equal."],
        ana: ["زي ما تلاقي معظم أقسام مستشفى تحت إدارة واحدة: الاختيار موجود، لكن مصدره واحد.",
              "Like finding most departments of a hospital under one administration: the choice exists, but it has one source."],
        why: ["لو جهة واحدة بتنتج أغلب البيانات، فجودة الكتالوج وحوافزه بتعتمد على أولوياتها هي.",
              "If one office produces most of the data, the catalogue's quality and priorities depend on that office's."] },
  run: function () {
    var cat = META.catalog, top = cat.sections[0], even = 100 / cat.sections.length;
    return {
      html: figs([
        [t("أكبر قسم", "Largest section"), nd(top.id), "", String(top.n) + " " + t("صفاً", "rows")],
        [t("حصته", "Its share"), pct(top.n / cat.total * 100, 1), "", t("من الإجمالي", "of the total")],
        [t("لو كانت متساوية", "If all were equal"), pct(even, 1), "", t("لكل قسم", "per section")],
        [t("الفرق عن التساوي", "Above equal"), fmt(top.n / cat.total * 100 - even, 1) + " " + t("نقطة", "points"), "", "—"]
      ]),
      f: "share = " + top.n + " ÷ " + cat.total + " = " + fmt(top.n / cat.total * 100, 1) + "%\nequal share = 100 ÷ " + cat.sections.length + " = " + fmt(even, 1) + "%",
      as: t("الحصة محسوبة على صفوف الصفحة، ومش على حجم البيانات بالبايت أو عدد الملفات.",
            "The share is of page rows, not of data volume in bytes or file counts."),
      cn: t(top.id + " بتملك " + pct(top.n / cat.total * 100, 0) + " من صفوف الكتالوج، أي " + fmt(top.n / cat.total * 100 - even, 0) +
            " نقطة فوق التوزيع المتساوي. الاختيار في الكتالوج واسع لكنه غير متوازن بين الجهات.",
            top.id + " holds " + pct(top.n / cat.total * 100, 0) + " of catalogue rows, " + fmt(top.n / cat.total * 100 - even, 0) +
            " points above an even split. The catalogue's choice is wide but unevenly spread across offices.")
    };
  }
});

/* 51 */
ana({
  sec: "catalog",
  t: ["أي سحابة تُذكر أكثر؟", "Which cloud is named most?"],
  s: ["عدد الصفوف لكل سحابة، وحصة الأولى.", "Rows per cloud, and the leader's share."],
  ex: { what: ["بيعد الصفوف اللي بتذكر كل سحابة عامة، ويرتبها، ويحسب حصة الأولى من الإجمالي.",
                "It counts the rows naming each public cloud, ranks them and computes the leader's share of the total."],
        ana: ["زي ما تعد كام محل بيبيع ماركة معينة: الرقم بيقول الماركة منتشرة فين.",
              "Like counting how many shops carry a brand: the number says where the brand is available."],
        why: ["لو حسابك على سحابة واحدة، الكتالوج المتاح لك فعلياً أصغر من الرقم الكلي.",
              "If your account sits on one cloud, the catalogue actually available to you is smaller than the total."] },
  run: function () {
    var cat = META.catalog, top = cat.providers[0];
    return {
      html: svgBars(cat.providers.map(function (p) { return { label: p.p, v: p.n, year: pct(p.n / cat.total * 100, 0), color: COLORS[1] }; }), { dec: 0, ml: 130, aria: t("الصفوف حسب السحابة", "Rows by cloud") }) +
        figs([
          [t("الأكثر ذكراً", "Most named"), top.p, "", String(top.n) + " " + t("صفاً", "rows")],
          [t("حصتها", "Its share"), pct(top.n / cat.total * 100, 1), "", t("من كل الصفوف", "of all rows")]
        ]),
      f: "count(cloud) = rows naming that cloud\nshare = " + top.n + " ÷ " + cat.total + " = " + fmt(top.n / cat.total * 100, 1) + "%",
      as: t("الصف اللي بيذكر أكثر من سحابة بيتحسب في كل واحدة، فمجموع الحصص ممكن يزيد على 100%. التصنيف من رابط السحابة نفسه.",
            "A row naming several clouds is counted under each, so shares can exceed 100%. Classification uses the cloud's own link."),
      cn: t(top.p + " هي الأكثر ذكراً بـ" + top.n + " صفاً (" + pct(top.n / cat.total * 100, 0) + " من كل الصفوف). " +
            "معناها إن مستخدم سحابة تانية بيشوف جزءاً أصغر من الكتالوج، وده فرق عملي مش تفصيلة.",
            top.p + " is named most with " + top.n + " rows (" + pct(top.n / cat.total * 100, 0) + " of all rows). " +
            "A user on another cloud therefore sees a smaller part of the catalogue, which is a practical difference, not a detail.")
    };
  }
});

/* 52 */
ana({
  sec: "catalog",
  t: ["كم صفاً متاح على أكثر من سحابة؟", "How many rows are on more than one cloud?"],
  s: ["الصفوف التي تذكر سحابتين أو أكثر، ونسبتها.", "Rows naming two or more clouds, and their share."],
  ex: { what: ["بيعد الصفوف اللي فيها سحابتان أو أكثر، ويحسب نسبتها من الإجمالي.",
                "It counts rows listing two or more clouds and computes their share of the total."],
        ana: ["زي منتج مكتوب عليه «متوفر في فرعين»: لو فرع قفل، لسه تقدر تلاقيه.",
              "Like a product marked “available in two branches”: if one closes, you can still find it."],
        why: ["الصفوف المتعددة هي اللي بتديك بديلاً لو سحابة وقعت أو غيّرت شروطها.",
              "Multi-cloud rows are what give you an alternative if a cloud fails or changes its terms."] },
  run: function () {
    var cat = META.catalog, multi = cat.rows.filter(function (r) { return r.prov.length >= 2; });
    var none = cat.rows.filter(function (r) { return r.prov.length === 0; });
    return {
      html: figs([
        [t("صفوف على سحابتين أو أكثر", "Rows on two or more clouds"), String(multi.length), t("صفاً", "rows"), pct(multi.length / cat.total * 100, 1)],
        [t("صفوف على سحابة واحدة", "Rows on one cloud"), String(cat.total - multi.length - none.length), t("صفاً", "rows"), pct((cat.total - multi.length - none.length) / cat.total * 100, 1)],
        [t("صفوف بدون سحابة معروفة", "Rows with no recognised cloud"), String(none.length), t("صفاً", "rows"), pct(none.length / cat.total * 100, 1)]
      ]),
      f: "multi = rows where |providers| ≥ 2 = " + multi.length + "\nshare = " + multi.length + " ÷ " + cat.total + " = " + fmt(multi.length / cat.total * 100, 1) + "%",
      as: t("«بدون سحابة معروفة» معناه إن الرابط مش رابط سحابة عامة معروفة، ومش معناه إن البيانات غير متاحة.",
            "“No recognised cloud” means the link is not a recognised public cloud, not that the data are unavailable."),
      cn: t(multi.length + " صفاً من " + cat.total + " متاح على أكثر من سحابة (" + pct(multi.length / cat.total * 100, 0) + ")، و" + none.length +
            " صفاً بدون سحابة معروفة. الأغلبية تعتمد على سحابة واحدة، فالبديل مش مضمون لكل مجموعة بيانات.",
            multi.length + " of " + cat.total + " rows sit on more than one cloud (" + pct(multi.length / cat.total * 100, 0) + ") and " + none.length +
            " name no recognised cloud. Most rely on a single cloud, so an alternative is not guaranteed for every dataset.")
    };
  }
});

/* 53 */
ana({
  sec: "catalog",
  t: ["صفوف بدون رابط مصدر", "Rows with no source link"],
  s: ["الصفوف التي لا تحمل رابطاً رسمياً، وأمثلتها.", "Rows that carry no official link, with examples."],
  ex: { what: ["بيدور على الصفوف اللي مالهاش رابط مصدر، ويعدها، ويعرض أول عشرة منها.",
                "It finds rows without a source link, counts them and lists the first ten."],
        ana: ["زي فهرس فيه عنوان كتاب بدون رقم رف: تعرف إنه موجود، ومش عارف توصله.",
              "Like an index with a title but no shelf number: you know it exists and cannot reach it."],
        why: ["بدون رابط، الصف معلومة عن وجود بيانات مش وسيلة للوصول إليها.",
              "Without a link, a row is information that data exist, not a way to reach them."] },
  run: function () {
    var cat = META.catalog, noSrc = cat.rows.filter(function (r) { return !r.src; });
    if (!noSrc.length) return { html: note(t("كل الصفوف عندها رابط مصدر.", "Every row carries a source link.")),
      f: "rows without a source link = 0", as: t("الفحص على وجود رابط في الصف، مش على صحة الرابط.", "The check is for a link in the row, not for its validity."),
      cn: t("كل صفوف الكتالوج في هذه اللقطة عندها رابط مصدر.", "Every catalogue row in this snapshot carries a source link.") };
    return {
      html: figs([[t("صفوف بدون رابط", "Rows without a link"), String(noSrc.length), t("صفاً", "rows"), pct(noSrc.length / cat.total * 100, 1)]]) +
        tbl([t("الصف", "Row"), t("القسم", "Section"), t("السحابة", "Cloud")],
          noSrc.slice(0, 10).map(function (r) { return [esc(r.name), nd(r.sec), esc(r.prov.join(" · ") || "—")]; })),
      f: "rows without src = " + noSrc.length + " of " + cat.total,
      as: t("الاسم منقول كما هو، وممكن يكون اسم مجموعة رئيسية بدل مجموعة فرعية.",
            "The name is copied as printed and may be a parent collection rather than a single dataset."),
      cn: t(noSrc.length + " صفاً من " + cat.total + " بدون رابط مصدر، والجدول بيعرض أول عشرة. " +
            "الصفوف دي مشاهدات في الكتالوج ومش نقاط وصول.",
            noSrc.length + " of " + cat.total + " rows carry no source link, and the table shows the first ten. " +
            "Those rows are catalogue observations, not access points.")
    };
  }
});

/* 54 */
ana({
  sec: "catalog",
  t: ["المجموعات التي يستخدمها هذا البرنامج", "The collections this app actually uses"],
  s: ["هل المجموعات الثلاث المستخدمة موجودة في الكتالوج؟ وعلى أي سحابة؟", "Are the three collections used here in the catalogue, and on which cloud?"],
  ex: { what: ["بيدور في الكتالوج على المجموعات اللي اتسحبت منها أرقام البرنامج، ويقول كل واحدة موجودة ولا لأ، وعلى أي سحابة.",
                "It searches the catalogue for the collections the app's numbers came from and says whether each appears, and on which cloud."],
        ana: ["زي ما تتأكد إن الدوا اللي وصفه الدكتور موجود فعلاً في الصيدلية اللي بتتعامل معاها.",
              "Like checking that the medicine the doctor prescribed is actually stocked at your pharmacy."],
        why: ["ده اللي بيحوّل البرنامج من عرض أرقام إلى شيء قابل للتتبع: كل رقم وراه مجموعة بيانات مذكورة في الكتالوج.",
              "This turns the app from a display of numbers into something traceable: every number sits on a collection named in the catalogue."] },
  run: function () {
    var want = [
      { key: "ghcn", q: "Global Historical Climatology Network", label: t("GHCN-Daily — المحطات اليومية", "GHCN-Daily — daily stations") },
      { key: "gsod", q: "Global Surface Summary of the Day", label: t("GSOD — ملخص السطح اليومي", "GSOD — Global Surface Summary of the Day") },
      { key: "isd", q: "Integrated Surface Database", label: t("ISD — قاعدة السطح المدمجة", "ISD — Integrated Surface Database") }
    ];
    var rows = want.map(function (w) {
      var hit = META.catalog.rows.filter(function (r) { return r.name.toLowerCase().indexOf(w.q.toLowerCase()) >= 0; })[0];
      return { w: w, hit: hit };
    });
    return {
      html: tbl([t("المجموعة", "Collection"), t("في الكتالوج؟", "In the catalogue?"), t("السحابة", "Cloud"), t("الاسم كما هو", "Name as printed")],
          rows.map(function (r) {
            return [r.w.label, r.hit ? t("نعم", "Yes") : t("لا", "No"), esc(r.hit ? r.hit.prov.join(" · ") : "—"), esc(r.hit ? r.hit.name : "—")];
          })),
      f: "match = catalogue row whose name contains the collection name\nfound = " + rows.filter(function (r) { return r.hit; }).length + " of " + rows.length,
      as: t("البحث بالأسم المطبوع في الصفحة، مش بكود المجموعة. غياب اسم مش معناه غياب بيانات، لكنه معناه إن الصفحة ماتذكرهاش بهذا الاسم.",
            "The search uses the printed name on the page, not a collection code. A missing name does not mean missing data, only that the page does not list it under that name."),
      cn: t("من " + rows.length + " مجموعات مستخدمة، ظهر " + rows.filter(function (r) { return r.hit; }).length +
            " في الكتالوج بالأسماء المطبوعة. اللي ظهر بيقول على أي سحابة، وده اللي يسمح بالتحقق المستقل من أرقام البرنامج.",
            "Of " + rows.length + " collections used, " + rows.filter(function (r) { return r.hit; }).length +
            " appear in the catalogue under their printed names. The ones that appear name their cloud, which is what allows independent checking of the app's numbers.")
    };
  }
});

/* 55 */
ana({
  sec: "catalog",
  t: ["أكثر الكلمات تكراراً في أسماء المجموعات", "The most repeated words in dataset names"],
  s: ["أول خمس كلمات بعد استبعاد كلمات الوصل.", "The top five words after removing linking words."],
  ex: { what: ["بيقسم أسماء الصفوف لكلمات، ويستبعد كلمات مثل of وand وthe، ويعد تكرار كل كلمة.",
                "It splits row names into words, removes linking words such as of, and and the, and counts each word."],
        ana: ["زي ما تبص على عناوين كتب في مكتبة: تكرار كلمة «تاريخ» بيقول إن القسم ده كبير.",
              "Like scanning book titles in a library: a repeated word such as “history” says that section is large."],
        why: ["التكرار بيوصف نوع البيانات الغالب في الكتالوج، وده يساعد في اختيار ما يناسب سؤالك.",
              "Repetition describes the dominant kind of data in the catalogue, which helps you choose what fits your question."] },
  run: function () {
    var stop = { "of": 1, "and": 1, "the": 1, "for": 1, "with": 1, "a": 1, "to": 1, "in": 1, "data": 1, "dataset": 1, "version": 1, "v": 1, "level": 1, "l": 1, "global": 1 };
    var cnt = {};
    META.catalog.rows.forEach(function (r) {
      (r.name || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/[\s-]+/).forEach(function (w) {
        if (!w || w.length < 3 || stop[w]) return;
        cnt[w] = (cnt[w] || 0) + 1;
      });
    });
    var top = Object.keys(cnt).map(function (w) { return { w: w, n: cnt[w] }; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 5);
    return {
      html: svgBars(top.map(function (x) { return { label: x.w, v: x.n, year: x.n, color: COLORS[3] }; }), { dec: 0, ml: 150, aria: t("تكرار الكلمات", "Word counts") }),
      f: "count(word) over all row names after removing stop words\nmost frequent = " + top[0].w + " (" + top[0].n + ")",
      as: t("العدّ على الأسماء الإنجليزية كما هي مطبوعة، والكلمات القصيرة وكلمات الوصل مستبعدة بقائمة ثابتة مذكورة في الكود.",
            "The count is on the English names as printed; short words and linking words are removed by a fixed list stated in the code."),
      cn: t("أكثر كلمة تكراراً هي «" + top[0].w + "» بـ" + top[0].n + " مرة. ده بيوصف نوع البيانات الغالب في الكتالوج، ومش حكم على أهميتها.",
            "The most repeated word is “" + top[0].w + "” with " + top[0].n + " occurrences. That describes the dominant kind of data in the catalogue, not a judgement of importance.")
    };
  }
});

/* 56 */
ana({
  sec: "catalog",
  t: ["أي أقسام الكتالوج فيها بيانات محيطية؟", "Which catalogue sections carry ocean data?"],
  s: ["عدد الصفوف التي يظهر في اسمها كلمة محيط أو بحر، موزعة على الأقسام.", "Rows whose name mentions ocean or sea, split by section."],
  ex: { what: ["بيدور على كلمة ocean أو sea في أسماء الصفوف، ويوزع النتائج على أقسام الكتالوج.",
                "It searches row names for ocean or sea and distributes the hits across catalogue sections."],
        ana: ["زي ما تدور في فهرس مكتبة على كتب الجغرافيا وتشوف هي على أنهي رفوف.",
              "Like looking for geography books in a library index and seeing which shelves hold them."],
        why: ["مصدر المشروع بيغطي الجو والمحيط والمناخ؛ التوزيع بيقول أي جهة مسؤولة عن الجزء المحيطي.",
              "The source covers weather, ocean and climate; the distribution says which office owns the ocean part."] },
  run: function () {
    var hits = META.catalog.rows.filter(function (r) { return /\b(ocean|oceanic|sea|marine|coastal)\b/i.test(r.name); });
    var bySec = {};
    hits.forEach(function (r) { bySec[r.sec] = (bySec[r.sec] || 0) + 1; });
    var rows = Object.keys(bySec).map(function (k) { return { k: k, n: bySec[k] }; }).sort(function (a, b) { return b.n - a.n; });
    return {
      html: figs([
        [t("صفوف محيطية", "Ocean rows"), String(hits.length), t("صفاً", "rows"), pct(hits.length / META.catalog.total * 100, 1)],
        [t("أكثر قسم", "Top section"), rows.length ? rows[0].k : "—", "", rows.length ? String(rows[0].n) + " " + t("صفاً", "rows") : "—"]
      ]) + (rows.length ? svgBars(rows.map(function (r) { return { label: r.k, v: r.n, year: r.n, color: COLORS[2] }; }), { dec: 0, ml: 130, aria: t("الصفوف المحيطية", "Ocean rows") }) : ""),
      f: "match = rows whose name contains ocean, oceanic, sea, marine or coastal\nfound = " + hits.length + " of " + META.catalog.total,
      as: t("البحث في الأسماء فقط، فمجموعة بيانات محيطية باسم لا يحتوي هذه الكلمات مش محسوبة. الرقم حد أدنى.",
            "The search covers names only, so an ocean dataset whose name avoids these words is not counted. The number is a lower bound."),
      cn: t("الكتالوج فيه " + hits.length + " صفاً باسم محيطي ظاهر (" + pct(hits.length / META.catalog.total * 100, 0) + ")، أغلبها في قسم " +
            (rows.length ? rows[0].k : "—") + ". الرقم حد أدنى لأن البحث في الأسماء فقط.",
            "The catalogue holds " + hits.length + " rows with an explicit ocean word (" + pct(hits.length / META.catalog.total * 100, 0) + "), mostly under " +
            (rows.length ? rows[0].k : "—") + ". That is a lower bound because the search covers names only.")
    };
  }
});

/*__E_END__*/

/* 90 */
ana({
  sec: "catalog",
  t: ["أي جهة بتنشر بدون سحابة معروفة؟", "Which line office publishes without a known cloud?"],
  s: ["نسبة الصفوف التي لا تذكر أي سحابة عامة، لكل قسم.", "The share of rows naming no public cloud, by section."],
  ex: { what: ["بيعد في كل قسم الصفوف اللي مالهاش رابط سحابة عامة (AWS أو Google أو Azure)، ويقارنها بكل صفوف القسم.",
                "For each section it counts the rows with no public-cloud link (AWS, Google or Azure) and compares that with the section's rows."],
        ana: ["زي ما تسأل مين في الشركة عنده حساب سحابي ومين لسه بيبعت الملفات على إسطوانات: نفس الشركة، قدرات مختلفة.",
              "Like asking who in a company has a cloud account and who still ships disks: same company, different capability."],
        why: ["الصف اللي مالوش سحابة معناها إن الوصول للبيانات أبطأ وأصعب على أي أداة آلية، وده يقلل قيمتها العملية.",
              "A row without a cloud means slower, harder access for any automated tool, which cuts its practical value."] },
  run: function () {
    var cat = META.catalog;
    var rows = cat.sections.map(function (s) {
      var rs = cat.rows.filter(function (r) { return r.sec === s.id; });
      var no = rs.filter(function (r) { return !r.prov.length; }).length;
      return { id: s.id, n: rs.length, no: no, share: no / rs.length * 100 };
    }).sort(function (a, b) { return b.share - a.share; });
    var allNo = cat.rows.filter(function (r) { return !r.prov.length; }).length;
    return {
      html: svgBars(rows.map(function (r) { return { label: r.id, v: r.share, year: r.no + "/" + r.n, color: COLORS[0] }; }), { dec: 0, ml: 110, aria: t("بدون سحابة", "Without a cloud") }) +
        tbl([t("القسم", "Section"), t("الصفوف", "Rows"), t("بدون سحابة", "No cloud"), t("النسبة", "Share")],
          rows.map(function (r) { return [esc(r.id), String(r.n), String(r.no), pct(r.share, 0)]; })),
      f: "share(section) = rows with no cloud link ÷ rows in section\n" +
         rows.slice(0, 3).map(function (r) { return "share(" + r.id + ") = " + r.no + " ÷ " + r.n + " = " + fmt(r.share, 1) + "%"; }).join("\n"),
      as: t("«بدون سحابة» تعني إن الصفحة نفسها ما ذكرتش رابط سحابة عامة للصف، ومش معناها إن البيانات مش موجودة. بعض الصفوف بتوصل لصفحة منتج فيها طرق وصول أخرى.",
            "“No cloud” means the page itself names no public-cloud link for the row, not that the data does not exist. Some rows lead to a product page with other access routes."),
      cn: t(cat.total + " صفاً، منها " + allNo + " بدون سحابة معروفة (" + pct(allNo / cat.total * 100, 0) + "). " +
            "أعلى نسبة في قسم " + rows[0].id + " (" + pct(rows[0].share, 0) + ") وأقلها في " + rows[rows.length - 1].id + " (" + pct(rows[rows.length - 1].share, 0) + "). " +
            "الفجوة بين الأقسام بتقول إن جاهزية الوصول السحابي مش موحدة داخل نفس المؤسسة، وده يهم أي حد بيخطط لبناء آلي على الكتالوج.",
            "Of " + cat.total + " rows, " + allNo + " name no recognised cloud (" + pct(allNo / cat.total * 100, 0) + "). " +
            "The highest share is " + rows[0].id + " (" + pct(rows[0].share, 0) + ") and the lowest " + rows[rows.length - 1].id + " (" + pct(rows[rows.length - 1].share, 0) + "). " +
            "The gap between sections shows cloud readiness is not uniform inside the same agency, which matters to anyone planning automated work on the catalogue.")
    };
  }
});

/* 91 */
ana({
  sec: "catalog",
  t: ["توزيع السحابات داخل كل قسم", "How the clouds split inside each section"],
  s: ["نسبة كل سحابة من صفوف كل قسم.", "Each cloud's share of each section's rows."],
  ex: { what: ["بيحسب لكل قسم نسبة الصفوف المرتبطة بكل سحابة، مع ملاحظة إن الصف ممكن يذكر أكثر من سحابة.",
                "For each section it computes the share of rows tied to each cloud, noting that a row can name more than one."],
        ana: ["زي ما تشوف كل قسم في شركة تعاقد مع مين في التوريد: نفس الشركة، لكن الاعتماد مختلف.",
              "Like seeing which supplier each department contracted: same company, different dependence."],
        why: ["الاعتماد على سحابة واحدة في قسم كامل معناه نقطة فشل واحدة، وده قرار بنية تحتية مش تفصيلة.",
              "Dependence on one cloud across a whole section is a single point of failure, an infrastructure decision rather than a detail."] },
  run: function () {
    var cat = META.catalog, provs = cat.providers.map(function (p) { return p.p; });
    var rows = cat.sections.map(function (s) {
      var rs = cat.rows.filter(function (r) { return r.sec === s.id; });
      var out = { id: s.id, n: rs.length, c: {} };
      provs.forEach(function (p) { out.c[p] = rs.filter(function (r) { return r.prov.indexOf(p) >= 0; }).length; });
      out.top = provs.slice().sort(function (a, b) { return out.c[b] - out.c[a]; })[0];
      return out;
    });
    var head = [t("القسم", "Section")].concat(provs).concat([t("الصفوف", "Rows")]);
    return {
      html: tbl(head, rows.map(function (r) {
        var line = [esc(r.id)];
        provs.forEach(function (p) { line.push(pct(r.c[p] / r.n * 100, 0)); });
        line.push(String(r.n));
        return line;
      })) +
        figs(rows.slice(0, 3).map(function (r) { return [esc(r.id), esc(r.top), t("أكثر سحابة", "top cloud"), pct(r.c[r.top] / r.n * 100, 0)]; })),
      f: "share(section, cloud) = rows naming that cloud ÷ rows in section × 100\n" +
         rows.slice(0, 3).map(function (r) { return r.id + ": " + r.top + " = " + r.c[r.top] + " ÷ " + r.n + " = " + fmt(r.c[r.top] / r.n * 100, 1) + "%"; }).join("\n"),
      as: t("الصفوف اللي بتذكر أكثر من سحابة بتتحسب في كل سحابة، فمجموع النسب في السطر ممكن يزيد عن 100%. الصفوف بدون سحابة بتقلل كل النسب.",
            "Rows naming more than one cloud count under each, so a row's shares can exceed 100%. Rows with no cloud lower every share."),
      cn: t("كل قسم بيعتمد على سحابة مختلفة: " + rows.map(function (r) { return r.id + " ← " + r.top; }).join("، ") + ". " +
            "يعني الكتالوج مش مبني على سحابة واحدة، وأي أداة بتتعامل مع الكتالوج لازم تدعم الثلاثة أو تختار قسمها بعناية.",
            "Each section leans on a different cloud: " + rows.map(function (r) { return r.id + " → " + r.top; }).join(", ") + ". " +
            "The catalogue is not built on one cloud, so any tool working across it must support all three or choose its section carefully.")
    };
  }
});

/* 92 */
ana({
  sec: "catalog",
  t: ["الكتالوج مركز في قسم واحد؟", "Is the catalogue concentrated in one section?"],
  s: ["نصيب أكبر قسم، ونصيب أكبر قسمين، ومؤشر التركيز.", "The largest section's share, the top two, and a concentration index."],
  ex: { what: ["بيحسب نصيب كل قسم من الصفوف، ويجمع مربعات الأنصبة للحصول على مؤشر تركيز بين 0 و1.",
                "It computes each section's share of the rows and sums the squared shares for a concentration index between 0 and 1."],
        ana: ["زي ما تقول إن نص المكتب في أوضة واحدة: لما تدخل المكتب، غالباً هتلاقي نفسك هناك.",
              "Like saying half the office sits in one room: walk in and you will usually end up there."],
        why: ["التركيز بيحدد أين تبدأ: قسم واحد فيه نص الكتالوج يعني إن تحسين الوصول فيه بيساوي أكثر من أي مكان تاني.",
              "Concentration tells you where to start: one section holding half the catalogue means access work there pays more than anywhere else."] },
  run: function () {
    var cat = META.catalog;
    var tot = cat.total, secs = cat.sections.slice().sort(function (a, b) { return b.n - a.n; });
    var hhi = 0;
    secs.forEach(function (s) { hhi += Math.pow(s.n / tot, 2); });
    var top2 = (secs[0].n + secs[1].n) / tot * 100;
    return {
      html: figs([
        [t("أكبر قسم", "Largest section"), esc(secs[0].id), "", pct(secs[0].n / tot * 100, 1)],
        [t("أكبر قسمين", "Top two sections"), esc(secs[0].id) + " + " + esc(secs[1].id), "", pct(top2, 1)],
        [t("مؤشر التركيز", "Concentration index"), fmt(hhi, 3), "", t("مجموع مربعات الأنصبة", "sum of squared shares")]
      ]),
      f: "share(i) = rows(i) ÷ " + tot + "\nHHI = Σ share(i)² = " + fmt(hhi, 3) + "\ntop2 = (" + secs[0].n + " + " + secs[1].n + ") ÷ " + tot + " = " + fmt(top2 / 100, 3),
      as: t("المؤشر محسوب على الأقسام كما تنشرها NOAA، ولو الأقسام اتقسمت بشكل تاني الرقم يتغير. مش مقياس جودة، لكنه مقياس توزيع.",
            "The index uses NOAA's own sections; a different split would change it. It measures distribution, not quality."),
      cn: t("قسم " + secs[0].id + " لوحده فيه " + pct(secs[0].n / tot * 100, 1) + " من الكتالوج، وأكبر قسمين " + pct(top2, 1) + ". " +
            "ده يعني إن أي تقييم للكتالوج لازم يبدأ من القسم ده، وأي تعميم من قسم صغير على الكتالوج كله مش دقيق.",
            "The " + secs[0].id + " section alone holds " + pct(secs[0].n / tot * 100, 1) + " of the catalogue and the top two hold " + pct(top2, 1) + ". " +
            "Any assessment of the catalogue has to start there, and generalising from a small section to the whole catalogue is inaccurate.")
    };
  }
});

/* 93 */
ana({
  sec: "catalog",
  t: ["أسماء مكررة في الكتالوج", "Names that repeat in the catalogue"],
  s: ["أسماء مجموعات تتكرر في أكثر من صف.", "Dataset names that appear in more than one row."],
  ex: { what: ["بيجمع الصفوف حسب الاسم بعد توحيد حالة الحروف، ويعرض الأسماء اللي ظهرت أكثر من مرة.",
                "It groups rows by name after case-folding and shows the names that appear more than once."],
        ana: ["زي ما تلاقي كتابين على الرف بنفس العنوان: مش خطأ بالضرورة، لكن لازم تعرف إنهم نسختين ولا كتابين.",
              "Like finding two books on the shelf with the same title: not necessarily an error, but you need to know whether they are two copies or two books."],
        why: ["التكرار بيأثر على أي عدّ «كم مجموعة عندنا»، وبيخلق لبساً في الربط الآلي بالاسم.",
              "Duplicates distort any “how many datasets” count and create ambiguity in name-based automation."] },
  run: function () {
    var cat = META.catalog, by = {};
    cat.rows.forEach(function (r) {
      var k = r.name.toLowerCase();
      if (!by[k]) by[k] = [];
      by[k].push(r);
    });
    var dups = Object.keys(by).filter(function (k) { return by[k].length > 1; }).map(function (k) { return { name: by[k][0].name, rows: by[k] }; });
    if (!dups.length) return { html: note(t("لا توجد أسماء مكررة.", "No repeated names.")) };
    return {
      html: tbl([t("الاسم", "Name"), t("عدد الصفوف", "Rows"), t("الأقسام", "Sections"), t("السحابات", "Clouds")],
        dups.map(function (d) {
          var secs = d.rows.map(function (r) { return r.sec; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
          var pr = [];
          d.rows.forEach(function (r) { r.prov.forEach(function (p) { if (pr.indexOf(p) < 0) pr.push(p); }); });
          return [esc(d.name), String(d.rows.length), esc(secs.join("، ")), esc(pr.join("، ") || "—")];
        })) +
        figs([[t("أسماء مكررة", "Repeated names"), String(dups.length), t("اسم", "names"), t("من " + cat.total + " صفاً", "of " + cat.total + " rows")]]),
      f: "count(name) = rows sharing the same case-folded name\nrepeated = " + dups.length + " names",
      as: t("التوحيد على حالة الحروف فقط، فاسم مكتوب بصيغة مختلفة (اختصار أو شرطة) مش هيتحسب تكراراً. التكرار مش خطأ في الصفحة بالضرورة: ممكن تكون مجموعتان بنفس الاسم في قسمين.",
            "Only letter case is normalised, so a name written differently (abbreviation or dash) is not counted as a repeat. A repeat is not necessarily an error: two sections can carry datasets with the same name."),
      cn: t("في الكتالوج " + dups.length + " اسم مكرر. " +
            "العدد صغير مقارنة بـ" + cat.total + " صفاً، فمش مشكلة كبيرة، لكنه بيوضح إن الاسم وحده مش مفتاح فريد، وأي ربط آلي لازم يستخدم القسم أو الرابط كمان.",
            "The catalogue holds " + dups.length + " repeated names. " +
            "That is small against " + cat.total + " rows, so it is not a major problem, but it shows a name alone is not a unique key and any automation should use the section or the link as well.")
    };
  }
});

/* 94 */
ana({
  sec: "catalog",
  t: ["الكتالوج بيوصّل لمين؟", "Where does the catalogue send you?"],
  s: ["عدد النطاقات المختلفة في الروابط، وأكثرها تكراراً.", "The number of distinct link domains and the most frequent ones."],
  ex: { what: ["بيستخرج نطاق كل رابط مصدر، ويعد الصفوف لكل نطاق، ويطلع أكثر النطاقات.",
                "It extracts the domain of every source link, counts rows per domain and returns the most frequent."],
        ana: ["زي ما تشوف كل العنوانات في دليل واحد وتلاقي أغلبها في نفس الشارع: الدليل مش عناوين متفرقة، لكنه بيتجمع في مكان.",
              "Like seeing the addresses in one directory and finding most on the same street: not scattered, but concentrated in one place."],
        why: ["لو الروابط كلها صفحات منتجات مش نقاط بيانات، فالمستخدم محتاج خطوة إضافية للوصول، وده يغير تقدير الجهد.",
              "If the links are product pages rather than data endpoints, a reader needs an extra step to reach the data, which changes the effort estimate."] },
  run: function () {
    var cat = META.catalog, by = {}, none = 0;
    cat.rows.forEach(function (r) {
      var m = /^https?:\/\/([^\/]+)/.exec(r.src || "");
      if (!m) { none++; return; }
      by[m[1]] = (by[m[1]] || 0) + 1;
    });
    var list = Object.keys(by).map(function (k) { return { d: k, n: by[k] }; }).sort(function (a, b) { return b.n - a.n; });
    if (list.length < 3) return { html: note(t("لا توجد روابط كافية.", "Not enough links.")) };
    return {
      html: svgBars(list.slice(0, 8).map(function (x) { return { label: x.d, v: x.n, year: x.n, color: COLORS[1] }; }), { dec: 0, ml: 210, aria: t("النطاقات", "Domains") }) +
        tbl([t("النطاق", "Domain"), t("الصفوف", "Rows"), t("النسبة", "Share")],
          list.slice(0, 10).map(function (x) { return [esc(x.d), String(x.n), pct(x.n / cat.total * 100, 1)]; })),
      f: "share(domain) = rows pointing at that domain ÷ " + cat.total + "\n" +
         "distinct domains = " + list.length + "\ntop domain = " + list[0].d + " with " + list[0].n + " rows (" + fmt(list[0].n / cat.total * 100, 1) + "%)",
      as: t("النطاق مأخوذ من الرابط كما هو في الصفحة. الصفوف بدون رابط مصدر (" + none + ") مش داخلة في التوزيع.",
            "The domain comes from the link exactly as printed. Rows without a source link (" + none + ") are outside the distribution."),
      cn: t("الروابط موزعة على " + list.length + " نطاقاً، وأكثرها " + list[0].d + " بـ" + list[0].n + " صفاً (" + pct(list[0].n / cat.total * 100, 1) + "). " +
            "النطاقات هنا صفحات منتجات ومشاريع، مش نقاط تنزيل مباشرة، فالمستخدم محتاج خطوة إضافية بعد الكتالوج. " +
            "ده يفسر ليه البرنامج بيستخدم مسارات S3 مباشرة بدل الروابط المعروضة.",
            "The links spread over " + list.length + " domains, the most frequent being " + list[0].d + " with " + list[0].n + " rows (" + pct(list[0].n / cat.total * 100, 1) + "). " +
            "These are product and project pages, not direct download endpoints, so a reader needs one more step after the catalogue. " +
            "That is why this app uses S3 paths directly instead of the printed links.")
    };
  }
});

/* 95 */
ana({
  sec: "catalog",
  t: ["صفوف بدون رابط مصدر", "Rows with no source link"],
  s: ["عدد الصفوف اللي مالهاش رابط في الصفحة، وتوزيعها.", "How many rows carry no link, and where they sit."],
  ex: { what: ["بيعد الصفوف اللي مالهاش رابط مصدر، ويوزعها على الأقسام.",
                "It counts the rows without a source link and distributes them across sections."],
        ana: ["زي ما تلاقي بند في فهرس من غير رقم صفحة: تعرف إنه موجود، ومش تعرف توصل له.",
              "Like an index entry with no page number: you know it exists, but not how to reach it."],
        why: ["الصف بدون رابط مش قابل للتحقق، وأي اعتماد عليه بيبقى على كلام الصفحة وحده.",
              "A row without a link cannot be checked, so relying on it rests on the page's word alone."] },
  run: function () {
    var cat = META.catalog;
    var rows = cat.sections.map(function (s) {
      var rs = cat.rows.filter(function (r) { return r.sec === s.id; });
      var no = rs.filter(function (r) { return !r.src; }).length;
      return { id: s.id, n: rs.length, no: no, share: no / rs.length * 100 };
    }).sort(function (a, b) { return b.no - a.no; });
    var all = cat.rows.filter(function (r) { return !r.src; }).length;
    return {
      html: tbl([t("القسم", "Section"), t("الصفوف", "Rows"), t("بدون رابط", "No link"), t("النسبة", "Share")],
        rows.map(function (r) { return [esc(r.id), String(r.n), String(r.no), pct(r.share, 0)]; })) +
        figs([[t("بدون رابط", "Without a link"), String(all), t("صفاً", "rows"), pct(all / cat.total * 100, 1)]]),
      f: "share = rows without a source link ÷ rows = " + all + " ÷ " + cat.total + " = " + fmt(all / cat.total * 100, 1) + "%",
      as: t("الرابط هنا هو الرابط الرسمي المطبوع في الصفحة نفسها. صف بدون رابط ممكن يكون له صفحة وصف خارج الصفحة، لكن البرنامج مالوش مرجع يتحقق منه.",
            "The link here is the official one printed on the page itself. A row without a link may have a description page elsewhere, but the app has no reference to check."),
      cn: t(all + " صفاً من " + cat.total + " بدون رابط مصدر (" + pct(all / cat.total * 100, 1) + ")، وأكثرها في قسم " + rows[0].id + " (" + rows[0].no + " صفاً). " +
            "الكتالوج بيعرّف بالمجموعات دي لكنه مايوصلش ليها، فقيمتها للباحث أقل من صف برابط، ومينفعش يُحسب كأنه متاح.",
            all + " of " + cat.total + " rows carry no source link (" + pct(all / cat.total * 100, 1) + "), most of them in " + rows[0].id + " (" + rows[0].no + " rows). " +
            "The catalogue names these datasets but does not point to them, so they are worth less to a researcher than a row with a link and cannot be counted as available.")
    };
  }
});

/* 96 */
ana({
  sec: "catalog",
  t: ["الكتالوج بيتكلم عن إيه؟", "What is the catalogue mostly about?"],
  s: ["عدد الصفوف التي يظهر فيها كل موضوع في الاسم.", "How many rows carry each topic word in the name."],
  ex: { what: ["بيدور على كلمات موضوعية في أسماء المجموعات ويعد الصفوف اللي فيها كل كلمة.",
                "It looks for topic words in dataset names and counts the rows containing each."],
        ana: ["زي ما تعد كام عنوان في مكتبة فيه كلمة «تاريخ»: بيديك شكل المحتوى من غير ما تقرأ كل كتاب.",
              "Like counting how many titles in a library contain “history”: it shows the shape of the collection without reading every book."],
        why: ["المقارنة بين ما يغطيه الكتالوج وما يستخدمه البرنامج بتوضح إن الكتالوج أوسع بكتير من أي مشروع واحد.",
              "Comparing what the catalogue covers with what this app uses shows the catalogue is far wider than any single project."] },
  run: function () {
    var cat = META.catalog;
    var kws = [["forecast", "التوقعات", "forecast"], ["ocean", "المحيطات", "ocean"], ["satellite", "الأقمار", "satellite"],
               ["fisheries", "المصايد", "fisheries"], ["climate", "المناخ", "climate"], ["radar", "الرادار", "radar"]];
    var rows = kws.map(function (k) {
      var n = cat.rows.filter(function (r) { return r.name.toLowerCase().indexOf(k[0]) >= 0; }).length;
      return { k: k, n: n, share: n / cat.total * 100 };
    }).sort(function (a, b) { return b.n - a.n; });
    return {
      html: svgBars(rows.map(function (r) { return { label: t(r.k[1], r.k[2]), v: r.n, year: r.n, color: COLORS[2] }; }), { dec: 0, ml: 150, aria: t("المواضيع", "Topics") }) +
        tbl([t("الكلمة", "Word"), t("الصفوف", "Rows"), t("النسبة", "Share")],
          rows.map(function (r) { return [esc(t(r.k[1], r.k[2])), String(r.n), pct(r.share, 1)]; })),
      f: "count(word) = rows whose name contains the word (case-insensitive)\n" +
         rows.slice(0, 3).map(function (r) { return "count(" + r.k[0] + ") = " + r.n + " of " + cat.total; }).join("\n"),
      as: t("العدّ على الاسم المنشور فقط، فمجموعة بتتكلم عن المحيطات باسم مش فيه كلمة ocean مش هتتحسب. الأرقام حد أدنى للتمثيل مش حصراً.",
            "The count uses the published name only, so an ocean dataset without “ocean” in its name is not counted. The figures are a floor on representation, not a census."),
      cn: t("أكثر موضوع في الأسماء " + t(rows[0].k[1], rows[0].k[2]) + " (" + rows[0].n + " صفاً)، وأقلها " + t(rows[rows.length - 1].k[1], rows[rows.length - 1].k[2]) + " (" + rows[rows.length - 1].n + "). " +
            "البرنامج نفسه بيستخدم خمس مجموعات فقط، فالمسافة بين الكتالوج وما يُستغل فعلياً كبيرة، والاختيار هنا مبني على ما ينفع لسؤال محدد مش على حجم القسم.",
            "The most common topic in names is " + t(rows[0].k[1], rows[0].k[2]) + " (" + rows[0].n + " rows) and the least is " + t(rows[rows.length - 1].k[1], rows[rows.length - 1].k[2]) + " (" + rows[rows.length - 1].n + "). " +
            "This app itself uses only five collections, so the distance between the catalogue and what is actually used is wide; the choice here follows a specific question rather than section size.")
    };
  }
});

/* 97 */
ana({
  sec: "catalog",
  t: ["نظافة الكتالوج: صفوف اتصلحت وصفوف اتشالت", "Catalogue hygiene: rows repaired and rows removed"],
  s: ["ما فعله التحقق بأسماء الصفوف قبل النشر.", "What the build did to row names before publishing."],
  ex: { what: ["بيعد الصفوف اللي كان اسمها فيه رمز الفصل » أو كان فاضي، والصفوف اللي كانت روابط تنقل «back to top» أو سطر دعائي، وبيعرض اللي اتشال.",
                "It counts rows whose name carried the page's separator or was empty, and rows that were navigation links or a marketing line, and shows what was removed."],
        ana: ["زي ما تنضف قائمة قبل ما تنشرها: تشيل «صفحة 2» و«اضغط هنا» وتصلح الأسماء المقطوعة.",
              "Like cleaning a list before publishing it: removing “page 2” and “click here” and fixing truncated names."],
        why: ["الكتالوج اللي فيه صفوف تنقل أو أسماء مقطوعة بيضلل أي عدّ، والتصحيح لازم يبقى مذكوراً مش مخفياً.",
              "A catalogue with navigation rows or truncated names misleads any count, and the correction must be stated, not hidden."] },
  run: function () {
    var cat = META.catalog, dr = cat.dropped || {};
    var removed = (dr["navigation"] || 0) + (dr["no name"] || 0) + (dr["marketing"] || 0);
    return {
      html: figs([
        [t("صفوف أسماء اتصلحت", "Rows with names repaired"), String(cat.repaired || 0), t("صفاً", "rows"), t("رمز الفصل أو اسم فاضي", "separator glyph or empty")],
        [t("صفوف روابط تنقل", "Navigation rows removed"), String(dr["navigation"] || 0), t("صفاً", "rows"), "back to top"],
        [t("صفوف بدون اسم", "Rows with no name removed"), String(dr["no name"] || 0), t("صفاً", "rows"), t("اسم فاضي", "empty name")],
        [t("سطور دعائية", "Marketing lines removed"), String(dr["marketing"] || 0), t("صفاً", "rows"), t("Start exploring", "Start exploring")],
        [t("الصفوف المنشورة", "Rows published"), String(cat.total), t("صفاً", "rows"), t("بعد التنظيف", "after cleaning")]
      ]),
      f: "published = rows in the page − navigation − unnamed − marketing\n= " + (cat.total + removed) + " − " + (dr["navigation"] || 0) + " − " + (dr["no name"] || 0) + " − " + (dr["marketing"] || 0) + " = " + cat.total,
      as: t("التنظيف بيشيل صفوفاً مش مجموعات بيانات، ومابيغيّرش أي رابط أو اسم مجموعة حقيقية. العدد قبل التنظيف كان " + (cat.total + removed) + " صفاً.",
            "The cleaning removes rows that are not datasets and changes no link or real dataset name. Before cleaning the count was " + (cat.total + removed) + " rows."),
      cn: t("اتصلح " + (cat.repaired || 0) + " اسماً وكان فيه " + (dr["navigation"] || 0) + " صف رابط تنقل و" + (dr["no name"] || 0) + " صف بدون اسم و" + (dr["marketing"] || 0) + " سطر دعائي. " +
            "العدد المنشور بقى " + cat.total + " صفاً بدل " + (cat.total + removed) + ". " +
            "ده مثال على إن الكتالوج نفسه بيانات تحتاج فحصاً قبل ما يُبنى عليها أي عدّ.",
            (cat.repaired || 0) + " names were repaired; " + (dr["navigation"] || 0) + " navigation rows, " + (dr["no name"] || 0) + " unnamed row and " + (dr["marketing"] || 0) + " marketing lines were removed. " +
            "The published count is now " + cat.total + " rows instead of " + (cat.total + removed) + ". " +
            "It is an example of the catalogue itself being data that needs checking before any count rests on it.")
    };
  }
});
