/* ============================================================================
   الجزء 2 من 6: الشروح المبسطة — كل شاشة، كل رسم، كل جدول، كل زر
   ========================================================================== */
var EX = {
"screen:overview": {
 what: ["الصفحة دي بتعرض أهم رقم في اللقطة: حرارة القاهرة آخر سنة متاحة، وعدد أيام الحرّ، والليالي الحارة، وثاني أكسيد الكربون في الهواء، وحرارة الأرض كلها. تحت كل رقم مكتوب المؤشر وسنته والمصدر.",
        "This screen shows the headline numbers in the snapshot: Cairo's temperature in its latest available year, its hot days, its warm nights, carbon dioxide in the air, and the global temperature departure. Under every figure is the indicator, its year and its source."],
 ana: ["زي لوحة مطار: كل شاشة فيها رقم واحد كبير ووحدته وجنبها مصدره. مفيش رقم من غير لوحة تقول هو إيه.",
       "Like an airport board: each screen carries one big number with its unit and its source beside it. No number appears without a label saying what it is."],
 where: ["كل رقم جاي من ملفات NOAA نفسها المخزّنة جوه البرنامج: محطات GHCN-Daily وGSOD لدرجات الحرارة، وملف CO2 من معمل المراقبة الجوية، وسلسلة حرارة الأرض من NCEI. تاريخ السحب في صفحة المصادر.",
         "Every number comes from NOAA's own files stored inside this app: GHCN-Daily and GSOD stations for temperatures, the CO2 file from the Global Monitoring Laboratory, and the global temperature series from NCEI. The download date is on the sources screen."],
 why: ["عشان تاخد صورة في نص دقيقة، وتقدر تنزل من أي رقم لحد مصدره في خطوتين.",
       "So you get the picture in half a minute, and can walk from any number back to its source in two steps."]
},
"screen:catalog": {
 what: ["الصفحة دي بتعرض كتالوج NODD زي ما هو منشور: كل صف اسم مجموعة بيانات عند NOAA، والجهة اللي أنتجتها، والرابط الرسمي، وأي سحابة عامة بتستضيفها.",
        "This screen shows the NODD catalogue as published: each row is a NOAA dataset name, the line office that produced it, its official link, and which public cloud hosts it."],
 ana: ["زي فهرس مكتبة: مش الكتب نفسها، لكن الرف والكتاب والرابط اللي توصلك له. الفهرس مفيد لما تعرف إيه اللي موجود قبل ما تدوّر.",
       "Like a library index: not the books themselves, but the shelf, the title and the pointer to reach them. The index is useful for knowing what exists before you search."],
 where: ["من صفحة «List of NODD Program Datasets» على موقع NOAA، مسحوبة في تاريخ مكتوب فوق الجدول. كل رابط في الجدول مأخوذ من الصفحة نفسها.",
         "From NOAA's “List of NODD Program Datasets” page, downloaded on the date printed above the table. Every link in the table is taken from that page."],
 why: ["قبل ما تبني على بيانات، لازم تعرف مين بينشرها وفين بتستضاف. الصفحة دي بتديك الاتنين مع الرابط اللي ترجع له.",
       "Before building on data you need to know who publishes it and where it is hosted. This screen gives you both, with the link to go back to."]
},
"screen:series": {
 what: ["الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة لمحطة أو أكثر. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها.",
        "This screen shows the indicator you pick, year by year, for one or more stations. The chart shows the shape; the table shows every year with its number."],
 ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها. الاتنين من نفس الأرقام.",
       "Like a bank statement: the chart shows the trend, the table shows every entry with its date. Both come from the same numbers."],
 where: ["من ملف المحطة نفسه اللي جوه البرنامج. لو سنة مش موجودة في الملف، الخلية تبقى «—» والخط يقف عندها ويكمل بعدها.",
         "From the station file stored inside the app. If a year is absent from the file, the cell shows a dash and the line stops there and resumes after the gap."],
 why: ["الاتجاه أهم من سنة واحدة. الرسم بيوريك هل الحرارة بتزيد بسرعة ولا ببطء، والجدول بيديك الرقم اللي تنقله.",
       "The trend matters more than one year. The chart shows whether temperature is rising quickly or slowly; the table gives you the number to quote."]
},
"screen:compare": {
 what: ["نفس المؤشر في كل المحطات جانب بعض، بآخر سنة متاحة لكل محطة. الرسم أفقى عشان الأسماء تتقرأ، والجدول تحته فيه الرقم وسنته وعدد سنوات السجل.",
        "The same indicator across all stations side by side, each at its own latest available year. The chart is horizontal so the names are readable; the table below gives the value, its year, and how many years the record has."],
 ana: ["زي ما تحط عربيات على ميزان واحد، كل واحدة بآخر قراءة عندها، وتكتب جنب كل قراءة تاريخها.",
       "Like putting cars on one scale, each with its most recent reading, with the date of each reading written beside it."],
 where: ["من ملفات المحطات المخزّنة. سنة كل محطة مكتوبة جنب رقمها لأن السنوات مش واحدة.",
         "From the stored station files. Each station's year is written next to its value because the years are not the same."],
 why: ["عشان تعرف موقع القاهرة الحقيقي بين مدن شبهها، بدل ما تشوف رقمها لوحده من غير مرجع.",
       "So you can see where Cairo really sits among comparable cities, instead of reading its number with no reference point."]
},
"screen:simulate": {
 what: ["القسم ده بياخد آخر رقم مقاس ويطبّق عليه معدل تغيير تختاره أنت، لسنين جاية. مش بيانات: ده حساب ظاهر بالمعادلة، ومكتوب عليه «إسقاط» في كل مكان.",
        "This section takes the latest measured value and applies a rate of change you choose, forward in time. It is not data: it is arithmetic with the formula shown, and it is labelled a projection everywhere."],
 ana: ["زي ما تحسب ميعاد وصولك لو مشيت بنفس السرعة الحالية: الرقم مفيد للتخطيط، ومش وعد — لو السرعة اتغيرت، الوصول يتغير.",
       "Like working out your arrival time if you keep your current speed: useful for planning, not a promise. If the speed changes, the arrival time changes."],
 where: ["نقطة البداية رقم مقاس من ملف المحطة (المؤشر والسنة مكتوبين). باقي الأرقام حساب البرنامج من المعدل اللي اخترته، ومفيش رقم منها منشور من NOAA.",
         "The starting point is a measured value from the station file (indicator and year named). Every later number is this app's arithmetic from the rate you chose; none of them is published by NOAA."],
 why: ["عشان تشوف أثر معدل معين: لو الدفء استمر بنفس السرعة، فين نكون بعد عشرين سنة؟ ولو ابطأ، إيه الفرق؟",
       "So you can see what a given rate does: if warming continues at the same speed, where do we land in twenty years, and what changes if it slows?"]
},
"screen:analyses": {
 what: ["الصفحة دي فيها التحليلات المرقّمة: كل واحد بيحسب أرقامه من اللقطة المخزّنة، ويكتب المعادلة والافتراض والخلاصة بالكلام العادي.",
        "This screen holds the numbered analyses: each one computes its figures from the stored snapshot and writes the formula, the assumption and a plain-language conclusion."],
 ana: ["زي تقرير طبيب: قياس، ثم شرح إزاي اتقاس، ثم جملة واحدة معناها إيه. مش جدول أرقام من غير تفسير.",
       "Like a doctor's note: a measurement, then how it was measured, then one sentence on what it means. Not a table of numbers with no reading."],
 where: ["من نفس اللقطة المخزّنة. كل تحليل بيسمّي المؤشر والمحطة والسنة جوه أرقامه.",
         "From the same stored snapshot. Every analysis names the indicator, the station and the year inside its own figures."],
 why: ["عشان تعرف مش بس الرقم، لكن إيه اللي بيقوله وإيه اللي مايقولهوش. التحليلات بتقف عند الوصف، ومابتقولش إن حاجة سببت حاجة.",
       "So you get not just the number but what it does and does not say. The analyses stop at description and do not claim that one thing caused another."]
},
"screen:sources": {
 what: ["الصفحة دي بتقول المصدر بالظبط: مين نشر البيانات، بأي ترخيص، إزاي البرنامج سحبها بالرابط الحقيقي، وإيه اللي البيانات مش بتقوله.",
        "This screen states the source exactly: who published the data, under which licence, the real link the app downloaded it from, and what the data do not say."],
 ana: ["زي الملصق على علبة دواء: المادة، الجرعة، والتحذيرات. لو مش عارف المصدر، مش تقدر تعتمد على الرقم.",
       "Like the label on a medicine box: the ingredient, the dose, and the warnings. Without the source you cannot rely on the number."],
 where: ["فيها اسم كل محطة وكودها كما هو عند NOAA، والمسار اللي اتسحبت منه، وتاريخ السحب، وقواعد الاكتمال المستخدمة في الحساب.",
         "It lists every station and its NOAA code, the path it was downloaded from, the download date, and the completeness rules used in the calculation."],
 why: ["عشان أي حد يقدر يعيد نفس الأرقام بنفسه، ويعرف إيه اللي البرنامج ماعندهوش إجابة عليه.",
       "So anyone can reproduce the same numbers, and know what this app does not answer."]
},
"chart:overview-cairo": {
 what: ["خط واحد للقاهرة: متوسط حرارة السنة من أول سنة كاملة في السجل لآخر سنة.",
        "One line for Cairo: annual mean temperature from the first complete year in the record to the last."],
 ana: ["زي ما ترسم حرارة غرفة كل يوم في نفس الساعة على ورقة: النقطة بتاعة كل سنة، والخط بينهم بيوضح إذا كانت بتسخن بسرعة ولا ببطء.",
       "Like plotting a room's temperature at the same hour every day: one point per year, and the line shows whether it is warming fast or slowly."],
 where: ["محطة مطار القاهرة في GSOD، بلا أي ملء للفراغات. السنوات الغائبة بتظهر كقطع في الخط.",
         "Cairo airport station in GSOD, with no gap filling. Missing years appear as breaks in the line."],
 why: ["أقصر مؤشر يلخص تغير المناخ في مدينة، ومقارنة أول السجل بآخره بتقول حجم التغير.",
       "The shortest summary of a city's climate change; comparing the start of the record with its end gives the size of the change."]
},
"chart:co2": {
 what: ["خط سنوي لمتوسط ثاني أكسيد الكربون في هواء مونا لوا من 1959 لآخر سنة كاملة.",
        "One annual line for the mean carbon dioxide in the air at Mauna Loa, from 1959 to the last complete year."],
 ana: ["زي ما تقيس ملح في حلة وأنت بتضيف شوية كل سنة: الرقم بيزيد، والزيادة نفسها بتكبر مع الوقت.",
       "Like measuring salt in a pot while adding a little each year: the level rises, and the yearly addition itself grows."],
 where: ["ملف CO2 الشهري من معمل المراقبة الجوية التابع لـ NOAA؛ البرنامج بيجمع الاثني عشر شهراً ويقسم على 12، ومابيعرضش سنة ناقصة شهر.",
         "The monthly CO2 file from NOAA's Global Monitoring Laboratory; the app averages the twelve months and divides by 12, and does not show a year with a missing month."],
 why: ["ثاني أكسيد الكربون هو الرقم اللي بيربط بين حرق الوقود وبين حرارة الأرض، والاتجاه فيه أوضح من أي مؤشر تاني.",
       "Carbon dioxide is the number that links fuel burning to global temperature, and its trend is clearer than in any other indicator."]
},
"chart:series": {
 what: ["خط لكل محطة مختارة، سنة بسنة. لو سنة ناقصة، الخط بيقف عندها ويكمل بعدها من غير ما يوصّل النقطتين.",
        "One line per selected station, year by year. If a year is missing, the line stops there and resumes after it without joining the two points."],
 ana: ["زي صورة فيها جزء مقطوع: بنشوف الجزء الموجود، وبنسيب الفراغ فاضي بدل ما نلوّن عليه.",
       "Like a photo with a torn strip: you see what exists, and you leave the gap empty instead of painting over it."],
 where: ["ملفات المحطات المخزّنة. الفراغ معناه «مفيش قياس مكتمل»، ومش معناه صفر.",
         "The stored station files. A gap means “no complete measurement”, not zero."],
 why: ["عشان ماتقارنش نقطتين بينهم فراغ كبير كأنهم متصلين، وتعرف بالظبط أي سنين فيها دليل.",
       "So you do not read two points across a big gap as connected, and you know exactly which years have evidence."]
},
"chart:compare": {
 what: ["أعمدة أفقية: طول العمود هو قيمة المؤشر، وكل عمود مكتوب جنبه الرقم وسنته.",
        "Horizontal bars: the bar length is the indicator value, and each bar is labelled with its number and year."],
 ana: ["زي ما تصفّ مساطر جنب بعض على حيطة واحدة، كل واحدة بعلامة عند آخر قياس ليها.",
       "Like rulers lined up on one wall, each with a mark at its latest measurement."],
 where: ["ملفات المحطات، آخر سنة متاحة لكل محطة على حدة.",
         "The station files, each station's own latest available year."],
 why: ["المقارنة البصرية أسرع من جدول، بشرط إنك تفضل شايف سنة كل عمود.",
       "Visual comparison is faster than a table, provided you keep seeing each bar's year."]
},
"chart:sim": {
 what: ["الجزء المتصل هو التاريخ المقاس، والجزء المتقطع هو الإسقاط المحسوب من المعدل اللي اخترته.",
        "The solid part is measured history; the dashed part is the projection computed from the rate you chose."],
 ana: ["زي خط مرسوم على الأرض: الجزء اللي اتخط فعلاً بلون، والجزء المتوقع تكملة بخط متقطع — لو المشية اتغيرت، التكملة تتغير.",
       "Like a line drawn on the floor: the part already walked is solid, the expected continuation is dashed. If the pace changes, the continuation changes."],
 where: ["نقطة البداية رقم مقاس من ملف المحطة؛ كل ما بعدها حساب البرنامج.",
         "The starting point is a measured value from the station file; everything after it is this app's arithmetic."],
 why: ["عشان تفرّق بالعين بين اللي اتقاس واللي اتوقع، من غير ما تحتاج تقرا الأرقام.",
       "So your eye separates what was measured from what was projected without reading the numbers."]
},
"chart:season": {
 what: ["خط لكل محطة على محور الشهور: متوسط الحرارة في كل شهر من شهور السنة على مدى ثلاثين سنة.",
        "One line per station across the months: the average temperature in each month over thirty years."],
 ana: ["زي ما ترسم شكل اليوم: برد في الفجر، حرّ الضهر، وبرودة تاني بالليل. الشكل ده هو المناخ، مش حالة يوم.",
       "Like drawing the shape of a day: cold at dawn, hot at noon, cool again at night. That shape is climate, not one day's weather."],
 where: ["محسوب من الملفات المخزّنة لفترة 1991–2020، ولو المحطة ماعندهاش تغطية كافية في الفترة دي بيستخدم آخر 30 سنة عندها، ومكتوب تحت الرسم.",
         "Computed from the stored files for 1991–2020; when a station has too little coverage in that period the app uses its own latest 30 years, and says so under the chart."],
 why: ["بيعرفك شكل السنة في كل مدينة: امتى الحرّ، امتى المطر، وإيه الفرق بين الساحل والداخل.",
       "It tells you the shape of the year in each city: when the heat comes, when the rain comes, and how coast differs from inland."]
},
"chart:scatter": {
 what: ["نقطة لكل سنة: المحور الأفقي ثاني أكسيد الكربون، والرأسي حرارة الأرض في نفس السنة.",
        "One dot per year: carbon dioxide on the horizontal axis, global temperature in the same year on the vertical axis."],
 ana: ["زي ما تحط طول الطفل وجنبه وزنه في نفس السنة: النقط بتتراص في اتجاه، لكن الاتجاه لوحده مش دليل إن واحد سبب التاني.",
       "Like plotting a child's height against weight in the same year: the dots line up in a direction, but the direction alone does not prove one caused the other."],
 where: ["CO2 من ملف معمل المراقبة الجوية، والحرارة من سلسلة NCEI. البرنامج بيستخدم السنوات الموجودة في الاثنين فقط.",
         "CO2 from the Global Monitoring Laboratory file, temperature from the NCEI series. The app uses only the years present in both."],
 why: ["بيوضح العلاقة اللي كل التقارير بتتكلم عنها بالأرقام، ويوريك كمان إن العلاقة مش خط مستقيم بالظبط.",
       "It shows the relationship every report talks about, in numbers, and also shows that it is not an exact straight line."]
},
"chart:provbar": {
 what: ["شريط واحد مقسوم بنسبة عدد صفوف الكتالوج اللي بتذكر كل سحابة عامة.",
        "One bar split by the share of catalogue rows that name each public cloud."],
 ana: ["زي ما تعد كام منتج في السوبر ماركت مكتوب عليه «متوفر في فرعين» وكام «في فرع واحد».",
       "Like counting how many products in a shop say “available in two branches” and how many say “one branch”."],
 where: ["من نفس جدول الكتالوج على الصفحة دي؛ الصف اللي بيذكر أكتر من سحابة بيتحسب في كل واحدة منها، فمجموع النسب ممكن يزيد على 100%.",
         "From the catalogue table on this page; a row that names more than one cloud is counted in each, so the shares can add up to more than 100%."],
 why: ["بيقول لك فين تلاقي بيانات NOAA فعلياً، ولو سحابة واحدة وقعت إيه البديل.",
       "It tells you where NOAA data actually live, and what the alternative is if one cloud is unavailable."]
},
"table:coverage": {
 what: ["جدول بيقول لكل مؤشر: أول سنة، آخر سنة، عدد السنوات اللي فيها رقم، وعدد السنوات الناقصة في النص.",
        "A table that says, for each indicator: first year, last year, how many years carry a number, and how many years are missing in between."],
 ana: ["زي كشف حضور: مش بس الدرجات، لكن كام حصة اتسجلت وكام حصة فاضية.",
       "Like an attendance sheet: not only the marks, but how many sessions were recorded and how many are blank."],
 where: ["محسوب من الملف المخزّن نفسه، مؤشر بمؤشر، لمحطة القاهرة.",
         "Computed from the stored file itself, indicator by indicator, for Cairo."],
 why: ["عشان تعرف قبل ما تبني على مؤشر: بياناته كاملة ولا فيها فراغات؟ المؤشرات اللي فيها فراغات كبيرة ماينفعش ترسم عليها خط سنة بسنة.",
       "So you know before relying on an indicator whether its data is complete or has holes. Indicators with big holes are not suitable for a year-by-year line."]
},
"table:series": {
 what: ["كل صف سنة، وكل عمود محطة، والخلية فيها الرقم أو «—» لو مفيش سنة كاملة.",
        "Each row is a year, each column a station, and each cell holds the number or a dash when no complete year exists."],
 ana: ["زي جدول مباريات: التقاطع بين الفريق والسنة بيقول النتيجة، ولو الماتش ماتلعبش بتلاقي شرطة.",
       "Like a fixture table: the crossing of team and year gives the result, and a match that was not played leaves a dash."],
 where: ["الملفات المخزّنة، بقواعد الاكتمال المكتوبة في صفحة المصادر.",
         "The stored files, under the completeness rules written on the sources screen."],
 why: ["بيوريك الفراغات قبل ما تقرا الأرقام، فتعرف أي جزء من الجدول دليل وأي جزء مش موجود.",
       "It shows the gaps before you read the numbers, so you know which part of the table is evidence and which is absent."]
},
"table:catalog": {
 what: ["كل صف مجموعة بيانات كما تسميها NOAA، والجهة المنتجة، والسحابة المستضيفة، والرابط الرسمي.",
        "Each row is a dataset as NOAA names it, with the producing line office, the hosting cloud, and the official link."],
 ana: ["زي فهرس بأسماء الكتب وأرقام الرفوف: بتعرف الكتاب موجود فين قبل ما تروح.",
       "Like an index of book titles and shelf numbers: you learn where the book is before you go."],
 where: ["صفحة كتالوج NODD، مسحوبة في التاريخ المكتوب فوق الجدول. الترتيب زي ما هو في الصفحة.",
         "The NODD catalogue page, downloaded on the date printed above the table. The order follows the page."],
 why: ["عشان تلاقي بسرعة أي مجموعة بيانات محتاجها، وتشوف إذا كانت متاحة على السحابة اللي بتستخدمها.",
       "So you can quickly find the dataset you need, and see whether it is available on the cloud you use."]
},
"table:stations": {
 what: ["قائمة المحطات: المدينة، الدولة، كود المحطة عند NOAA، إحداثياتها، وأول وآخر سنة فيها بيانات كاملة.",
        "The station list: city, country, NOAA station code, coordinates, and the first and last year with complete data."],
 ana: ["زي بطاقة هوية لكل محطة: اسمها، مكانها بالظبط، ورقمها اللي تناديها بيه في أرشيف NOAA.",
       "Like an identity card for each station: its name, its exact place, and the number to call it by in NOAA's archive."],
 where: ["من ملف بيانات المحطات الرسمي ghcnd-stations.txt لملفات GHCN-Daily، ومن بيانات GSOD للقاهرة.",
         "From the official ghcnd-stations.txt station metadata for the GHCN-Daily files, and from the GSOD data for Cairo."],
 why: ["المحطة مش المدينة: الرقم بيخص مكان واحد بإحداثياته، وممكن يكون مطاراً أو محطة في وسط البلد. ده اللي يخلي الأرقام قابلة للتتبع.",
       "A station is not a city: the number belongs to one place with coordinates, which may be an airport or a city-centre site. That is what makes the numbers traceable."]
},
"table:providers": {
 what: ["جدول بعدد صفوف الكتالوج لكل سحابة، ونسبة الصفوف اللي مابتذكرش أي سحابة معروفة.",
        "A table of catalogue rows per cloud, plus the share of rows that name no recognised cloud."],
 ana: ["زي ما تعد الأبواب في عمارة: كل باب بيقول هو على أنهي دور، وبعض الأبواب مكتوب عليها حاجة مش واضحة.",
       "Like counting doors in a building: each says which floor it is on, and a few carry a label that is not clear."],
 where: ["من نفس صفوف الكتالوج؛ التصنيف بيتم من رابط السحابة نفسه، مش من اسمها المكتوب.",
         "From the same catalogue rows; the classification comes from the cloud's own link, not from its printed name."],
 why: ["النسبة بتقول لك حجم الاعتماد على كل سحابة، والصفوف الغامضة بتقول لك إن الكتالوج نفسه محتاج تدقيق.",
       "The share shows how much depends on each cloud, and the unclear rows show that the catalogue itself needs checking."]
},
"table:extremes": {
 what: ["لكل محطة: أعلى حرارة يومية مسجلة وتاريخها، وأدنى حرارة يومية وتاريخها.",
        "For each station: the highest daily maximum on record with its date, and the lowest daily minimum with its date."],
 ana: ["زي الرقم القياسي في مسابقة: مش المتوسط، لكن أقصى ما وصل له أحد في يوم واحد.",
       "Like a competition record: not the average, but the furthest anyone reached on a single day."],
 where: ["من القيم اليومية نفسها في ملف المحطة، بلا أي تعديل، والتاريخ مكتوب مع الرقم.",
         "From the daily values in the station file itself, unadjusted, with the date written beside the number."],
 why: ["الرقم القياسي بيوريك أقصى اللي المدينة شافته، وده اللي بيحدد تصميم الشبكات والمباني، مش المتوسط.",
       "The record shows the worst the city has seen, and that is what sets the design of grids and buildings, not the average."]
},
"ctl:lang": {
 what: ["زر بيغيّر لغة العرض بين العربية والإنجليزية فوراً، بما في ذلك اتجاه الصفحة.",
        "A button that switches the display language between Arabic and English immediately, including the page direction."],
 ana: ["زي ما تلف ورقة مكتوبة بلغتين: نفس الأرقام، لكن اللي يقراها بيلفها على الجنب اللي يريحه.",
       "Like turning a page written in two languages: the same numbers, but the reader turns it to the side that suits them."],
 where: ["الاختيار بيتحفظ في المتصفح نفسه، فلو قفلت البرنامج وفتحته تاني بيفضل زي ما سيبته.",
         "The choice is stored in the browser itself, so if you close the app and open it again it stays as you left it."],
 why: ["عشان تقرا الأرقام بلغتك، وتقدر توري نفس الشاشة لحد بلغة تانية من غير ما تحوّل أي حاجة.",
       "So you read the numbers in your language, and can show the same screen to someone else in theirs without converting anything."]
},
"ctl:deflang": {
 what: ["قائمة بتحدد اللغة اللي البرنامج يفتح بيها في المرة الجاية.",
        "A list that sets the language the app opens with next time."],
 ana: ["زي ما تظبط لغة جهازك مرة واحدة، وبعدها كل شاشة تفتح بيها.",
       "Like setting your device language once, after which every screen opens in it."],
 where: ["محفوظة في المتصفح، ومش بتأثر على لغة اليوم الحالي إلا لما تختارها.",
         "Stored in the browser; it does not change the current language until you select it."],
 why: ["لو بتستخدم البرنامج مع حد بلغة تانية، تظبط الافتراضي مرة واحدة وتخلص.",
       "If you use the app with someone in another language, you set the default once and you are done."]
},
"ctl:station": {
 what: ["أزرار بتختار المحطات اللي تظهر في الرسم والجدول. القاهرة مقفولة دايماً عشان تفضل مرجع.",
        "Buttons that choose which stations appear in the chart and table. Cairo is always on so there is a fixed reference."],
 ana: ["زي ما تختار كام خط ترسمه على ورقة واحدة: كل ما زادت الخطوط، صعب تفرّق بينها.",
       "Like choosing how many lines to draw on one sheet: the more lines, the harder to tell them apart."],
 where: ["الأسماء من ملف المحطات، والأرقام من ملفاتها.",
         "The names come from the station metadata; the numbers from each station's file."],
 why: ["عشان تقارن اللي يهمك بس، من غير ما الرسم يبقى زحمة.",
       "So you compare only what matters to you, without the chart becoming crowded."]
},
"ctl:indicator": {
 what: ["قائمة بتختار المؤشر: متوسط الحرارة، أعلى حرارة، أيام الحرّ، الليالي الحارة، الصقيع، أو أيام المطر.",
        "A list that chooses the indicator: mean temperature, daily maximum, hot days, warm nights, frost, or rain days."],
 ana: ["زي ما تختار اللي بتقيسه: طول الطفل مش وزنه، وكل واحد بيتقاس بمسطرة مختلفة.",
       "Like choosing what you measure: a child's height is not their weight, and each is measured with a different ruler."],
 where: ["كل مؤشر محسوب من القيم اليومية بنفس القواعد المكتوبة في صفحة المصادر.",
         "Every indicator is computed from the daily values under the same rules written on the sources screen."],
 why: ["المتوسط بيخفي التطرف. لو عايز تعرف الحرّ زاد، لازم تبص على الأيام نفسها مش على المتوسط بس.",
       "An average hides extremes. To know whether heat increased you must look at the days themselves, not only at the mean."]
},
"ctl:yearrange": {
 what: ["قائمة بتحدد أول سنة تظهر في الرسم والجدول.",
        "A list that sets the first year shown in the chart and table."],
 ana: ["زي ما تزوّم على جزء من كشف طويل: نفس الكشف، لكن عينك على فترة واحدة.",
       "Like zooming into part of a long statement: the same statement, with your eye on one period."],
 where: ["البيانات نفسها مش بتتغير؛ التزويم بس بيحدد من فين تبدأ القراءة.",
         "The data do not change; the zoom only sets where reading starts."],
 why: ["فترات مختلفة بتدي إجابات مختلفة، والمهم تعرف إنت بصيت على أنهي فترة.",
       "Different periods give different answers, and what matters is knowing which period you looked at."]
},
"ctl:sim-indicator": {
 what: ["قائمة بتختار أي مؤشر حرارة تسقطه: المتوسط، أو متوسط أعلى حرارة يومية، أو متوسط أدنى حرارة يومية.",
        "A list that chooses which temperature indicator to project: the mean, the mean daily maximum, or the mean daily minimum."],
 ana: ["زي ما تختار تقيس الضهر ولا الليل: الاتنين حرارة، لكن كل واحد بيتحرك بشكل مختلف.",
       "Like choosing to measure noon or night: both are temperature, but each moves differently."],
 where: ["من ملف المحطة المخزّن، وكل مؤشر له سنواته المكتملة.",
         "From the stored station file, and each indicator has its own complete years."],
 why: ["النهار والليل مش بيتغيروا بنفس السرعة، والتسليط على واحد بس ممكن يخفي نص الصورة.",
       "Day and night do not change at the same speed, and focusing on one alone can hide half the picture."]
},
"ctl:sim-rate": {
 what: ["رقم بتكتبه: معدل التغير في السنة، بالدرجات المئوية لكل عقد (أو نسبة لكل عقد للمؤشرات اللي مش درجات).",
        "A number you type: the rate of change per decade, in degrees Celsius (or per cent per decade for non-temperature indicators)."],
 ana: ["زي ما تحدد سرعة عربية قبل ما تحسب هي توصل فين بعد ساعة.",
       "Like setting a car's speed before working out where it gets in an hour."],
 where: ["الرقم من اختيارك، مش من NOAA. البرنامج بيحسب بيه بس.",
         "The number is your choice, not NOAA's. The app only computes with it."],
 why: ["عشان تجرّب سيناريوهات: لو المعدل اللي اتقاس في العشرين سنة الأخيرة استمر، ولو النص، ولو الصفر.",
       "So you can try scenarios: the rate measured over the last twenty years continuing, halving, or stopping."]
},
"ctl:sim-horizon": {
 what: ["قائمة بتحدد آخر سنة في الإسقاط.",
        "A list that sets the last year of the projection."],
 ana: ["زي ما تحدد إنت عايز تشوف فين بعد كام سنة.",
       "Like choosing how many years ahead you want to look."],
 where: ["اختيار منك؛ الحساب بيبدأ من آخر رقم مقاس.",
         "Your choice; the calculation starts from the last measured value."],
 why: ["كل ما الأفق بعيد، الخطأ في المعدل يتضاعف. الأفق القصير أصدق.",
       "The further the horizon, the more the error in the rate compounds. A short horizon is more honest."]
},
"ctl:sim-station": {
 what: ["قائمة بتختار المحطة اللي تتوقع لها.",
        "A list that chooses the station being projected."],
 ana: ["زي ما تختار أنهي مدينة تحسب لها، لأن لكل مدينة معدلها.",
       "Like choosing which city to compute for, because each city has its own rate."],
 where: ["من ملفات المحطات المخزّنة.",
         "From the stored station files."],
 why: ["معدل القاهرة مش معدل أسوان. الخلط بينهم بيدي رقم مش صحيح لأي مدينة.",
       "Cairo's rate is not Aswan's. Mixing them gives a number that is right for neither city."]
},
"ctl:sim-mode": {
 what: ["قائمة بتختار نوع المحاكاة: معدل درجة لمحطة، معدل أيام حرّ، مسار الكربون، أو حرارة الأرض.",
        "A list that chooses the simulation type: a station's degree rate, a hot-day rate, the carbon path, or global temperature."],
 ana: ["زي ما تختار أنهي عداد تحسب عليه: عداد كهرباء البيت ولا عداد الشارع. كل واحد له معدله ووحدته.",
       "Like choosing which meter to read: the house meter or the street meter. Each has its own rate and unit."],
 where: ["الأنواع الأربعة محسوبة من اللقطة المخزّنة: محطات NOAA، وسلسلة الكربون من مونا لوا، وسلسلة حرارة الأرض من NCEI.",
         "All four types are computed from the stored snapshot: NOAA stations, the Mauna Loa carbon series, and the NCEI global temperature series."],
 why: ["لأن سؤال «إمتى» بيتغير بحسب اللي بتحسبه: سنة وصول حرارة محطة مش سنة وصول الكربون، والاثنان مش من نفس المصدر.",
       "Because the “when” changes with what you compute: the year a station's temperature reaches a level is not the year carbon does, and the two do not come from the same source."]
},
"ctl:sim-target": {
 what: ["رقم بتكتبه: القيمة اللي عايز تعرف إمتى توصلها. البرنامج بيحسب السنة بالحساب العكسي.",
        "A number you type: the value you want to know the arrival year for. The app computes the year by reverse calculation."],
 ana: ["زي ما تحدد مبلغ معين وتسال إمتى توصله بنفس معدل التوفير الشهري.",
       "Like setting a sum and asking when you reach it at your current monthly saving rate."],
 where: ["الهدف من اختيارك. البرنامج بيستخدم آخر قيمة مقاسة والمعدل اللي كتبته، ومش بيفترض هدفاً من عنده.",
         "The target is your choice. The app uses the last measured value and the rate you typed, and assumes no target of its own."],
 why: ["الحساب العكسي بيحوّل المعدل إلى تاريخ يفهمه الناس، وده أنفع في النقاش من رقم معدل مجرد.",
       "The reverse calculation turns a rate into a date people understand, which is more useful in a discussion than a bare rate."]
},
"ctl:catfilter": {
 what: ["قوائم بتفلتر الكتالوج بالجهة المنتجة أو بالسحابة المستضيفة.",
        "Lists that filter the catalogue by producing line office or by hosting cloud."],
 ana: ["زي ما تفلتر كتب المكتبة بالمؤلف أو بالناشر.",
       "Like filtering a library by author or publisher."],
 where: ["من نفس صفوف الكتالوج المسحوبة من صفحة NOAA.",
         "From the same catalogue rows downloaded from NOAA's page."],
 why: ["عشان توصل لبيانات وكالة معينة أو بيانات على سحابة معينة في ثانية.",
       "So you reach one agency's data, or one cloud's data, in a second."]
},
"ctl:catsearch": {
 what: ["مربع بحث بيدوّر في أسماء مجموعات البيانات.",
        "A search box that looks through dataset names."],
 ana: ["زي بحث في الفهرس: تكتب كلمة، تلاقي كل الرفوف اللي فيها الكتاب ده.",
       "Like searching an index: you type a word and find every shelf holding that title."],
 where: ["البحث في الأسماء بس، مش في محتوى البيانات.",
         "The search covers names only, not the contents of the data."],
 why: ["أسرع من التمرير في مئات الصفوف.",
       "Faster than scrolling through hundreds of rows."]
},
"ctl:export": {
 what: ["زر بينزّل الجدول اللي على الشاشة كملف CSV يفتح في Excel.",
        "A button that downloads the table on screen as a CSV file that opens in Excel."],
 ana: ["زي ما تصوّر الجدول من الشاشة، لكن بصيغة تقدر تحسب عليها.",
       "Like photographing the table on screen, but in a form you can compute with."],
 where: ["نفس الأرقام المعروضة، بلا أي إضافة.",
         "The same numbers shown, with nothing added."],
 why: ["عشان تعمل حسابك بنفسك على الأرقام اللي شفتها.",
       "So you can do your own arithmetic on the numbers you saw."]
},
"ctl:anasearch": {
 what: ["مربع بحث بيدوّر في عناوين التحليلات وأرقامها.",
        "A search box that looks through analysis titles and numbers."],
 ana: ["زي ما تدوّر على فصل في كتاب برقمه أو بكلمة في عنوانه.",
       "Like finding a chapter by its number or a word in its title."],
 where: ["العناوين والأرقام فقط.",
         "Titles and numbers only."],
 why: ["مع 50 تحليلاً، الوصول السريع أهم من الترتيب.",
       "With 50 analyses, quick access matters more than order."]
},
"ctl:tabs": {
 what: ["شريط الأقسام: نظرة عامة، الكتالوج، السلاسل، المقارنة، المحاكاة، التحليلات، المصادر.",
        "The section bar: overview, catalogue, series, comparison, simulation, analyses, sources."],
 ana: ["زي أدراج مكتب: كل درج فيه نوع ورقة واحد.",
       "Like desk drawers: each holds one kind of paper."],
 where: ["كل قسم بيقرا من نفس اللقطة المخزّنة.",
         "Every section reads from the same stored snapshot."],
 why: ["عشان تروح لللي محتاجه من غير تمرير طويل.",
       "So you reach what you need without long scrolling."]
}
};

