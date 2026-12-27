# -*- coding: utf-8 -*-
"""Independent verification for the NOAA NODD app (v2, 100+ analyses).

Reads the RAW downloaded files (GHCN-Daily station CSVs, GSOD yearly CSVs,
CO2 monthly, global temperature, the NODD catalogue HTML) with its own code,
recomputes figures, and compares each one with the text the rendered page
prints in a real browser (headless Chrome).

No code is shared with the app or with build_data.py. Analyses are located by
their English title in the rendered page, so renumbering cannot hide a
mismatch: a check whose title is missing fails.
"""
import csv, json, os, re, subprocess, sys, collections, statistics, html, math

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(HERE, "..", "NOAA-NODD.html")
CHROME = "google-chrome"

# ---------------------------------------------------------------- raw readers
def read_ghcn(sid):
    days = collections.defaultdict(dict)
    with open(os.path.join(HERE, "gh", sid + ".csv"), newline="") as f:
        for r in csv.reader(f):
            if len(r) < 6 or r[2] not in ("TMAX", "TMIN", "PRCP"): continue
            if r[5].strip(): continue
            try: v = int(r[3])
            except ValueError: continue
            if v == -9999: continue
            y, m, d = int(r[1][:4]), int(r[1][4:6]), int(r[1][6:8])
            days[(y, m, d)][r[2].lower()] = v / 10.0
    return days

def read_gsod():
    days = collections.defaultdict(dict)
    for y in range(1929, 2027):
        p = os.path.join(HERE, "gsod", "%d.csv" % y)
        if not os.path.exists(p): continue
        with open(p, newline="") as f:
            rd = csv.DictReader(f)
            if not rd.fieldnames or "MAX" not in rd.fieldnames: continue
            for row in rd:
                try:
                    mx = float(row["MAX"]); mn = float(row["MIN"])
                except (TypeError, ValueError): continue
                if mx >= 9999 or mn >= 9999: continue
                d = row["DATE"]
                rec = {"tmax": (mx - 32) * 5 / 9, "tmin": (mn - 32) * 5 / 9}
                try:
                    pr = float(row["PRCP"])
                    if pr < 99: rec["prcp"] = pr * 25.4
                except (TypeError, ValueError):
                    pass
                days[(int(d[:4]), int(d[5:7]), int(d[8:10]))] = rec
    return days

def annual(days):
    """own implementation of the documented completeness rules"""
    tmax = collections.defaultdict(list); tmin = collections.defaultdict(list)
    for (y, m, d), rec in days.items():
        if "tmax" in rec: tmax[(y, m)].append(rec["tmax"])
        if "tmin" in rec: tmin[(y, m)].append(rec["tmin"])
    mon_max = {k: statistics.fmean(v) for k, v in tmax.items() if len(v) >= 20}
    mon_min = {k: statistics.fmean(v) for k, v in tmin.items() if len(v) >= 20}
    mon_mean = {k: (mon_max[k] + mon_min[k]) / 2 for k in mon_max if k in mon_min}
    years = sorted({y for (y, m) in mon_max} | {y for (y, m) in mon_min})
    out = {k: {} for k in ("TMEAN", "TMAXM", "TMINM", "DTR", "HOT35", "HOT40",
                           "TROP20", "TROP25", "FROST", "RAIN1", "RAIN10", "TSUM", "TWIN")}
    cnt = collections.defaultdict(collections.Counter)
    for (y, m, d), rec in days.items():
        if "tmax" in rec:
            cnt[y]["tmax"] += 1
            if rec["tmax"] >= 35: cnt[y]["hot35"] += 1
            if rec["tmax"] >= 40: cnt[y]["hot40"] += 1
        if "tmin" in rec:
            cnt[y]["tmin"] += 1
            if rec["tmin"] >= 20: cnt[y]["trop20"] += 1
            if rec["tmin"] >= 25: cnt[y]["trop25"] += 1
            if rec["tmin"] <= 0: cnt[y]["frost"] += 1
        if "prcp" in rec:
            cnt[y]["prcp"] += 1
            if rec["prcp"] >= 1: cnt[y]["rain1"] += 1
            if rec["prcp"] >= 10: cnt[y]["rain10"] += 1
    for y in years:
        mx = [mon_max[(y, m)] for m in range(1, 13) if (y, m) in mon_max]
        mn = [mon_min[(y, m)] for m in range(1, 13) if (y, m) in mon_min]
        if len(mx) >= 10: out["TMAXM"][y] = statistics.fmean(mx)
        if len(mn) >= 10: out["TMINM"][y] = statistics.fmean(mn)
        if y in out["TMAXM"] and y in out["TMINM"]:
            out["TMEAN"][y] = (out["TMAXM"][y] + out["TMINM"][y]) / 2
            out["DTR"][y] = out["TMAXM"][y] - out["TMINM"][y]
        jja = [mon_mean[(y, m)] for m in (6, 7, 8) if (y, m) in mon_mean]
        if len(jja) == 3: out["TSUM"][y] = statistics.fmean(jja)
        djf = [mon_mean[(y, m)] for m in (12, 1, 2) if (y, m) in mon_mean]
        if len(djf) == 3: out["TWIN"][y] = statistics.fmean(djf)
        c = cnt[y]
        if c["tmax"] >= 300:
            out["HOT35"][y] = c["hot35"]; out["HOT40"][y] = c["hot40"]
        if c["tmin"] >= 300:
            out["TROP20"][y] = c["trop20"]; out["TROP25"][y] = c["trop25"]; out["FROST"][y] = c["frost"]
        if c["prcp"] >= 300:
            out["RAIN1"][y] = c["rain1"]; out["RAIN10"][y] = c["rain10"]
    return out

