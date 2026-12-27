import json, statistics
D = json.load(open('noaa_data.json'))
S = D['series']; st = {s['id']: s for s in D['meta']['stations']}

def slope_per_decade(pts):
    n = len(pts)
    if n < 10: return None
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    mx = statistics.fmean(xs); my = statistics.fmean(ys)
    num = sum((x-mx)*(y-my) for x, y in zip(xs, ys))
    den = sum((x-mx)**2 for x in xs)
    return num/den*10

for sid, s in st.items():
    out = ['%-14s %-4s %s' % (s['cen'], s['cc'], sid)]
    for code in ('TMEAN','HOT35','TROP25','DTR'):
        ser = S[code].get(sid, {})
        if not ser:
            out.append('%s:none' % code); continue
        pts = sorted((int(y), v) for y, v in ser.items())
        sl = slope_per_decade(pts)
        out.append('%s %d-%d n=%d first=%.1f last=%.1f slope=%s' % (
            code, pts[0][0], pts[-1][0], len(pts), pts[0][1], pts[-1][1],
            ('%.2f' % sl) if sl is not None else '-'))
    print(' | '.join(out))
print()
co2 = {int(k): v for k, v in D['co2'].items()}
print('CO2 first', min(co2), co2[min(co2)], 'last', max(co2), co2[max(co2)])
gt = {int(k): v for k, v in D['gtemp'].items()}
print('gtemp first', min(gt), gt[min(gt)], 'last', max(gt), gt[max(gt)])
print('catalog', D['meta']['catalog']['total'], D['meta']['catalog']['sections'], D['meta']['catalog']['providers'])