/* ---------- شرح كل مؤشر ---------- */
var INDEX = {};
INDEX.TMEAN = {
 what: ["متوسط حرارة السنة في محطة معينة: متوسط أعلى حرارة يومية ومتوسط أدنى حرارة يومية، مقسومين على اثنين. الرقم لمكان واحد، ومش متوسط الدولة.",
        "A station's annual mean temperature: the annual mean daily maximum and the annual mean daily minimum, averaged. It is one place, not a national average."],
 ana: ["زي ما تحسب متوسط حرارة أوضة بالنهار والليل: رقم واحد بيوصف الأوضة، ومش بيوصف البيت كله.",
       "Like averaging a room's temperature by day and by night: one number describes that room, not the whole house."],
 where: ["قيم يومية من ملف المحطة في GHCN-Daily (أو GSOD للقاهرة). الشهر لازم يكون فيه 20 يوماً صالحاً على الأقل، والسنة 10 شهور على الأقل.",
         "Daily values from the station's GHCN-Daily file (GSOD for Cairo). A month needs at least 20 valid days and a year at least 10 valid months."],
 why: ["أقصر مؤشر يلخص المناخ، والاتجاه فيه هو اللي بيتقارن بين المدن والعقود.",
       "The shortest summary of climate; its trend is what gets compared across cities and decades."]
};
INDEX.TMAXM = {
 what: ["متوسط أعلى حرارة يومية في السنة: لو خدت أعلى رقم كل يوم وجمعتهم وقسمتهم على عدد الأيام.",
        "The annual mean daily maximum: take the highest reading of every day, add them and divide by the number of days."],
 ana: ["زي ما تحسب أعلى درجة وصلت لها العربية كل يوم في السنة وتطلع المتوسط: بيوصف الضهر، مش الليل.",
       "Like averaging the highest engine temperature reached each day of the year: it describes noon, not midnight."],
 where: ["من عمود TMAX في ملف المحطة، بعد استبعاد أي قيمة عليها علم جودة.",
         "From the TMAX column in the station file, after excluding any value carrying a quality flag."],
 why: ["النهار هو اللي بيتعب الناس والشبكات في الصيف، والمؤشر ده بيقيسه مباشرة.",
       "Daytime heat is what strains people and power grids in summer, and this indicator measures it directly."]
};
INDEX.TMINM = {
 what: ["متوسط أدنى حرارة يومية في السنة: أبرد لحظة في كل يوم، متوسطة على السنة.",
        "The annual mean daily minimum: the coldest moment of each day, averaged over the year."],
 ana: ["زي ما تقيس درجة الأوضة قبل ما تصحى: ده أبرد وقت، وهو اللي بيحدد إذا كان اليوم اتبرد ولا لأ.",
       "Like measuring the room before you wake: the coldest hour, the one that decides whether the night brought relief."],
 where: ["من عمود TMIN في ملف المحطة بنفس قواعد الاكتمال.",
         "From the TMIN column of the station file under the same completeness rules."],
 why: ["الليالي الباردة بترتاح فيها المدينة، ولما الليل مايبردش، الجسم والشبكة مايرتاحوش.",
       "Cool nights let a city recover; when nights stop cooling, bodies and grids do not recover."]
};
INDEX.DTR = {
 what: ["الفرق بين متوسط أعلى حرارة ومتوسط أدنى حرارة في السنة: قد إيه اليوم بيتغير بين الضهر والليل.",
        "The gap between the annual mean daily maximum and minimum: how much a day swings between noon and night."],
 ana: ["زي الفرق بين لبس الضهر ولبس الليل في نفس اليوم: الفرق بيقول الجو صحراوي ولا بحري ورطب.",
       "Like the difference between what you wear at noon and at night on the same day: the gap tells you desert air from humid sea air."],
 where: ["محسوب من المؤشرين اللي فوقه، في نفس السنة، ومابيتحسبش لو واحد منهم ناقص.",
         "Computed from the two indicators above in the same year, and not computed when either is missing."],
 why: ["المدى بيضيق في المدن اللي بتكبر وفي الجو اللي بيزيد رطوبة، واتساعه أو ضيقه إشارة على تغير في نوع الهواء مش بس حرارته.",
       "The range narrows in growing cities and in more humid air; its widening or narrowing signals a change in the kind of air, not only its heat."]
};
INDEX.TSUM = {
 what: ["متوسط حرارة الصيف: يونيو ويوليو وأغسطس، متوسطة مع بعض.",
        "The summer mean: June, July and August averaged together."],
 ana: ["زي ما تحسب متوسط حرارة شهر المصيف كله، مش أحر يوم فيه.",
       "Like averaging a whole summer month, not its hottest day."],
 where: ["من الشهور الثلاثة في ملف المحطة، وبيتطلب الثلاثة معاً وإلا يبقى فراغ.",
         "From the three months in the station file, requiring all three or leaving a gap."],
 why: ["الصيف هو الموسم اللي بيحدد استهلاك الكهرباء والمياه، والاتجاه فيه بيوضح لو الحمل بيكبر.",
       "Summer sets electricity and water demand; its trend shows whether the load is growing."]
};
INDEX.TWIN = {
 what: ["متوسط حرارة الشتاء: ديسمبر ويناير وفبراير، منسوبة لسنة يناير.",
        "The winter mean: December, January and February, labelled by the year of January."],
 ana: ["زي ما تحسب شتاء واحد كامل من أول ديسمبر لآخر فبراير، وتحطه في خانة السنة اللي في نصه.",
       "Like averaging one whole winter from December to February and filing it under the year in its middle."],
 where: ["من الشهور الثلاثة في ملف المحطة؛ ديسمبر من السنة السابقة ويناير وفبراير من السنة نفسها.",
         "From the three months in the station file: December of the previous year with January and February of the labelled year."],
 why: ["الشتاء بيكشف التغير في النصف البارد من السنة، وده اللي بيحدد احتياج التدفئة والمحاصيل الشتوية.",
       "Winter reveals change in the cold half of the year, which sets heating needs and winter crops."]
};
INDEX.HOT35 = {
 what: ["عدد الأيام في السنة اللي وصلت فيها أعلى حرارة إلى 35 درجة أو أكثر.",
        "The number of days in the year whose maximum reached 35 °C or more."],
 ana: ["زي ما تعد كام يوم في السنة لبست فيه أقل ملابس ولم تقدر تقف في الشمس.",
       "Like counting how many days a year you wore the lightest clothes and still could not stand in the sun."],
 where: ["من القيم اليومية في ملف المحطة. السنة لازم يكون فيها 300 يوم صالح على الأقل، وإلا يبقى العدد غير منشور.",
         "From the station's daily values. The year needs at least 300 valid days, otherwise the count is not published."],
 why: ["الأيام دي هي اللي بترفع الوفيات في الموجات الحارة وتضغط على الشبكة، ومتوسط الحرارة السنوي بيخفيها.",
       "These days drive heat-wave deaths and strain the grid, and the annual mean hides them."]
};
INDEX.HOT40 = {
 what: ["عدد الأيام في السنة اللي وصلت فيها أعلى حرارة إلى 40 درجة أو أكثر.",
        "The number of days in the year whose maximum reached 40 °C or more."],
 ana: ["زي ما تعد الأيام اللي ماقدرتش تفتح فيها الشباك من الحرّ.",
       "Like counting the days you could not open the window because of the heat."],
 where: ["من القيم اليومية، بنفس شرط الـ300 يوم.",
         "From the daily values, under the same 300-day condition."],
 why: ["40 درجة حدّ بتتغير عنده سلوك الناس والأجهزة؛ عدد الأيام فوقه أهم من أعلى رقم وصله يوم واحد.",
       "Forty degrees is a threshold where behaviour and equipment change; the count above it matters more than a single day's peak."]
};
INDEX.TROP20 = {
 what: ["عدد الليالي في السنة اللي ما نزلتش فيها أدنى حرارة عن 20 درجة.",
        "The number of nights in the year whose minimum did not fall below 20 °C."],
 ana: ["زي الليالي اللي تنام فيها من غير مروحة ولا غطا، والصباح بيدخل سخن.",
       "Like nights you sleep without a fan or a sheet and the morning arrives already warm."],
 where: ["من عمود TMIN اليومي، بشرط 300 يوم صالح.",
         "From the daily TMIN column, requiring 300 valid days."],
 why: ["الليل اللي مايبردش بيمنع الجسم والمباني من التخلص من حرارة النهار، والخطر بيزيد حتى لو النهار نفسه مااتغيرش.",
       "A night that does not cool stops bodies and buildings shedding the day's heat, and risk rises even if the daytime itself did not change."]
};
INDEX.TROP25 = {
 what: ["عدد الليالي في السنة اللي ما نزلتش فيها أدنى حرارة عن 25 درجة.",
        "The number of nights in the year whose minimum did not fall below 25 °C."],
 ana: ["زي الليالي اللي تفضل فيها الأوضة سخنة لحد الفجر مهما فتحت الشباك.",
       "Like nights when the room stays hot until dawn no matter how wide the window is open."],
 where: ["من عمود TMIN اليومي، بشرط 300 يوم صالح.",
         "From the daily TMIN column, requiring 300 valid days."],
 why: ["الليالي دي هي الأثقل على كبار السن وأصحاب القلب، وهي أول حاجة بتزيد في المدن اللي بتسخن.",
       "These are the hardest nights for older people and people with heart conditions, and they are among the first things to rise in a warming city."]
};
INDEX.FROST = {
 what: ["عدد الأيام في السنة اللي نزلت فيها أدنى حرارة إلى صفر أو أقل.",
        "The number of days in the year whose minimum fell to 0 °C or below."],
 ana: ["زي الأيام اللي بتلاقي فيها مية الحنفية متجمدة في الفجر.",
       "Like mornings you find the tap water frozen at dawn."],
 where: ["من عمود TMIN اليومي، بشرط 300 يوم صالح.",
         "From the daily TMIN column, requiring 300 valid days."],
 why: ["الصقيع بيقتل المحاصيل ويحدد مواعيد الزراعة، وقلة أيامه بتغيّر خريطة الزراعة في المنطقة.",
       "Frost kills crops and sets planting dates, and fewer frost days redraw the region's farming map."]
};
INDEX.RAIN1 = {
 what: ["عدد الأيام في السنة اللي نزل فيها مطر مقداره 1 مم أو أكثر، من الأيام اللي المحطة سجلتها.",
        "The number of days in the year with 1 mm of rain or more, among the days the station recorded."],
 ana: ["زي ما تعد كام يوم في السنة فتحت فيه الشمسية فعلاً.",
       "Like counting how many days in a year you actually opened the umbrella."],
 where: ["من عمود PRCP. السنة لازم يكون فيها 300 يوم مسجل على الأقل؛ كتير من محطات المنطقة مابتسجلش الأيام الجافة، فالمجموع السنوي للمطر مش منشور هنا، والعدد هو اللي بينشر.",
         "From the PRCP column. The year needs at least 300 recorded days; many stations in the region do not record dry days, so annual rainfall totals are not published here, and this count is."],
 why: ["عدد الأيام الممطرة بيوصف نظام المطر أحسن من مجموع سنوي مبني على أيام ناقصة، وهو اللي بيفرق في الزراعة والسيول.",
       "Rain-day counts describe a rainfall regime better than an annual total built on missing days, and they are what matters for farming and flash floods."]
};
INDEX.RAIN10 = {
 what: ["عدد الأيام في السنة اللي نزل فيها مطر مقداره 10 مم أو أكثر.",
        "The number of days in the year with 10 mm of rain or more."],
 ana: ["زي ما تعد الأيام اللي المطر فيها كان بيبل الشارع مش بس يبل التراب.",
       "Like counting the days the rain soaked the street, not just the dust."],
 where: ["من عمود PRCP، بنفس شرط الـ300 يوم.",
         "From the PRCP column, under the same 300-day condition."],
 why: ["الأمطار الغزيرة هي اللي بتعمل سيول وتقفل طرق، وقلة عددها مع زيادة شدتها حاجة ممكن تحصل مع بعض.",
       "Heavy rain is what causes flash floods and closed roads, and fewer such days with greater intensity can happen at the same time."]
};

