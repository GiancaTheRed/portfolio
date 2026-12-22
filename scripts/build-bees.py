# =====================================================================
# BEE DATA: extracts from the USDA NASS "Honey Bee Colonies" reports
# (quarterly tables by state, operations with 5 or more colonies) a single JSON file.
# If a quarter appears in two reports, the one from the most recent report is kept
# (data of the previous year gets revised).
# Usage: python3 scripts/build-bees.py <folder with the extracted reports> <full json file>
# The site uses the compact version (<name>.compact.json), copied to src/demos/bees/bees.json
# =====================================================================
import csv, glob, json, os, re, sys

src, out = sys.argv[1], sys.argv[2]
MONTH_Q = {'January': 1, 'April': 2, 'July': 3, 'October': 4}

def num(v):
    v = v.strip()
    if v in ('', '-'): return 0          # "-" = no colonies
    if v == '(Z)': return 0.5            # "(Z)" = less than half of the unit
    if v.startswith('('): return None    # "(X)", "(D)" etc. = not available
    return float(v.replace(',', ''))

def release_key(folder):
    # sort the reports by year of release (from the name: 2016, ...-2017, hcny0819 → 2019, hcny0726 → 2026)
    m = re.search(r'(20\d\d)$', folder) or re.search(r'hcny\d\d(\d\d)', folder)
    y = m.group(1)
    return int(y) if len(y) == 4 else 2000 + int(y)

data = {}  # (year, quarter) → {state: row}
for folder in sorted(glob.glob(os.path.join(src, '*/')), key=lambda f: release_key(f.rstrip('/'))):
    path = glob.glob(os.path.join(folder, '*all_tables.csv'))[0]
    titles, rows = {}, {}
    with open(path, encoding='latin-1') as fh:
        for r in csv.reader(fh):
            if len(r) < 3: continue
            tid, kind = r[0], r[1]
            if kind == 't':
                m = re.search(r'Colonies, Maximum, Lost.*: (\w+) 1, (\d{4})', r[2])
                if m and m.group(1) in MONTH_Q: titles[tid] = (int(m.group(2)), MONTH_Q[m.group(1)])
            elif kind == 'd' and tid in titles and r[2].strip():
                state = r[2].strip().rstrip(' 0123456789/').strip()
                vals = [num(v) for v in r[3:10]]
                # Two rows (Wyoming, second half of 2023) print "(Z)", less than 0.5%, next to counts
                # that give 4% and 9%: the percentage is left out, the counts stay
                if vals[3] == 0.5 and vals[1] and (vals[2] or 0) / vals[1] >= 0.01: vals[3] = None
                rows.setdefault(titles[tid], {})[state] = {
                    'colonies': vals[0], 'max': vals[1], 'lost': vals[2], 'lostPct': vals[3],
                    'added': vals[4], 'renovated': vals[5],
                }
    for key, states in rows.items():
        data[key] = states  # the most recent report overwrites

periods = []
for (y, q) in sorted(data):
    states = data[(y, q)]
    periods.append({'year': y, 'quarter': q, 'states': states})

json.dump({'source': 'USDA NASS, Honey Bee Colonies reports (operations with five or more colonies)',
           'periods': periods}, open(out, 'w'), separators=(',', ':'))
print(len(periods), 'quarters:', f"{periods[0]['year']} Q{periods[0]['quarter']} → {periods[-1]['year']} Q{periods[-1]['quarter']}")
print('states in the last quarter:', sorted(periods[-1]['states'].keys()))
us = [p['states'].get('United States') for p in periods]
print('US lostPct:', [(p['year'], p['quarter'], u and u['lostPct']) for p, u in zip(periods, us)])

# ---------------------------------------------------------------------
# COMPACT VERSION for the site: state codes and only the numbers in use.
# For each quarter: us = [colonies, lost, % lost, added, max]
#                     s  = { code: [colonies, lost, % lost, added, max] }
# max = colonies on the first day plus those moved into the state during the quarter: the USDA
#       computes the state percentages on it. Not published for the US (null), where the first day is used.
# % lost = 0.5 stands for "(Z)", less than 0.5%
# peak = highest number of colonies of each state since 2015 (reference for the "honey level")
# ---------------------------------------------------------------------
ABBR = {'Alabama':'AL','Arizona':'AZ','Arkansas':'AR','California':'CA','Colorado':'CO','Connecticut':'CT',
'Florida':'FL','Georgia':'GA','Hawaii':'HI','Idaho':'ID','Illinois':'IL','Indiana':'IN','Iowa':'IA','Kansas':'KS',
'Kentucky':'KY','Louisiana':'LA','Maine':'ME','Maryland':'MD','Massachusetts':'MA','Michigan':'MI','Minnesota':'MN',
'Mississippi':'MS','Missouri':'MO','Montana':'MT','Nebraska':'NE','New Jersey':'NJ','New Mexico':'NM','New York':'NY',
'North Carolina':'NC','North Dakota':'ND','Ohio':'OH','Oklahoma':'OK','Oregon':'OR','Pennsylvania':'PA',
'South Carolina':'SC','South Dakota':'SD','Tennessee':'TN','Texas':'TX','Utah':'UT','Vermont':'VT','Virginia':'VA',
'Washington':'WA','West Virginia':'WV','Wisconsin':'WI','Wyoming':'WY'}

def pack(r):
    if r is None or r['colonies'] is None: return None
    return [int(r['colonies']), int(r['lost'] or 0), r['lostPct'], int(r['added'] or 0),
            None if r['max'] is None else int(r['max'])]

compact, peak = [], {}
for p in periods:
    s = {}
    for name, r in p['states'].items():
        if name in ABBR and pack(r):
            s[ABBR[name]] = pack(r)
            peak[ABBR[name]] = max(peak.get(ABBR[name], 0), s[ABBR[name]][0])
    compact.append({'y': p['year'], 'q': p['quarter'], 'us': pack(p['states'].get('United States')), 's': s})

out_c = out.replace('.json', '.compact.json')
json.dump({'peak': peak, 'periods': compact}, open(out_c, 'w'), separators=(',', ':'))
print('compact:', out_c, os.path.getsize(out_c), 'bytes')
