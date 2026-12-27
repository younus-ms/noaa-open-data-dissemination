import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
def rd(p): return open(os.path.join(HERE, p), encoding="utf-8").read()

shell = rd("00_shell.html")
css = rd("base.css")
data = rd("../build/noaa_data.json")
data = data.replace("</", "<\\/")
parts = ["10_core.js", "20_ex.js", "30_shell.js", "40_screens.js",
         "50_ana_a.js", "50b_ana_eg.js", "51_ana_b.js", "51b_ana_cities.js",
         "52_ana_c.js", "52b_ana_season.js", "53_ana_d.js", "53b_ana_global.js",
         "53c_ana_quality.js", "54_ana_e.js", "55_ana_f.js", "60_sources.js"]
app = "\n".join(rd(p) for p in parts)
out = shell.replace("/*__CSS__*/", css).replace("/*__DATA__*/", data).replace("/*__APP__*/", app)
dst = os.path.join(HERE, "..", "NOAA-NODD.html")
open(dst, "w", encoding="utf-8").write(out)
print("wrote", os.path.abspath(dst), len(out), "bytes")
