![Plant Care Card logo](https://raw.githubusercontent.com/smart-home-guide-blog/ha-plant-care-card/main/docs/logo-128.png)

# 🌿 Plant Care Card for Home Assistant

### Your plant sensor shows numbers. This card tells you what to *do*. 💧☀️🌱

[![Validate](https://github.com/smart-home-guide-blog/ha-plant-care-card/actions/workflows/validate.yml/badge.svg)](https://github.com/smart-home-guide-blog/ha-plant-care-card/actions/workflows/validate.yml)
[![CodeQL](https://github.com/smart-home-guide-blog/ha-plant-care-card/actions/workflows/codeql.yml/badge.svg)](https://github.com/smart-home-guide-blog/ha-plant-care-card/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/smart-home-guide-blog/ha-plant-care-card/badge)](https://scorecard.dev/viewer/?uri=github.com/smart-home-guide-blog/ha-plant-care-card)
[![License: MIT](https://img.shields.io/github/license/smart-home-guide-blog/ha-plant-care-card)](LICENSE)

![Plant Care Card: a healthy plant and one that needs water and fertilizer](https://raw.githubusercontent.com/smart-home-guide-blog/ha-plant-care-card/main/docs/screenshot.png)

**"42 %"... is that good?** 🤔 You stuck a sensor in the pot, the numbers show up in Home
Assistant, and then you still have to know whether 8 % soil moisture is a disaster for a pothos
or perfectly normal for a cactus.

Plant Care Card does that part for you. It checks every reading against what your *species*
actually needs and says it in plain English:

> 💧 **Water the plant.** The soil is drier than this species likes.
> ☀️ **Give it more light.** Move it closer to a window or add a grow light.
> 🌱 **Fertilize lightly.** Nutrient level in the soil is low.

One glance, one card, one plant. Green means leave it alone. Orange means it needs you.

## ✨ Why you'll like it

- 🧠 **It knows your plant.** Ideal ranges for moisture, temperature, light and nutrients, drawn
  right under every value, with a marker showing where your plant is today.
- 🚦 **Instant verdict.** Every reading is OK, LOW or HIGH. No more squinting at graphs.
- 💬 **Advice, not just data.** When something is off, the card says what to change.
- 🔌 **Works with the sensors you already own.** Bluetooth plant sensors (Xiaomi and friends),
  Zigbee, ESPHome, anything that shows up as a sensor entity in Home Assistant.
- 🧩 **No helper integration needed.** The card reads plain sensor entities. You do not have to
  set up a plant integration first.
- 🖼️ **Feels like a plant, not a spreadsheet.** Add a photo of your plant, and the card shows
  which room it lives in.
- 📈 **Tap any row** to open the normal Home Assistant history for that sensor.
- 🌍 **Your language.** The card follows the language of your Home Assistant, in 20 languages
  (see below), including right-to-left Arabic.
- 🎛️ **Visual editor.** Pick sensors from a list. No YAML required (YAML works too).
- 🔋 **Battery included.** Know when the sensor itself needs a new coin cell.
- 🔒 **Private by design.** No cloud, no account, no outside requests. Everything runs inside
  your Home Assistant.

### 🌗 Light or dark, every plant

![Three species side by side on a light dashboard](https://raw.githubusercontent.com/smart-home-guide-blog/ha-plant-care-card/main/docs/screenshot-species.png)

![The same three cards on a dark dashboard](https://raw.githubusercontent.com/smart-home-guide-blog/ha-plant-care-card/main/docs/screenshot-dark.png)

### 🌍 Your language

The card uses the language you set in Home Assistant:

English · 简体中文 · 繁體中文 · हिन्दी · Español · Français · العربية · বাংলা · Português · Русский ·
日本語 · Deutsch · Polski · Italiano · 한국어 · Türkçe · Bahasa Indonesia · Nederlands · Українська ·
Tiếng Việt

Any other language falls back to English. Numbers follow your language too (21,5 °C in Polish,
12 000 lx). Plant names stay in English and Latin.

The translations were written with AI and have **not** been reviewed by native speakers, so some
wording may be off. Corrections are very welcome: each language is one small file in
[`src/locales/`](src/locales/), and a missing string will not compile. To add a language, copy
`en.ts`, translate it and register it in `src/i18n.ts`.

## 🚀 Install in a few clicks

**With HACS** (recommended):

1. HACS → ⋮ → **Custom repositories**
2. Paste `https://github.com/smart-home-guide-blog/ha-plant-care-card`, choose **Dashboard**
   (called "Plugin" in older HACS versions)
3. Install **Plant Care Card** and reload your browser 🎉

HACS adds the resource for you.

<details>
<summary>Prefer to install by hand?</summary>

Download `ha-plant-care-card.js` from the latest release, put it in
`/config/www/ha-plant-care-card/` and add `/local/ha-plant-care-card/ha-plant-care-card.js`
as a **JavaScript module** under Settings → Dashboards → Resources.

</details>

## 🪴 Add your first plant

Dashboard → **Add card** → **Plant Care Card**, pick your species and sensors. Done.

Rather write YAML?

```yaml
type: custom:ha-plant-care-card
name: Living room pothos
species: pothos
moisture: sensor.living_room_plant_moisture
temperature: sensor.living_room_plant_temperature
illuminance: sensor.living_room_plant_illuminance
conductivity: sensor.living_room_plant_conductivity
battery: sensor.living_room_plant_battery
image: /local/plants/pothos.jpg
```

| Option | Required | What it does |
| --- | --- | --- |
| `species` | recommended | Which plant to compare against (see below). Without it, every row shows the reading and "no species data" |
| `name` | no | Title of the card (defaults to "Plant") |
| `moisture`, `temperature`, `illuminance`, `conductivity`, `battery` | at least one | Your sensor entities. Skip what your sensor does not measure |
| `image` | no | A URL, or a photo picked in the media selector |

One card per plant. Got five plants? Add five cards and put them in a grid. 🪴🪴🪴🪴🪴

## 📋 Requirements

- Home Assistant with dashboards (Lovelace), in the UI editor or in YAML mode.
- At least one numeric sensor entity per plant (soil moisture, temperature, light, conductivity
  or battery).
- Tested on **Home Assistant 2026.12.2** in desktop Chrome. Other versions and the mobile apps
  are untested, so if you try one, tell us how it went in an issue.

## 🩺 Troubleshooting

| What you see | What to do |
| --- | --- |
| **Custom element doesn't exist: ha-plant-care-card** | The resource is not loaded. Check Settings → Dashboards → Resources for `ha-plant-care-card.js` (type: JavaScript module), then hard-refresh the browser (Ctrl/Cmd + Shift + R). In the mobile app, clear the app cache |
| **Select at least one sensor entity** | The card needs at least one of `moisture`, `temperature`, `illuminance`, `conductivity` or `battery` |
| A row says **no species data** | The `species` key is missing or misspelled, or the species has no range for that reading. See the table below for valid keys |
| Photo does not show | Use a URL, or pick the image in the media selector. Files from `/config/www/` are served at `/local/...` |
| Numbers look off | Cheap capacitive soil probes are not calibrated to a common scale. Judge the trend, not one absolute value |

## 🌱 Plants it knows

| Key | Plant |
| --- | --- |
| `pothos` | Pothos (*Epipremnum aureum*) |
| `christmas_cactus` | Christmas cactus (*Schlumbergera bridgesii*) |
| `flaming_katy` | Flaming Katy (*Kalanchoe blossfeldiana*) |

### 🙋 Teach it a new plant

Three plants is where this starts, not where it ends. **Your plant can be next.**
Open a pull request that adds it to [`data/species.json`](data/species.json) with its ranges
and a `source`. Moisture in %, temperature in °C, light in lx, nutrients in µS/cm. Leave out
anything you cannot source. The steps are in [CONTRIBUTING.md](CONTRIBUTING.md), and a test
checks your entry before it can be merged. Not ready to write JSON? Use the
[species request form](https://github.com/smart-home-guide-blog/ha-plant-care-card/issues/new?template=species_request.yml).

## 🔍 Honest by design

Every range in this card comes from a named source, [Open Plantbook](https://open.plantbook.io/),
an open plant database. That is why there are only three plants for now: a species without a
source is not added, and a reading with no range is shown as "no species data" instead of being
judged against a number somebody made up. 🙅

Ranges describe typical conditions for a species. They are a very good starting point, but a
plant on a bright, dry windowsill may want something different.

Thanks to the Open Plantbook maintainers and contributors. If you run Open Plantbook and want an
entry changed, credited differently or removed, open an issue and it is done.

## 🤖 Built with AI, checked by machines

This card is written with AI assistance (Claude, through Claude Code), directed by the people
behind Smart Home Guide. Code written that way can be confidently wrong, so the project does not
ask you to take it on trust. Instead:

- **Every plant range names a source.** AI is never the source of a number. A species without
  one is not added.
- **Every change goes through CI:** Biome lint, a strict TypeScript check, unit tests that render
  the shipped bundle, a coverage floor, CodeQL, a dependency review and a check that
  `dist/` is exactly what the source builds to.
- **Dependabot** proposes dependency and Action updates daily, and the same checks gate them.
- **Actions are pinned to commit hashes** and the workflows are linted with zizmor.
- **Fuzzing:** property-based tests (fast-check) throw random entities, languages and text at the
  card and check that it never crashes, never leaks unescaped markup and always renders the same
  output for the same input.

If you find something wrong, an [issue](https://github.com/smart-home-guide-blog/ha-plant-care-card/issues)
is the fastest way to get it fixed.

## 🛠️ For tinkerers

```sh
npm ci
npm run verify
```

`verify` runs lint, the TypeScript check, the build, the tests, the coverage floor and a version
consistency check. The build bundles `data/species.json` and `src/ha-plant-care-card.ts` into
`dist/ha-plant-care-card.js`, which is committed because that is the file HACS installs.
`preview.html` renders the card with mock data: build first, then serve the repository root with
any static server and play with it without Home Assistant.

**Not done yet:** per-sensor calibration (cheap capacitive soil probes are not on a common
scale, so "30 %" on one is not "30 %" on another), and fetching species from Open Plantbook while
the card runs.

## ❤️ Made by Smart Home Guide

From the people behind Smart Home Guide, a blog about building a smart house around Home
Assistant. Guides, product research and build notes live at
**[smarthomeguide.blog](https://smarthomeguide.blog/)**.

If this card saved a plant, a ⭐ on the repo is the best thank-you.

## 📄 License

[MIT](LICENSE)
