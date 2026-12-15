# Changelog

## 0.8.0 - 2026-12-15

**Light is judged on daylight averages, not on the reading of the moment.**

- The light row no longer says LOW because it is night, or HIGH because the sun hit the sensor for a
  minute. The card now reads Home Assistant's long-term statistics for the light sensor and shows the
  daylight average over the last day, week and month, each with its own OK, LOW or HIGH mark.
- The verdict, the summary line and the advice follow the 7-day average. The reading of the moment is
  still shown in the row header, and a tap still opens the sensor's history.
- An hour counts as daylight when its mean is at least 10 lx. Without that, night hours would pull every
  average below any species minimum.
- The sensor needs long-term statistics, which Home Assistant keeps for sensors with a `state_class`
  (most lux sensors have one). Without them the row says "no data" and explains why. It never falls back
  to the reading of the moment.
- One request to Home Assistant per half hour (`recorder/statistics_during_period`). The card still makes
  no network request of its own.
- New strings in all 20 languages, written with AI like the rest and not reviewed by native speakers.
- Soil moisture, temperature and conductivity are unchanged: they are still judged on the current reading.

## 0.7.1 - 2026-12-14

**Open Plantbook is optional again, and 23 plants are built in.**

- The three original plants (`pothos`, `christmas_cactus`, `flaming_katy`) are back, so existing
  cards work with no integration.
- 20 more common houseplants are built in: monstera, snake plant, ZZ plant, aloe vera, wax plant,
  spider plant, moth orchid, jade plant, corn plant, Chinese money plant, money tree, heartleaf
  philodendron, rubber plant, weeping fig, fiddle-leaf fig, dragon tree, Boston fern, yucca,
  dwarf umbrella tree and peace lily. Every entry names the Open Plantbook record its numbers were
  copied from (read on 2026-12-14). The choice is editorial, not a popularity measurement.
- Temperature was cross-checked against independent extension and botanical sources for the 20 new
  plants (`docs/source-check/`). Two bounds changed, each backed by 3 or more agreeing institutions
  and listed under `temperature_sources`: hoya maximum 32 to 24 degrees C, heartleaf philodendron
  minimum 8 to 16 degrees C. Everywhere else the sources disagreed with each other (comfort and
  survival figures are mixed) or were too few, so the Open Plantbook value stayed.
- The built-in list answers first, by key (`monstera`) or by Open Plantbook name (`monstera deliciosa`).
  Any other species still goes to the Open Plantbook integration when it is installed. Without it, the
  card says what to install, only for those species.
- The editor's species list starts with the built-in plants. Search Open Plantbook adds to it.
- New tests for the data (each entry needs a source and sane ranges) and for the card without the
  integration.

## 0.7.0 - 2026-12-14

**Plant data now comes from Open Plantbook, through its Home Assistant integration.**

- Any species in [Open Plantbook](https://open.plantbook.io/) works, not just three. The card reads
  the species entity the [Open Plantbook integration](https://github.com/Olen/home-assistant-openplantbook)
  already holds, and asks it with `openplantbook.get` when it does not. The card makes no network
  request of its own and needs no key.
- The editor has **Search Open Plantbook**: type a few letters, pick the species from the list. A name
  typed by hand is accepted too.
- Clear messages instead of silence: while the species loads, when the integration is not installed, and
  when a lookup fails (with what Home Assistant answered). A failed lookup is retried after five minutes.
- **Breaking:** the bundled species table (`data/species.json`) is gone, so ranges need the Open
  Plantbook integration. Configs that name `pothos`, `christmas_cactus` or `flaming_katy` keep working:
  they map to the Open Plantbook species they were taken from.
- A range that contradicts itself (minimum above maximum) is ignored instead of judged against.
- New: property-based tests for the mapping and for escaping species names. The species request issue
  form and the species data label are removed, since plants are added on Open Plantbook now.
- New logo in the README.

## 0.6.0 - 2026-12-13

**UX and accessibility**

- Keyboard focus is no longer lost: Home Assistant updates every card on every state change in the
  house, and the card used to rebuild itself each time. It now renders only when something it shows
  changed, and gives focus back if it does re-render.
- Reading rows are 40 px tall (were 18 px) and have hover and pressed states.
- A row's accessible name now includes its value and status, not only its label.
- Contrast: every text now clears WCAG AA in light and dark (lowest measured 5.3:1; the LOW/HIGH tag
  was 3.8:1 and the source note 3.5:1).
- Colors are derived from the theme with `color-mix`, so the summary, advice and placeholder no
  longer glare on dark dashboards.
- Long plant names without spaces no longer overflow the card.
- A photo that fails to load falls back to the placeholder.
- Light is placed on a log scale on the bar: 33 lx and 480 lx against 500-12,000 lx used to sit
  almost on the same pixel.
- A missing reading ("no reading") and a missing species range ("no data") are told apart.
- Thousands separators and decimal marks follow your language.

**Languages:** 20 (English, Chinese Simplified and Traditional, Hindi, Spanish, French, Arabic,
Bengali, Portuguese, Russian, Japanese, German, Polish, Italian, Korean, Turkish, Indonesian, Dutch,
Ukrainian, Vietnamese), plural forms by CLDR rules, right-to-left layout for Arabic.
Translations are AI-written and not yet reviewed by native speakers.

**Under the hood**

- Written in TypeScript (strict, `noUncheckedIndexedAccess`) and bundled with esbuild. The rendered
  HTML of the English card is unchanged except for the points above.
- The species table is imported from `data/species.json` at build time.
- Biome lint and format, 194 tests (render, interaction, accessibility, every locale), coverage floor,
  version consistency check.
- CI: SHA-pinned actions, least-privilege permissions, CodeQL, dependency review, zizmor, OpenSSF
  Scorecard, Dependabot (daily), build provenance for the release asset.
- The bundle grew from 21 KB to 81 KB (24 KB gzipped), almost all of it translations.

## 0.5.1

- Fixed the summary line for one problem: "1 thing needs attention." (it said "need").
- Range bars follow the theme's divider color, so they no longer glare on dark dashboards.
- `preview.html` accepts `?theme=dark`, `?view=species` and `?lang=xx`.
- Added a test that checks every species entry (named source, sane ranges, correct units).
- Added issue templates, CONTRIBUTING and this changelog.

## 0.5.0

First public release.

- Card that compares plant sensor readings with the requirements of the chosen species and
  suggests what to do.
- Species: Pothos, Christmas cactus and Flaming Katy, with ranges from Open Plantbook.
- Visual editor, plant photo through the media selector, area of the sensors, history dialog
  on row click.