/* ---------- شرح كل محطة ---------- */
var SEX = {};
function stEx(sid, what, ana, why) {
  var s = ST[sid];
  SEX[sid] = {
    what: what,
    ana: ana,
    where: ["محطة " + s.name + "، كود " + sid + "، عند " + s.lat.toFixed(2) + "° شمالاً و" + Math.abs(s.lon).toFixed(2) + "° " + (s.lon < 0 ? "غرباً" : "شرقاً") + "، ارتفاع " + fmt(s.elev, 0) + " متر. البيانات من " + (s.ds === "gsod" ? "GSOD" : "GHCN-Daily") + " التابع لـ NOAA.",
            "Station " + s.name + ", code " + sid + ", at " + s.lat.toFixed(2) + "°N " + Math.abs(s.lon).toFixed(2) + "°" + (s.lon < 0 ? "W" : "E") + ", elevation " + fmt(s.elev, 0) + " m. Data from NOAA " + (s.ds === "gsod" ? "GSOD" : "GHCN-Daily") + "."],
    why: why
  };
}
stEx("62366099999",
  ["محطة مطار القاهرة: أطول سجل حديث في مصر داخل اللقطة، من 1944 لـ 2025 مع فراغات. القيم يومية، وبتتقاس في المطار، مش في وسط البلد.",
   "Cairo airport station: the longest modern record for Egypt in this snapshot, 1944 to 2025 with gaps. The values are daily and measured at the airport, not in the city centre."],
  ["زي ما تقيس حرارة حي كامل من سطح عمارة واحدة: الرقم صحيح للمكان ده، وممكن يختلف درجة أو درجتين عن الشارع اللي إنت فيه.",
   "Like taking a whole district's temperature from one rooftop: the number is right for that spot and may differ by a degree or two from the street you are on."],
  ["لأنها العاصمة وفيها أكبر عدد سكان، وأي رقم عنها بيتنقل بسرعة. بس لازم تعرف إنه رقم المطار."]);
