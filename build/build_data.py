# -*- coding: utf-8 -*-
"""Build the snapshot JSON for the NOAA NODD app from raw downloaded files."""
import csv, json, os, collections, datetime, statistics

HERE = os.path.dirname(os.path.abspath(__file__))

# ---------------- station table ----------------
STATIONS = [
 # id, dataset, city_ar, city_en, country_ar, country_en, cc
 ("62366099999", "gsod", "القاهرة", "Cairo", "مصر", "Egypt", "EG"),
 ("EGM00062318", "ghcn", "الإسكندرية", "Alexandria", "مصر", "Egypt", "EG"),
 ("EG000062414", "ghcn", "أسوان", "Aswan", "مصر", "Egypt", "EG"),
 ("EGM00062387", "ghcn", "المنيا", "Minya", "مصر", "Egypt", "EG"),
 ("SA000041024", "ghcn", "جدة", "Jeddah", "السعودية", "Saudi Arabia", "SA"),
 ("MOM00060155", "ghcn", "الدار البيضاء", "Casablanca", "المغرب", "Morocco", "MA"),
 ("JOM00040265", "ghcn", "منطقة إربد", "Irbid area", "الأردن", "Jordan", "JO"),
 ("TUM00017300", "ghcn", "أنطاليا", "Antalya", "تركيا", "Türkiye", "TR"),
 ("SFM00068816", "ghcn", "كيب تاون", "Cape Town", "جنوب أفريقيا", "South Africa", "ZA"),
 ("TSM00060715", "ghcn", "تونس", "Tunis", "تونس", "Tunisia", "TN"),
 ("AG000060390", "ghcn", "الجزائر العاصمة", "Algiers", "الجزائر", "Algeria", "DZ"),
 ("KU000405820", "ghcn", "مدينة الكويت", "Kuwait City", "الكويت", "Kuwait", "KW"),
 ("AEM00041217", "ghcn", "أبوظبي", "Abu Dhabi", "الإمارات", "United Arab Emirates", "AE"),
 ("LYE00147744", "ghcn", "طرابلس", "Tripoli", "ليبيا", "Libya", "LY"),
]
EXCLUDED = [("SU000062721", "الخرطوم", "Khartoum", "السودان", "Sudan")]

def station_meta():
    meta = {}
    for line in open(os.path.join(HERE, "st.txt"), encoding="utf-8"):
        sid = line[0:11]
        try:
            meta[sid] = {
                "lat": float(line[12:20]), "lon": float(line[21:30]),
                "elev": float(line[31:37]), "name": line[41:71].strip(),
                "wmo": line[80:85].strip(),
            }
        except ValueError:
            continue
    return meta
META = station_meta()
META["62366099999"] = {"lat": 30.1219, "lon": 31.4056, "elev": 116.4,
                       "name": "CAIRO INTL AIRPORT", "wmo": "62366"}

MONTH_DAYS = [31,28,31,30,31,30,31,31,30,31,30,31]
def is_leap(y): return (y%4==0 and y%100!=0) or y%400==0
def mdays(y,m): return 29 if (m==2 and is_leap(y)) else MONTH_DAYS[m-1]

# ---------------- read daily values ----------------
def read_ghcn(sid):
    """daily[(y,m,d)] = dict(tmax,tmin,prcp) in degC / mm; quality-flagged values dropped"""
    out = collections.defaultdict(dict)
    path = os.path.join(HERE, "gh", sid + ".csv")
    with open(path, newline="", encoding="utf-8") as f:
        for row in csv.reader(f):
            if len(row) < 4: continue
            el = row[2]
            if el not in ("TMAX","TMIN","PRCP"): continue
            q = row[5].strip() if len(row) > 5 else ""
            if q: continue                     # quality-flagged: excluded, not corrected
            try: v = int(row[3])
            except ValueError: continue
            d = row[1]
            y, m, dd = int(d[0:4]), int(d[4:6]), int(d[6:8])
            key = (y,m,dd)
            if el == "PRCP":
                if v == -9999: continue
                out[key]["prcp"] = v/10.0
            else:
                if v == -9999: continue
                out[key][el.lower()] = v/10.0
    return out

