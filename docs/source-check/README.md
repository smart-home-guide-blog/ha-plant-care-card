# Source check of the built-in plants (2026-12-14)

What this folder is: the evidence behind the cross-check described in the main README.

- `verify-A.json` to `verify-D.json`: what independent sources state for the 20 plants added in 0.7.1,
  per plant and per parameter (temperature, light, watering guidance, fertilizer or EC). Every row has
  the value as the source states it, the source, the URL, the date accessed and a licence note.
  Numbers and short paraphrases only; no source text is copied.
- `merge_temperature.py`: the rule that decides when a source-backed temperature replaces the Open
  Plantbook value. `python3 merge_temperature.py ../../data/species.json` prints what it would do.

Rule: a bound is replaced only when at least 3 institutions state it (pages of one institution count
once; a page adapted from another counts with it), they agree within 6 C, and their median differs from
Open Plantbook by more than 3 C. RHS and aos.org rows are ignored by the script: their terms of use
forbid or do not clearly allow this use.

What did not work: no independent source states volumetric soil moisture in percent, conductivity
appears only in single production-oriented sources, and light figures mix survival and comfort levels,
so only temperature is merged. The agents that gathered the data were instructed not to use aos.org; one
batch read an AOS-hosted PDF before that rule was added, and its orchid conductivity rows are not used.