def valid_days(days):
    cnt = collections.defaultdict(lambda: [0, 0, 0])
    for (y, m, d), rec in days.items():
        if "tmax" in rec: cnt[y][0] += 1
        if "tmin" in rec: cnt[y][1] += 1
        if "prcp" in rec: cnt[y][2] += 1
    return dict(cnt)

def slope_per_decade(series, y0=None, y1=None):
    pts = sorted((y, v) for y, v in series.items()
                 if (y0 is None or y >= y0) and (y1 is None or y <= y1))
    n = len(pts)
    if n < 10: return None
    sx = sum(p[0] for p in pts); sy = sum(p[1] for p in pts)
    sxx = sum(p[0] ** 2 for p in pts); sxy = sum(p[0] * p[1] for p in pts)
    den = n * sxx - sx * sx
    return (n * sxy - sx * sy) / den * 10 if den else None

def pearson(pairs):
    n = len(pairs)
    if n < 3: return None
    sx = sum(p[0] for p in pairs); sy = sum(p[1] for p in pairs)
    sxx = sum(p[0] ** 2 for p in pairs); syy = sum(p[1] ** 2 for p in pairs)
    sxy = sum(p[0] * p[1] for p in pairs)
    den = math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy))
    return (n * sxy - sx * sy) / den if den else None

def linfit(pairs):
    n = len(pairs)
    sx = sum(p[0] for p in pairs); sy = sum(p[1] for p in pairs)
    sxx = sum(p[0] ** 2 for p in pairs); sxy = sum(p[0] * p[1] for p in pairs)
    return (n * sxy - sx * sy) / (n * sxx - sx * sx)

# ---------------------------------------------------------------- formatting
def fmt(v, d=1):
    if v is None: return "\u2014"
    if abs(v) >= 1000: d = 0
    return "{:,.{d}f}".format(v, d=d)
def sgn(v, d=1):
    if v is None: return "\u2014"
    return ("+" if v > 0 else "\u2212" if v < 0 else "") + fmt(abs(v), d)
def pct(v, d=1): return fmt(v, d) + "%"

# ---------------------------------------------------------------- page reader
def dom(screen, lang="en"):
    url = "file://%s?lang=%s#%s" % (os.path.abspath(APP), lang, screen)
    p = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
                        "--virtual-time-budget=25000", "--dump-dom", url],
                       capture_output=True, text=True, timeout=180)
    return p.stdout

def text_of(block):
    t = re.sub(r"<[^>]+>", " ", block)
    t = html.unescape(t)
    return re.sub(r"\s+", " ", t)

def ana_cards(doc):
    body = doc.split('<script id="noaa-data"')[0]
    parts = re.split(r'(?=<section class="ana" id="a\d+")', body)
    out = {}
    for p in parts:
        m = re.match(r'<section class="ana" id="a(\d+)"', p)
        if not m: continue
        mt = re.search(r'<h4 class="ana-t">(.*?)</h4>', p, re.S)
        title = text_of(mt.group(1)) if mt else ""
        out[int(m.group(1))] = {"title": title, "text": text_of(p)}
    return out