stEx("EGM00062318",
  ["محطة الإسكندرية الدولية على الساحل: سجل من 1957 لـ 2023، لكن تغطية أدنى حرارة ضعيفة، فسنوات المتوسط السنوي قليلة (11 سنة كاملة).",
   "Alexandria international station on the coast: a record from 1957 to 2023, but its minimum-temperature coverage is weak, so complete annual means are few (11 years)."],
  ["زي ما يكون عندك دفتر مذكرات فيه صفحات كتير ناقصة: اللي مكتوب صحيح، بس مش كل يوم.",
   "Like a diary with many pages missing: what is written is correct, but not every day."],
  ["الساحل بيتصرف غير الداخل، ومقارنة الإسكندرية بالقاهرة وأسوان هي اللي بتوضح الفرق. وقلة السنوات الكاملة معناها إن أي اتجاه عنها يُقرأ بحذر."]);
stEx("EG000062414",
  ["محطة أسوان في الجنوب: من 1957 لـ 2025، وأحر مكان في اللقطة. متوسطها السنوي حوالي 28 درجة.",
   "Aswan station in the south: 1957 to 2025, the hottest place in the snapshot. Its annual mean is around 28 °C."],
  ["زي ما تحط ميزان حرارة في أحر غرفة في البيت: الرقم بيوصف أقصى اللي البيت بيوصله.",
   "Like putting a thermometer in the hottest room in the house: the number describes the extreme the house reaches."],
  ["أسوان هي المرجع اللي بيبين إذا كان الدفء في مصر جاي من الجنوب ولا من المدن الكبيرة."]);
