# بيانات NOAA المفتوحة — NOAA Open Data Dissemination

![لقطة من البرنامج / Screenshot](shots/overview-ar.png)

**أسئلة يجيبها:** أي المنتجات تُحدَّث فعلًا؟ وأيها أقدم مما يُعلن؟
**Questions it answers:** Which datasets are actually refreshed, and which are older than advertised?


مشروع بيانات مفتوحة لمصدر واحد: كتالوج **NOAA Open Data Dissemination (NODD)**،
<https://www.noaa.gov/nodd/datasets>. ملف HTML واحد يعمل بالنقر المزدوج، بدون إنترنت،
وبدون أي مكتبة خارجية.

A single-source open-data project for **NOAA Open Data Dissemination (NODD)**. One HTML
file, opened by double-click, fully offline, no external libraries.

---

## عربي

### التشغيل
افتح `NOAA-NODD.html` بنقرة مزدوجة في أي متصفح حديث. لا يحتاج إنترنت ولا تثبيت.

### الشاشات
1. **نظرة عامة** — أرقام القاهرة الرئيسية، وثاني أكسيد الكربون، وحرارة الأرض، وملخص الكتالوج.
2. **الكتالوج** — 204 صفاً بعد التنظيف، بفلترة حسب الجهة المنتجة والسحابة وبحث في الأسماء.
3. **السلاسل الزمنية** — أي مؤشر لأي مجموعة محطات، سنة بسنة، والفراغات ظاهرة.
4. **مقارنة المدن** — نفس المؤشر في 14 محطة، وشكل السنة (متوسط كل شهر).
5. **محاكاة** — أربع محاكاات: معدل درجة لمحطة، معدل أيام حرّ، مسار الكربون، وحرارة الأرض؛
   كل واحدة تفصل المقاس عن الإسقاط، وتطبع معادلتها بأرقامها، وتحسب عكسياً سنة الوصول إلى هدف.
6. **التحليلات** — **105 تحليلاً مرقّماً** في 7 أقسام، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته.
7. **المصادر والمنهج** — الترخيص، مسارات التنزيل الفعلية، قواعد الحساب، جدول المحطات، والتحقق.

كل شاشة وكل رسم وكل جدول وكل زر فيه **شرح مبسط** قابل للفتح: ما الذي يقيسه، مثال من الحياة،
من أين تأتي الأرقام، ولماذا يهم. العربية والإنجليزية كاملتان، والاتجاه RTL في العربية،
واللغة الافتراضية قابلة للضبط.

### أقسام التحليلات (105)
| القسم | العدد | ماذا يفعل |
|---|---|---|
| مصر أولاً | 1–20 | القاهرة وأسوان والمنيا والإسكندرية: الليل مقابل النهار، العتبات، طرفا السجل، كثافة السجل، المطر |
| المدن والمقارنة | 21–35 | ترتيب المدن، 40° مقابل 35°، الأرقام القياسية، المطر والغزارة، الصقيع، حداثة السجل، الانحراف عن تاريخ المحطة |
| المواسم والتطرف | 36–49 | سعة السنة، القمة والقاع، عدد الأشهر فوق المتوسط، فارق الصيف والشتاء، معدل كل موسم |
| عالمياً: الكربون والحرارة | 50–66 | الكربون من أين إلى أين، سرعة النمو بالعقد، أكبر زيادة، مضاعفة الكربون، حرارة الأرض بالنوافذ والعتبات، درجة لكل 100 جزء |
| جودة البيانات | 67–80 | السنوات الناقصة، التغطية لكل عنصر، السنوات التي سقطت من العدّادات، الهشاشة، هل السنوات الناقصة بتقرأ أسخن |
| الكتالوج نفسه | 81–96 | الأحجام والجهات والسحابات، التركيز، التكرار، النطاقات، الصفوف بدون رابط، المواضيع، نظافة الصفوف |
| التطرف والعتبات | 97–105 | نص السنة فوق 35°، تركيز أيام الحرّ، حساسية العدّاد للمتوسط، الليالي الحارة، كسر في سلسلة القاهرة، أول سنة تعبر 100 يوم |

### البيانات
| المجموعة | ما استُخدم منها | المسار |
|---|---|---|
| GHCN-Daily | 13 محطة (TMAX, TMIN, PRCP) | `https://noaa-ghcn-pds.s3.amazonaws.com/csv/by_station/{ID}.csv` |
| GSOD | مطار القاهرة (MAX, MIN) | `https://noaa-gsod-pds.s3.amazonaws.com/{YEAR}/62366099999.csv` |
| GML CO₂ | مونا لوا الشهري | `https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv` |
| NCEI Climate at a Glance | انحراف حرارة الأرض | `https://www.ncei.noaa.gov/access/monitoring/climate-at-a-glance/global/time-series/globe/land_ocean/12/12/1880-2025/data.csv` |
| كتالوج NODD | 204 صفاً بعد التنظيف | `https://www.noaa.gov/nodd/datasets` |

**الترخيص:** أعمال حكومية أمريكية في الملكية العامة. سياسة البيانات المفتوحة في NOAA/NCEI:
الوصول المفتوح بلا مقابل وبلا قيد على الاستخدام التجاري، إلا إذا كانت مجموعة بيانات معينة
تحمل ترخيصاً خاصاً أو شروط طرف ثالث. المجموعات المستخدمة هنا كلها من إنتاج NOAA.
المرجع: <https://www.ncei.noaa.gov/sites/default/files/2023-12/NCEI%20PD-10-2-02%20-%20Open%20Data%20Policy%20Signed.pdf>