def read_gsod():
    """Cairo airport, one file per year. Fahrenheit -> Celsius, inches -> mm."""
    out = collections.defaultdict(dict)
    for y in range(1929, 2027):
        p = os.path.join(HERE, "gsod", "%d.csv" % y)
        if not os.path.exists(p): continue
        with open(p, newline="", encoding="utf-8") as f:
            r = csv.DictReader(f)
            if not r.fieldnames or "MAX" not in r.fieldnames: continue
            for row in r:
                try:
                    mx = float(row["MAX"]); mn = float(row["MIN"])
                except (TypeError, ValueError):
                    continue
                if mx >= 9999 or mn >= 9999: continue
                d = row["DATE"]
                yy, mm, dd = int(d[0:4]), int(d[5:7]), int(d[8:10])
                rec = {"tmax": (mx-32)*5/9, "tmin": (mn-32)*5/9}
                try:
                    pr = float(row["PRCP"])
                    if pr < 99: rec["prcp"] = pr*25.4
                except (TypeError, ValueError): pass
                out[(yy,mm,dd)] = rec
    return out

# ---------------- annual indicators ----------------
def annual(daily):
    """ind -> {year: value}. Completeness rules are fixed and documented in the app:
       a month counts when it has >=20 valid days for that element;
       an annual mean needs >=10 valid months;
       a count of threshold days needs >=300 valid days of that element in the year."""
    mm = collections.defaultdict(lambda: {"tmax": [], "tmin": [], "prcp": []})
    for (y, m, d), rec in daily.items():
        b = mm[(y, m)]
        for el in ("tmax", "tmin", "prcp"):
            if el in rec: b[el].append(rec[el])
    mon = {}
    for (y, m), b in mm.items():
        r = {}
        if len(b["tmax"]) >= 20: r["tmax"] = statistics.fmean(b["tmax"])
        if len(b["tmin"]) >= 20: r["tmin"] = statistics.fmean(b["tmin"])
        if "tmax" in r and "tmin" in r: r["mean"] = (r["tmax"] + r["tmin"]) / 2.0
        mon[(y, m)] = r
    years = sorted({y for (y, m) in mon})
    codes = ("TMEAN","TMAXM","TMINM","DTR","TSUM","TWIN","HOT35","HOT40","TROP20","TROP25","FROST","RAIN1","RAIN10")
    ind = {k: {} for k in codes}
    daycount = collections.defaultdict(lambda: collections.Counter())
    rec_hi = None; rec_lo = None
    for (y, m, d), rec in daily.items():
        c = daycount[y]
        if "tmax" in rec:
            c["tmax"] += 1
            if rec["tmax"] >= 35.0: c["hot35"] += 1
            if rec["tmax"] >= 40.0: c["hot40"] += 1
            if rec_hi is None or rec["tmax"] > rec_hi[0]: rec_hi = (rec["tmax"], y, m, d)
        if "tmin" in rec:
            c["tmin"] += 1
            if rec["tmin"] >= 20.0: c["trop20"] += 1
            if rec["tmin"] >= 25.0: c["trop25"] += 1
            if rec["tmin"] <= 0.0: c["frost"] += 1
            if rec_lo is None or rec["tmin"] < rec_lo[0]: rec_lo = (rec["tmin"], y, m, d)
        if "prcp" in rec:
            c["prcp"] += 1
            if rec["prcp"] >= 1.0: c["rain1"] += 1
            if rec["prcp"] >= 10.0: c["rain10"] += 1
    for y in years:
        ms = [mon[(y, m)] for m in range(1, 13) if (y, m) in mon]
        if len([1 for r in ms if "tmax" in r]) >= 10:
            ind["TMAXM"][y] = statistics.fmean([r["tmax"] for r in ms if "tmax" in r])
        if len([1 for r in ms if "tmin" in r]) >= 10:
            ind["TMINM"][y] = statistics.fmean([r["tmin"] for r in ms if "tmin" in r])
        if y in ind["TMAXM"] and y in ind["TMINM"]:
            ind["TMEAN"][y] = (ind["TMAXM"][y] + ind["TMINM"][y]) / 2.0
            ind["DTR"][y] = ind["TMAXM"][y] - ind["TMINM"][y]
        jja = [mon[(y, m)]["mean"] for m in (6, 7, 8) if (y, m) in mon and "mean" in mon[(y, m)]]
        if len(jja) == 3: ind["TSUM"][y] = statistics.fmean(jja)
        djf = [mon[(y, m)]["mean"] for m in (12, 1, 2) if (y, m) in mon and "mean" in mon[(y, m)]]
        if len(djf) == 3: ind["TWIN"][y] = statistics.fmean(djf)
        c = daycount[y]
        if c["tmax"] >= 300:
            ind["HOT35"][y] = c["hot35"]; ind["HOT40"][y] = c["hot40"]
        if c["tmin"] >= 300:
            ind["TROP20"][y] = c["trop20"]; ind["TROP25"][y] = c["trop25"]; ind["FROST"][y] = c["frost"]
        if c["prcp"] >= 300:
            ind["RAIN1"][y] = c["rain1"]; ind["RAIN10"][y] = c["rain10"]
    valid = {y: [daycount[y]["tmax"], daycount[y]["tmin"], daycount[y]["prcp"]] for y in sorted(daycount)}
    return ind, mon, valid, rec_hi, rec_lo