stEx("EGM00062387",
  ["محطة المنيا في وسط الصعيد: من 1957 لـ 2025، بين القاهرة وأسوان، بعيدة عن البحر.",
   "Minya station in middle Egypt: 1957 to 2025, between Cairo and Aswan, far from the sea."],
  ["زي نقطة في نص المسافة بين مدينتين: بتوريك إذا كان التغير متدرج ولا بيقفز.",
   "Like a point halfway between two cities: it shows whether the change is gradual or jumps."],
  ["وجود محطة في النص بيفرق بين «الجنوب أسخن» و«الشمال بيسخن أسرع»، وده فرق مهم في التخطيط."]);
stEx("SA000041024",
  ["محطة جدة في السعودية: من 1978 لـ 2025 على ساحل البحر الأحمر، ورطوبتها عالية.",
   "Jeddah station in Saudi Arabia: 1978 to 2025 on the Red Sea coast, with high humidity."],
  ["زي جو مصيف رطب: الحرارة نفسها، لكن الجسم بيحسها أعلى لأن العرق ماينشفش.",
   "Like humid holiday weather: the same temperature, but the body feels it higher because sweat does not evaporate."],
  ["جدة بتوضح إن الحرارة لوحدها مش كل الحكاية؛ الرطوبة هي اللي بتحدد قد إيه الليالي بتتعب."]);