### تنظيف الكتالوج (مشكلة بيانات حقيقية اكتُشفت وأُصلحت)
صفحة NODD تفصل اسم مجموعة البيانات عن روابط السحابة برمز «». المحلّل الأول حفظ الرمز داخل
36 اسماً، وترك 14 صفاً بلا اسم (الاسم كان قد وقع في خانة السحابة)، وعدّ 5 روابط «back to top»
وسطرين دعائيين كأنهم مجموعات بيانات. في هذه النسخة:
- 47 اسماً أُصلح (قصّ عند رمز الفصل أو استرجاع الاسم من خانة السحابة)،
- 5 صفوف تنقل + صف بلا اسم + سطر دعائي واحد أُزيلت،
- 205 → **204 صفاً** حقيقياً، والصفوف ذات السحابة المعروفة 144، وبدون رابط مصدر 37،
- التحليل 96 يعرض هذه الأرقام داخل التطبيق، والتحقق المستقل يعدّ صفوف السحابة من HTML بطريقة مختلفة: 144، مطابق.

### قواعد الحساب (ثابتة وموثّقة داخل التطبيق)
- قيمة يومية عليها علم جودة تُستبعد، ولا تُصحَّح.
- الشهر يدخل إذا فيه 20 يوماً صالحاً على الأقل للعنصر.
- المتوسط السنوي يحتاج 10 شهور داخلة: (متوسط أعلى حرارة + متوسط أدنى حرارة) ÷ 2.
- عدّادات الأيام (35°، 40°، ليالي 20° و25°، صقيع، مطر) تحتاج 300 يوم صالح في السنة.
- لا ملء للفراغات ولا استيفاء: السنة الغائبة تبقى «—».
- GSOD محوّل من الفهرنهايت والبوصة، والمتوسط محسوب من MAX وMIN لا من عمود TEMP.
- كل إسقاط في المحاكاة حساب على معدل يختاره المستخدم، ومكتوب عليه «إسقاط».

### التحقق
- `build/verify.py`: سكربت مستقل يعيد حساب **56 رقماً** من الملفات الخام بكود لا يشترك مع
  التطبيق، ويقارنها بما تطبعه الصفحة في متصفح حقيقي (Chrome headless). التحليلات تُوجد بعنوانها
  الإنجليزي لا برقمها، فإعادة الترقيم لا تخفي خطأً: **56/56 مطابقة**، الفرق صفر.
- اختبار ذاتي داخل الصفحة (`?selftest=1`): يفتح كل شاشة وكل زر وكل تحليل بكلتا اللغتين،
  **105/105 تحليلاً ظهر**، **4/4 أوضاع محاكاة**، وصفر أخطاء JavaScript.
- مراجعة بصرية لـ 20 صورة حقيقية من المتصفح في `screenshots/` (7 شاشات × لغتين + وضعا محاكاة).

### الملفات
```
NOAA-NODD.html          التطبيق (ملف واحد)
README.md               هذا الملف
LOG.md                  سجل البناء والقرارات والأخطاء التي اكتُشفت وأُصلحت
CODE-GUIDE.md           شرح الكود جزءاً جزءاً وكيفية إعادة البناء
screenshots/            20 صورة حقيقية
build/                  سكربتات البناء والتحقق والبيانات الوسيطة
build/noaa_data.json    اللقطة المخزّنة داخل التطبيق
build/fetch_raw.sh      تنزيل الملفات الخام كما نُزّلت بالضبط
```

---

## English

### Run it
Double-click `NOAA-NODD.html`. No internet, no install.

### Screens
Overview, Catalogue, Time series, City comparison, Simulation (four modes), 105 numbered
analyses in seven sections, Sources & method. Every screen, chart, table and control carries
a collapsed plain explanation (what it measures, an everyday analogy, where the numbers come
from, why it matters). Arabic and English are complete, RTL in Arabic, default language
configurable.

### What is inside
- 14 stations: Cairo (GSOD), Alexandria, Aswan, Minya (Egypt), Jeddah, Casablanca,
  Irbid area, Antalya, Cape Town, Tunis, Algiers, Kuwait City, Abu Dhabi, Tripoli.
- 13 indicators per station (annual means, maxima, minima, diurnal range, summer, winter,
  hot days ≥35 °C and ≥40 °C, nights ≥20 °C and ≥25 °C, frost, rain days ≥1 mm and ≥10 mm),
  plus CO₂ and global temperature.
- 204 catalogue rows after cleaning, with line office, cloud and link.
- 105 analyses: each prints its computed figures, its formula with the numbers substituted,
  its assumption and a conclusion drawn from the data. The seven sections cover Egypt,
  cities, seasons, carbon and global temperature, data quality, the catalogue itself, and
  thresholds/extremes.
- Four simulations: station degree rate, hot-day rate, carbon path, global temperature.
  Each separates measured from projected, prints its formula, and runs a reverse calculation
  for the year a target is reached.

### Licence
U.S. Government work, public domain. NOAA/NCEI open data policy: openly accessible, no fee,
no restriction on commercial use, unless a specific dataset carries its own licence or
third-party terms. Every dataset used here is a NOAA product.

### Verification
- `build/verify.py` recomputes **56 figures** from the raw files with code that shares nothing
  with the app and compares them with what the rendered page prints in headless Chrome:
  **56/56 matched**, zero difference. Analyses are located by English title, so renumbering
  cannot hide a mismatch.
- In-page self-test (`?selftest=1`): every screen, control, analysis and all four simulation
  modes in both languages, 105/105 analyses rendered, zero JavaScript errors.
- Visual review of 20 real browser screenshots in `screenshots/`.

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/NOAA-NODD.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/NOAA-NODD.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