def climatology(mon, y0=1991, y1=2020):
    acc = collections.defaultdict(list)
    for (y,m), r in mon.items():
        if y0 <= y <= y1 and "mean" in r: acc[m].append(r["mean"])
    if not acc:
        ys = sorted({y for (y,m) in mon})
        if not ys: return {}
        y1 = ys[-1]; y0 = y1-29
        for (y,m), r in mon.items():
            if y0 <= y <= y1 and "mean" in r: acc[m].append(r["mean"])
    return {str(m): statistics.fmean(v) for m, v in sorted(acc.items()) if len(v) >= 15}

# ---------------- build ----------------
INDICATORS = [
 dict(code="TMEAN", ar="متوسط حرارة السنة", en="Annual mean temperature", ua="°م", ue="°C", dec=1),
 dict(code="TMAXM", ar="متوسط أعلى حرارة يومية", en="Annual mean daily maximum", ua="°م", ue="°C", dec=1),
 dict(code="TMINM", ar="متوسط أدنى حرارة يومية", en="Annual mean daily minimum", ua="°م", ue="°C", dec=1),
 dict(code="DTR", ar="المدى الحراري اليومي", en="Mean diurnal temperature range", ua="°م", ue="°C", dec=1),
 dict(code="TSUM", ar="متوسط حرارة الصيف (يونيو–أغسطس)", en="Summer mean (June–August)", ua="°م", ue="°C", dec=1),
 dict(code="TWIN", ar="متوسط حرارة الشتاء (ديسمبر–فبراير)", en="Winter mean (December–February)", ua="°م", ue="°C", dec=1),
 dict(code="HOT35", ar="أيام حرارتها 35° أو أكثر", en="Days at or above 35 °C", ua="يوم", ue="days", dec=0),
 dict(code="HOT40", ar="أيام حرارتها 40° أو أكثر", en="Days at or above 40 °C", ua="يوم", ue="days", dec=0),
 dict(code="TROP20", ar="ليالٍ لا تقل عن 20°", en="Nights at or above 20 °C", ua="ليلة", ue="nights", dec=0),
 dict(code="TROP25", ar="ليالٍ لا تقل عن 25°", en="Nights at or above 25 °C", ua="ليلة", ue="nights", dec=0),
 dict(code="FROST", ar="أيام صقيع (0° أو أقل)", en="Frost days (0 °C or below)", ua="يوم", ue="days", dec=0),
 dict(code="RAIN1", ar="أيام مطر 1 مم أو أكثر", en="Days with 1 mm of rain or more", ua="يوم", ue="days", dec=0),
 dict(code="RAIN10", ar="أيام مطر 10 مم أو أكثر", en="Days with 10 mm of rain or more", ua="يوم", ue="days", dec=0),
]