stEx("MOM00060155",
  ["محطة الدار البيضاء (أنفا) في المغرب: من 1957 لـ 2025 على المحيط الأطلسي، ومناخها معتدل ورطب.",
   "Casablanca (Anfa) station in Morocco: 1957 to 2025 on the Atlantic, with a mild humid climate."],
  ["زي مدينة على البحر في الشتاء: البرّ بيسخن ويبرد أسرع من المية، فالبحر بيلطّف الجو.",
   "Like a seaside town in winter: land heats and cools faster than water, so the sea softens the air."],
  ["أقصى غرب المنطقة، وبتمثل الساحل الأطلسي في المقارنة."]);
stEx("JOM00040265",
  ["محطة الملك حسين قرب إربد في شمال الأردن: من 1959 لـ 2025، داخلية ومرتفعة.",
   "King Hussein station near Irbid in northern Jordan: 1959 to 2025, inland and elevated."],
  ["زي مدينة على جبل: بتبرد بالليل أكتر من المدينة اللي تحت، وبتشوف صقيع أكتر.",
   "Like a hill town: it cools more at night than the town below and sees more frost."],
  ["الأردن هو الجار الشمالي الشرقي، ومقارنته بمصر بتوضح أثر الارتفاع والبعد عن البحر."]);
stEx("TUM00017300",
  ["محطة أنطاليا على الساحل التركي المتوسطي: من 1963 لـ 2025، رطبة ومعتدلة شتاءً.",
   "Antalya station on Türkiye's Mediterranean coast: 1963 to 2025, humid with mild winters."],
  ["زي جو البحر المتوسط: صيف جاف وحار، وشتاء مطر وبرودة خفيفة.",
   "Like Mediterranean weather: a dry hot summer and a wet, mildly cold winter."],
  ["أقرب مناخ لساحل مصر الشمالي، فمقارنتها بالإسكندرية بتفصل بين أثر خط العرض وأثر المحلية."]);