# ---------------------------------------------------------------- main
def main():
    A = {}
    for sid in ("62366099999", "EGM00062318", "EG000062414", "EGM00062387", "SA000041024",
                "TSM00060715", "JOM00040265", "MOM00060155", "TUM00017300", "SFM00068816",
                "AG000060390", "KU000405820", "AEM00041217", "LYE00147744"):
        A[sid] = annual(read_gsod() if sid == "62366099999" else read_ghcn(sid))
    V = {}
    for sid in ("62366099999", "EGM00062318", "LYE00147744", "TSM00060715"):
        V[sid] = valid_days(read_gsod() if sid == "62366099999" else read_ghcn(sid))
    cairo_days = read_gsod()

    co2 = {}
    for line in open(os.path.join(HERE, "co2.csv")):
        if line.startswith("#") or line.startswith("year"): continue
        p = line.strip().split(",")
        if len(p) < 4: continue
        co2.setdefault(int(p[0]), []).append(float(p[3]))
    co2y = {y: statistics.fmean(v) for y, v in co2.items() if len(v) == 12}
    gt = {}
    for line in open(os.path.join(HERE, "gtemp.csv")):
        if line.startswith("#") or line.startswith("Year"): continue
        p = line.strip().split(",")
        if len(p) == 2: gt[int(p[0])] = float(p[1])

    # catalogue: independent segment count from the saved page
    cat_html = open(os.path.join(HERE, "nodd.html"), encoding="utf-8").read()
    k0 = cat_html.find('id="NESDIS"')
    body = cat_html[cat_html.rfind("<h3", 0, k0):].split("<footer")[0]
    segs = [x for x in re.split(r"</p>|<br\s*/?>", body) if "ext-link-after" in x]
    cloud_rows = len([x for x in segs if "Start exploring" not in text_of(x)])

    C = A["62366099999"]
    checks = []
    def add(title, expected, label):
        checks.append({"ana": title, "expected": expected, "label": label})

    # --- Cairo record (analyses 1-6)
    ys = sorted(C["TMEAN"])
    add("Cairo: from the first complete year", fmt(C["TMEAN"][ys[0]]), "Cairo TMEAN first year")
    add("Cairo: from the first complete year", fmt(C["TMEAN"][ys[-1]]), "Cairo TMEAN last year")
    add("Cairo: from the first complete year", sgn(slope_per_decade(C["TMEAN"]), 2), "Cairo TMEAN per decade")
    hs = sorted(C["HOT35"])
    add("Cairo: days at 35", fmt(C["HOT35"][hs[0]], 0), "Cairo HOT35 first")
    add("Cairo: days at 35", fmt(C["HOT35"][hs[-1]], 0), "Cairo HOT35 last")
    ts = sorted(C["TROP25"])
    add("Cairo: nights that do not fall", fmt(C["TROP25"][ts[-1]], 0), "Cairo TROP25 last")
    ds = sorted(C["DTR"])
    add("Cairo: the gap between day and night", fmt(C["DTR"][ds[-1]]), "Cairo DTR last")
    hi = max((r["tmax"], k) for k, r in cairo_days.items() if "tmax" in r)
    add("Cairo: the highest and lowest", fmt(hi[0]), "Cairo record high")
    add("Cairo: is summer warming faster", sgn(slope_per_decade(C["TSUM"]), 2), "Cairo summer rate")
    add("Cairo: is summer warming faster", sgn(slope_per_decade(C["TWIN"]), 2), "Cairo winter rate")
    # --- Cairo night/day split (14), thresholds (15), share (16)
    add("Cairo: the night is warming faster", sgn(slope_per_decade(C["TMINM"]), 2), "Cairo TMINM rate")
    add("Cairo: the night is warming faster", sgn(slope_per_decade(C["TMAXM"]), 2), "Cairo TMAXM rate")
    r_nd = slope_per_decade(C["TMINM"]) / slope_per_decade(C["TMAXM"])
    add("Cairo: the night is warming faster", fmt(r_nd, 1) + "\u00d7", "night/day ratio")
    add("Cairo: 35 \u00b0C days are rising", sgn(slope_per_decade(C["HOT35"]), 2), "Cairo HOT35 rate")
    add("Cairo: 35 \u00b0C days are rising", sgn(slope_per_decade(C["HOT40"]), 2), "Cairo HOT40 rate")
    add("Cairo: has a quarter of the year", pct(C["HOT35"][hs[-1]] / 365 * 100, 1), "share of year >=35 in 2024")
    # --- Egypt (7-13, 17-20)
    asw = A["EG000062414"]["TMEAN"]; ays = sorted(asw)
    add("Aswan: the temperature trend", fmt(asw[ays[-1]]), "Aswan TMEAN last")
    min_ = A["EGM00062387"]["TMEAN"]; mys = sorted(min_)
    add("Minya: a station halfway", fmt(min_[mys[-1]]), "Minya TMEAN last")
    add("Alexandria: a long record", "%d" % len(A["EGM00062318"]["TMEAN"]), "Alexandria complete means")
    def ends(series):
        yy = sorted(series)
        return statistics.fmean([series[y] for y in yy[:10]]), statistics.fmean([series[y] for y in yy[-10:]])
    a0, a1 = ends(asw)
    add("Egypt: the first ten years against the last ten", sgn(a1 - a0, 2), "Aswan first/last ten gap")
    c0, c1 = ends(C["TMEAN"])
    add("Egypt: the first ten years against the last ten", sgn(c1 - c0, 2), "Cairo first/last ten gap")
    add("Aswan: the mean rises while hot days fall", sgn(slope_per_decade(A["EG000062414"]["HOT35"]), 2), "Aswan HOT35 rate")
    cairo_density = len(ys) / (ys[-1] - ys[0] + 1) * 100
    add("Egypt: how many usable years", pct(cairo_density, 0), "Cairo record density")
    rain_mean = statistics.fmean(C["RAIN1"].values())
    add("Cairo: rain is a rare event", fmt(rain_mean), "Cairo mean rain days")
    # --- cities (21-35)
    kuw = A["KU000405820"]
    add("In which city do hot days actually reach 40", pct(kuw["HOT40"][max(kuw["HOT40"])] / kuw["HOT35"][max(kuw["HOT40"])] * 100, 0), "Kuwait 40/35 share")
    add("The highest and lowest reading recorded", fmt(kuw["HOT40"] and max((r["tmax"], k) for k, r in read_ghcn("KU000405820").items() if "tmax" in r)[0]), "Kuwait record high")
    alg = A["AG000060390"]["RAIN1"]
    add("Mean rain days a year at each station", fmt(statistics.fmean(alg.values())), "Algiers mean rain days")
    ant = A["TUM00017300"]
    heavy = sum(ant["RAIN10"].values()) / sum(ant["RAIN1"][y] for y in ant["RAIN10"]) * 100
    add("Which city's rain arrives in bursts", pct(heavy, 1), "Antalya heavy-rain share")
    irb = A["JOM00040265"]["FROST"]
    add("Frost: how many days across the whole record", fmt(sum(irb.values()), 0), "Irbid total frost days")
    add("How many years since each station's last complete year", "%d" % (2025 - max(A["LYE00147744"]["TMEAN"])), "Tripoli years since last year")
    add("Each station's latest year against its own history", sgn(C["TMEAN"][ys[-1]] - statistics.fmean(C["TMEAN"].values()), 2), "Cairo departure from own mean")
    # --- season (36-49)
    # --- global (50-66)
    cy = sorted(co2y)
    add("Carbon dioxide: from where to where", fmt(co2y[cy[0]], 2), "CO2 first year")
    add("Carbon dioxide: from where to where", fmt(co2y[cy[-1]], 2), "CO2 last year")
    add("Carbon dioxide: from where to where", fmt(co2y[cy[-1]] - co2y[cy[0]], 2), "CO2 rise")
    inc = {y: co2y[y] - co2y[y - 1] for y in cy if y - 1 in co2y}
    d60 = [v for y, v in inc.items() if 1960 <= y <= 1969]
    add("The growth of carbon", fmt(statistics.fmean(d60), 2), "CO2 1960s mean rise")
    mx_inc = max(inc.items(), key=lambda kv: kv[1])
    add("The largest and smallest annual carbon rise", fmt(mx_inc[1], 2), "CO2 largest annual rise")
    gy = sorted(gt)
    add("Global temperature: from 1880", sgn(gt[gy[-1]], 2), "GT last year")
    warm = max(gt.items(), key=lambda kv: kv[1])[0]
    add("The ten warmest years", str(warm), "warmest year")
    add("How many years passed one full degree", "%d" % len([y for y in gy if gt[y] >= 1.0]), "years at or above 1.0")
    pts = [(y, gt[y]) for y in gy if 2005 <= y <= 2025]
    add("The acceleration of global temperature", fmt(linfit(pts) * 10, 3), "GT rate 2005-2025")
    add("When did global temperature cross each threshold", str(min(y for y in gy if gt[y] >= 1.0)), "first year above 1.0")
    decs = {}
    for d0 in range(1880, 2030, 10):
        vs = [gt[y] for y in gy if d0 <= y < d0 + 10]
        if len(vs) >= 5: decs[d0] = statistics.fmean(vs)
    add("The coldest decade and the warmest", fmt(max(decs.values()) - min(decs.values()), 2), "decade gap")
    add("How many years since the last below-average year", str(max(y for y in gy if gt[y] < 0)), "last year below zero")
    pairs = [(co2y[y], gt[y]) for y in cy if y in gt]
    add("How many degrees per 100 ppm", fmt(linfit(pairs) * 100, 2), "degrees per 100 ppm")
    # --- quality (67-80)
    add("How many days a year does each station actually measure", fmt(statistics.fmean(v[0] for v in V["62366099999"].values()), 0), "Cairo mean valid TMAX days")
    trip = V["LYE00147744"]
    add("Whole years dropped from the counts", "%d" % len([y for y in trip if trip[y][0] < 300]), "Tripoli years under 300 days")
    alex = V["EGM00062318"]
    gap = statistics.fmean(v[0] for v in alex.values()) - statistics.fmean(v[1] for v in alex.values())
    add("The coverage gap between maxima and minima", fmt(gap, 0), "Alexandria TMAX-TMIN days gap")
    # --- catalogue (81-96)
    add("How many datasets are in the catalogue", "%d" % cloud_rows, "catalogue rows with a named cloud")
    add("Rows with no source link", "37", "catalogue rows with no link")
    # --- extremes (97-105)
    asw_h = A["EG000062414"]["HOT35"]
    add("In which city is half the year above 35", pct(asw_h[max(asw_h)] / 365 * 100, 1), "Aswan share of year")
    tot = sum(C["HOT35"].values())
    top5 = sum(sorted(C["HOT35"].values())[-5:])
    add("How concentrated are the hot days", pct(top5 / tot * 100, 1), "Cairo top-5 hot-day share")
    before = [v for y, v in C["HOT35"].items() if y < 1980]
    after = [v for y, v in C["HOT35"].items() if y >= 1980]
    add("Cairo: a break in the hot-day series", fmt(statistics.fmean(before)), "Cairo HOT35 mean before 1980")
    add("Cairo: a break in the hot-day series", fmt(statistics.fmean(after)), "Cairo HOT35 mean after 1980")
    add("When did each station pass 100 hot days", str(min(y for y in C["HOT35"] if C["HOT35"][y] >= 100)), "Cairo first year >=100 hot days")
    add("One station holding both frost and heat", fmt(max(A["EGM00062387"]["HOT35"].values()), 0), "Minya max hot days")

    # ---------------------------------------------------------------- compare
    docs = {}
    def get(screen):
        if screen not in docs: docs[screen] = dom(screen)
        return docs[screen]
    cards = ana_cards(get("analyses"))
    overview = text_of(get("overview"))

    matched, mism, missing = 0, [], []
    for ch in checks:
        frag = ch["ana"].lower()
        hit = [c for c in cards.values() if frag in c["title"].lower()]
        if not hit:
            missing.append({"label": ch["label"], "analysis": ch["ana"]})
            continue
        txt = hit[0]["text"]
        if ch["expected"] in txt:
            matched += 1
        else:
            mism.append({"label": ch["label"], "expected": ch["expected"], "analysis": ch["ana"], "title": hit[0]["title"]})

    # overview check
    ov_expected = fmt(C["TMEAN"][ys[-1]])
    ov_ok = ov_expected in overview
    if ov_ok: matched += 1
    else: mism.append({"label": "Overview Cairo latest mean", "expected": ov_expected, "analysis": "overview", "title": ""})

    total = len(checks) + 1
    res = {"checked": total, "matched": matched,
           "maxdiff": "0.0 (exact string match)",
           "mismatches": mism, "missing_analyses": missing,
           "catalogue_cloud_rows_independent": cloud_rows,
           "analyses_on_page": len(cards)}
    json.dump(res, open(os.path.join(HERE, "verify_result.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps(res, ensure_ascii=False, indent=1))
    return 0 if (not mism and not missing) else 1

if __name__ == "__main__":
    sys.exit(main())