stations, series, clim = [], {i["code"]: {} for i in INDICATORS}, {}
for sid, ds, car, cen, cnar, cnen, cc in STATIONS:
    daily = read_gsod() if ds == "gsod" else read_ghcn(sid)
    ind, mon, valid, rec_hi, rec_lo = annual(daily)
    m = META.get(sid, {})
    row = dict(id=sid, ds=ds, car=car, cen=cen, cnar=cnar, cnen=cnen, cc=cc,
               lat=m.get("lat"), lon=m.get("lon"), elev=m.get("elev"),
               name=m.get("name",""), wmo=m.get("wmo",""))
    cov = {}
    for code, vals in ind.items():
        if vals:
            series[code][sid] = {str(y): round(v, 3) for y, v in sorted(vals.items())}
            cov[code] = [min(vals), max(vals), len(vals)]
        else:
            cov[code] = [None, None, 0]
    row["cov"] = cov
    row["days"] = len(daily)
    row["valid"] = valid
    row["hi"] = rec_hi
    row["lo"] = rec_lo
    clim[sid] = climatology(mon)
    stations.append(row)

# ---------------- excluded station (documented, not used) ----------------
excl = []
for sid, ar, en, cnar, cnen in EXCLUDED:
    try:
        daily = read_ghcn(sid)
    except IOError:
        continue
    cnt = collections.Counter()
    for (y, m, d), rec in daily.items():
        if "tmax" in rec and "tmin" in rec: cnt[y] += 1
    if not cnt: continue
    ys = sorted(cnt)
    excl.append(dict(id=sid, ar=ar, en=en, cnar=cnar, cnen=cnen,
                     y0=ys[0], y1=ys[-1], years=len(ys),
                     avg=round(sum(cnt.values())/len(cnt), 1),
                     complete=len([y for y in ys if cnt[y] >= 300])))

# ---------------- global series ----------------
co2 = {}
for line in open(os.path.join(HERE,"co2.csv"), encoding="utf-8"):
    if line.startswith("#") or line.startswith("year"): continue
    p = line.strip().split(",")
    if len(p) < 5: continue
    y, mth, avg = int(p[0]), int(p[1]), float(p[3])
    co2.setdefault(str(y), []).append(avg)
co2y = {y: round(statistics.fmean(v),2) for y,v in co2.items() if len(v) == 12}

gt = {}
for line in open(os.path.join(HERE,"gtemp.csv"), encoding="utf-8"):
    if line.startswith("#") or line.startswith("Year"): continue
    p = line.strip().split(",")
    if len(p) != 2: continue
    gt[p[0]] = float(p[1])

# ---------------- catalog ----------------
cat = json.load(open(os.path.join(HERE,"catalog_raw.json"), encoding="utf-8"))
def provider(p):
    u = p["u"].lower()
    if "amazonaws" in u or "registry.opendata.aws" in u or "s3." in u: return "AWS"
    if "google" in u or "console.cloud.google" in u: return "Google"
    if "azure" in u or "blob.core.windows.net" in u or "planetarycomputer" in u: return "Azure"
    return "other"
prov_names = {"Amazon Web Services":"AWS","Google":"Google","Microsoft Azure":"Azure","Azure":"Azure"}

# The NODD page separates a dataset name from its cloud links with the glyph
# "》". The first parse kept that glyph inside 36 names, left 14 rows with no
# name at all (the name had landed in the first provider label), and counted 5
# "back to top" navigation links and one marketing line as datasets. Cleaned
# here, with the rules written down so they can be checked against the page:
#   1. the name is the text before the first separator glyph;
#   2. when that is empty, the first provider label is the dataset name, and
#      that label stops being a provider;
#   3. rows named "back to top" or left with no name are navigation, not data;
#   4. a link printed as www.… gets its https:// scheme back.
SEP = ("\u300b", "\u00bb")
def clean_name(s):
    s = s or ""
    for ch in SEP:
        if ch in s:
            s = s.split(ch)[0]
    return " ".join(s.replace("\xa0", " ").split())