stEx("SFM00068816",
  ["محطة كيب تاون في جنوب أفريقيا: من 1981 لـ 2025، في نصف الكرة الجنوبي، فالصيف هناك في ديسمبر.",
   "Cape Town station in South Africa: 1981 to 2025, in the southern hemisphere, where summer falls in December."],
  ["زي ما تلاقي التقويم مقلوب: نفس الشهور، لكن الفصول معكوسة.",
   "Like finding the calendar upside down: the same months, but the seasons reversed."],
  ["وجودها في المقارنة بيختبر إذا كان الدفء عالمياً ولا إقليمياً، لأن فصلها معاكس لفصلنا."]);
stEx("TSM00060715",
  ["محطة تونس (قرطاج): من 1957 لـ 2025 على الساحل، وسجل المطر فيها من أكمل السجلات في اللقطة.",
   "Tunis (Carthage) station: 1957 to 2025 on the coast, with one of the most complete rainfall records in the snapshot."],
  ["زي محطة مطر مظبوطة: بتسجل حتى الأيام اللي مافيهاش مطر، فتقدر تحسب المجموع بثقة.",
   "Like a well-kept rain gauge: it records even the dry days, so totals can be trusted."],
  ["تونس هي الجار الغربي، وسجلها المطري هو اللي يسمح بمقارنة عدد أيام المطر بثقة."]);
