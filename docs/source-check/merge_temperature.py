"""Reproducible merge of independent temperature evidence into data/species.json.

Rule (owner chose it on 2026-12-14): a bound is adopted from independent sources only when
- at least 3 distinct institutions state it (UF/IFAS pages count once, UT counts with UGA, a page that
  is a copy of another counts once),
- and they agree with each other (spread between institutions at most 6 C: sources that mix a survival
  figure with a comfort figure are not averaged),
- and the median differs from the Open Plantbook value by more than 3 C.
RHS and aos.org values are dropped (terms of use). Otherwise the Open Plantbook value stays.
"""
import json, glob, statistics, sys
from urllib.parse import urlparse

DROP_HOSTS = ("aos.org", "rhs.org.uk")
SPREAD = 6.0

def institution(url):
    h = urlparse(url).netloc.lower()
    if h.endswith("ufl.edu"): return "UF/IFAS"
    if "uga.edu" in h or "tennessee" in h or "utk.edu" in h: return "UGA/UT"
    parts = h.split(".")
    return ".".join(parts[-3:]) if parts[-2:] in (["ac", "uk"], ["co", "uk"]) else ".".join(parts[-2:])

def load():
    ev = {}
    for f in sorted(glob.glob("verify-*.json")):
        for p in json.load(open(f))["plants"]:
            ev[p["key"]] = p["findings"]["temperature"]
    return ev

def analyse(species, ev):
    out = {}
    for key, rows in ev.items():
        opb = species[key]["temperature"]
        res = {"opb": [opb["min"], opb["max"]], "bounds": {}}
        for bound, field in (("min", "min_c"), ("max", "max_c")):
            by_inst = {}
            for r in rows:
                v = r.get(field)
                url = r.get("url") or ""
                note = (r.get("licence_note") or "").lower()
                if v is None or not url or any(d in url for d in DROP_HOSTS) or "forbid" in note:
                    continue
                by_inst.setdefault(institution(url), []).append((v, r["source"], url, r.get("licence_note", "")))
            # one value per institution: the median of what that institution states
            vals = {i: statistics.median([x[0] for x in xs]) for i, xs in by_inst.items()}
            res["bounds"][bound] = {"values": vals, "by": by_inst}
        out[key] = res
    return out

if __name__ == "__main__":
    species = json.load(open(sys.argv[1], encoding="utf-8"))
    a = analyse(species, load())
    for key, r in a.items():
        line = [key, f"OPB {r['opb'][0]}-{r['opb'][1]}"]
        for b in ("min", "max"):
            v = r["bounds"][b]["values"]
            n = len(v)
            med = statistics.median(v.values()) if n else None
            opbv = r["opb"][0 if b == "min" else 1]
            spread = (max(v.values()) - min(v.values())) if n else 0
            if n < 3:
                act = "keep(<3 inst)"
            elif spread > SPREAD:
                act = f"keep(sources disagree, spread {spread:.1f})"
            elif abs(med - opbv) <= 3:
                act = "keep(agrees)"
            else:
                act = f"ADOPT {round(med)}"
            line.append(f"{b}: n={n} med={round(med,1) if med is not None else None} -> {act}")
        print(" | ".join(line))