rows, dropped = [], collections.Counter()
repaired = 0
for r in cat:
    name = clean_name(r["name"])
    if name != (r["name"] or "").strip():
        repaired += 1
    provs_raw = list(r["prov"])
    if not name and provs_raw:
        cand = clean_name(provs_raw[0]["p"])
        if cand and not cand.lower().startswith("start exploring"):
            name = cand
            provs_raw = provs_raw[1:]
    if not name:
        dropped["no name"] += 1
        continue
    if name.lower() == "back to top":
        dropped["navigation"] += 1
        continue
    if name.lower().startswith("start exploring") or "promise of open data" in name.lower():
        dropped["marketing"] += 1
        continue
    src = (r["src"] or "").strip()
    if src == "#top":
        src = ""
    elif src.startswith("www."):
        src = "https://" + src
    ps = sorted({prov_names.get(p["p"], provider(p)) for p in provs_raw})
    rows.append(dict(sec=r["sec"], name=name, src=src, prov=ps))
secs = collections.Counter(r["sec"] for r in rows)
provs = collections.Counter(p for r in rows for p in r["prov"])
print("catalogue rows kept", len(rows), "dropped", dict(dropped))

out = dict(
  meta=dict(
    app="NOAA Open Data", app_ar="بيانات NOAA المفتوحة",
    app_en="NOAA Open Data Dissemination",
    publisher_ar="الإدارة الوطنية للمحيطات والغلاف الجوي (NOAA) — برنامج نشر البيانات المفتوحة (NODD)",
    publisher_en="National Oceanic and Atmospheric Administration (NOAA) — Open Data Dissemination (NODD)",
    portal="https://www.noaa.gov/nodd",
    catalog_url="https://www.noaa.gov/nodd/datasets",
    licence="U.S. Government work, public domain in the United States. NOAA/NCEI open data policy: data openly accessible with no fee and no restriction on commercial use, unless a specific dataset carries its own licence or third-party terms",
    licence_url="https://www.ncei.noaa.gov/sites/default/files/2023-12/NCEI%20PD-10-2-02%20-%20Open%20Data%20Policy%20Signed.pdf",
    retrieved_utc=datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    stations=stations, indicators=INDICATORS,
    clim=clim, excluded=excl,
    catalog=dict(total=len(rows), sections=[{"id":k,"n":v} for k,v in sorted(secs.items())],
                 providers=[{"p":k,"n":v} for k,v in provs.most_common()], rows=rows,
                 dropped=dict(dropped), repaired=repaired),
  ),
  series=series,
  co2=co2y,
  gtemp={k: v for k,v in sorted(gt.items())},
)
json.dump(out, open(os.path.join(HERE,"noaa_data.json"),"w"), ensure_ascii=False, separators=(",",":"))

# ---------------- report ----------------
lines=[]
for st in stations:
    c=st["cov"]
    lines.append("%-22s %-5s %-4s  TMEAN %s-%s n=%d | HOT35 n=%d | RAIN1 n=%d | DTR n=%d" % (
        st["cen"], st["cc"], st["ds"], c["TMEAN"][0], c["TMEAN"][1], c["TMEAN"][2], c["HOT35"][2], c["RAIN1"][2], c["DTR"][2]))
lines.append("catalog rows=%d sections=%s providers=%s" % (len(rows), dict(secs), dict(provs)))
lines.append("co2 years=%d %s..%s ; gtemp %s..%s" % (len(co2y), min(co2y), max(co2y), min(gt), max(gt)))
open(os.path.join(HERE,"stats.txt"),"w").write("\n".join(lines))
print("\n".join(lines))
print("json bytes", os.path.getsize(os.path.join(HERE,"noaa_data.json")))