stEx("AG000060390",
  ["محطة الجزائر العاصمة: من 1940 لـ 2002، أطول سجل في اللقطة بعد القاهرة (60 سنة كاملة).",
   "Algiers station: 1940 to 2002, the longest record in the snapshot after Cairo (60 complete years)."],
  ["زي أرشيف قديم كامل: ممكن تعتمد عليه في الاتجاه طويل المدى، بس مابيوصلش لليوم.",
   "Like a complete old archive: reliable for the long trend, but it does not reach today."],
  ["طول السجل بيقلل ضوضاء السنوات الفردية، فاتجاهها أدق من اتجاه محطة عندها 15 سنة."]);
stEx("KU000405820",
  ["محطة مدينة الكويت: من 1958 لـ 2025، صحراوية ساحلية، من أحر مدن اللقطة صيفاً.",
   "Kuwait City station: 1958 to 2025, desert coast, among the hottest cities in the snapshot in summer."],
  ["زي جو الخليج: حرارة عالية ورطوبة عالية في نفس الوقت، والجسم بيحس الاتنين مع بعض.",
   "Like Gulf weather: high heat and high humidity at once, and the body feels both together."],
  ["بتوفر مقارنة مع القاهرة وأسوان في نفس النوع من الجو الحار الجاف، بس بتغطية أحدث."]);
stEx("AEM00041217",
  ["محطة أبوظبي: من 1983 لـ 2025، حديثة نسبياً (18 سنة متوسط سنوي كامل) لكن قريبة من الحاضر.",
   "Abu Dhabi station: 1983 to 2025, relatively recent (18 complete annual means) but close to the present."],
  ["زي ما يكون عندك مقياس جديد ركب من 20 سنة: دقيق، بس مايقولش حاجة عن الستينات.",
   "Like a gauge installed twenty years ago: accurate, but it says nothing about the 1960s."],
  ["بتمثل الخليج في المقارنة، وأي اتجاه عنها لازم يتقرأ على إنه قصير."]);
stEx("LYE00147744",
  ["محطة مطار طرابلس: من 1943 لـ 2014، ساحلية متوسطية، وسجلها بيتوقف عند 2014.",
   "Tripoli airport station: 1943 to 2014, Mediterranean coast, and its record stops in 2014."],
  ["زي جريدة وقفت عن الصدور: آخر عدد صحيح، لكن مافيهوش أخبار النهارده.",
   "Like a newspaper that stopped printing: the last issue is real, but it carries no news from today."],
  ["الجار الغربي لمصر على نفس البحر، ومقارنتها بالإسكندرية بتفصل الساحل عن الداخل، بس آخر رقم فيها قديم."]);

/*__EX_END__*/
