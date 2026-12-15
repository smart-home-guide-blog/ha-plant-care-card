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

**Who it is for:** you own a plant sensor, you can see its numbers in Home Assistant, and you
want the dashboard to tell you whether the plant is fine.

## ✨ Why you'll like it

- 🧩 **Nothing else to install.** Add the card, pick your plant, pick your sensors. There is no
  plant integration to set up, no device to create and no restart. The 23 built-in species need
  nothing else. The [Open Plantbook integration](https://github.com/Olen/home-assistant-openplantbook)
  is optional, for species outside the built-in list.
- 🔌 **Works with the sensors you already own.** Bluetooth plant sensors (Xiaomi and friends),
  Zigbee, ESPHome, anything that shows up as a sensor entity in Home Assistant.
- 🧠 **It knows your plant from the first second.** Ideal ranges for moisture, temperature, light
  and nutrients, drawn right under every value, with a marker showing where your plant is today.
  23 popular houseplants are built in and work straight away. For anything else, the optional
  [Open Plantbook](https://open.plantbook.io/) integration adds thousands more species.
- 🚦 **Instant verdict.** Every reading is OK, LOW or HIGH. No more squinting at graphs.
- ☀️ **Light is judged on averages.** A lux sensor reads zero at night and spikes in direct sun, so
  the light row shows the daylight average of the last day, week and month and judges the week.
- 💬 **Advice, not just data.** When something is off, the card says what to change.
- 🔍 **It shows its working.** The card names where each range came from. When there is no range
  for a reading, it says "no species data" instead of judging it against a number somebody made
  up (see [Honest by design](#-honest-by-design)).
- 🖼️ **Feels like a plant, not a spreadsheet.** Add a photo of your plant, and the card shows
  which room it lives in.
- 📈 **Tap any row** to open the normal Home Assistant history for that sensor.
- 🌍 **Your language.** The card follows the language of your Home Assistant, in 20 languages
  (see below), including right-to-left Arabic.
- 🎛️ **Visual editor.** Pick sensors from a list. No YAML required (YAML works too).
- 🔋 **Battery included.** Know when the sensor itself needs a new coin cell.
- 🔒 **Private by design.** The card itself makes no network requests and ships no tracking.
  If you use the optional Open Plantbook integration, it runs in your Home Assistant (free
  account) and your sensor readings never leave it.

### 🌗 Light or dark, every plant

![Three species side by side on a light dashboard](https://raw.githubusercontent.com/smart-home-guide-blog/ha-plant-care-card/main/docs/screenshot-species.png)

![The same three cards on a dark dashboard](https://raw.githubusercontent.com/smart-home-guide-blog/ha-plant-care-card/main/docs/screenshot-dark.png)

### 🌍 Your language

The card uses the language you set in Home Assistant:

English · 简体中文 · 繁體中文 · हिन्दी · Español · Français · العربية · বাংলা · Português · Русский ·
日本語 · Deutsch · Polski · Italiano · 한국어 · Türkçe · Bahasa Indonesia · Nederlands · Українська ·
Tiếng Việt

Any other language falls back to English. Numbers follow your language too (21,5 °C in Polish,
12 000 lx). Plant names are not translated: built-in plants show an English name with the Latin
name in brackets, and species from Open Plantbook show their Latin name.

The translations were written with AI and have **not** been reviewed by native speakers, so some
wording may be off. Corrections are very welcome: each language is one small file in
[`src/locales/`](src/locales/), and a missing string will not compile. To add a language, copy
`en.ts`, translate it and register it in `src/i18n.ts`.

## 🎯 What it does, and what it leaves out

Plant Care Card answers one question well: *is my plant OK right now, and if not, what should I
change?* It deliberately stays small. It does **not** send notifications, schedule care tasks or
keep a plant diary, so it cannot alert you while the dashboard is closed.

## 🚀 Install in a few clicks

**With the Marketplace** (called HACS before Home Assistant 2026.11, recommended):

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=smart-home-guide-blog&repository=ha-plant-care-card&category=plugin)

1. Select the button above, or open the Marketplace and use **Add from link**
2. Paste `https://github.com/smart-home-guide-blog/ha-plant-care-card`
3. Install **Plant Care Card** and reload your browser 🎉

**With HACS before Home Assistant 2026.11:**

1. HACS → ⋮ → **Custom repositories**
2. Paste `https://github.com/smart-home-guide-blog/ha-plant-care-card`, choose **Dashboard**
   (called "Plugin" in older HACS versions)
3. Install **Plant Care Card** and reload your browser 🎉

HACS and the Marketplace add the resource for you.

<details>
<summary>Prefer to install by hand?</summary>

Download `ha-plant-care-card.js` from the latest release, put it in
`/config/www/ha-plant-care-card/` and add `/local/ha-plant-care-card/ha-plant-care-card.js`
as a **JavaScript module** under Settings → Dashboards → Resources.

</details>

## 🪴 Add your first plant

Dashboard → **Add card** → **Plant Care Card**, pick your plant from the species list, choose your
sensors. Done. Your plant is not in the list? Type a few letters in **Search Open Plantbook** (needs
the optional integration, see [Requirements](#-requirements)).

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
| `species` | recommended | A built-in plant (`monstera`, `snake_plant`, ... see [Plants](#-plants)), or any Open Plantbook name: its Latin name in lower case, for example `capsicum annuum` (needs the optional integration). The Latin name of a built-in plant works too. Without it, every row shows the reading and "no species data" |
| `name` | no | Title of the card (defaults to "Plant") |
| `moisture`, `temperature`, `illuminance`, `conductivity`, `battery` | at least one | Your sensor entities. Skip what your sensor does not measure |
| `image` | no | A URL, or a photo picked in the media selector |

One card per plant. Got five plants? Add five cards and put them in a grid. 🪴🪴🪴🪴🪴

## 📋 Requirements

- Home Assistant with dashboards (Lovelace), in the UI editor or in YAML mode.
- Optional: the **[Open Plantbook integration](https://github.com/Olen/home-assistant-openplantbook)**
  with a free [Open Plantbook](https://open.plantbook.io/) account (Settings → Devices & services →
  Add integration → OpenPlantbook, then paste your client ID and secret). The 23 built-in plants
  work without it. With it, the card can also look up any other species. Without it, a species that
  is not built in shows your readings and says what to install.
- At least one numeric sensor entity per plant (soil moisture, temperature, light, conductivity
  or battery). A light sensor needs long-term statistics (a `state_class`) and the Recorder, because
  the card judges light on daylight averages. An hour counts as daylight from 10 lx.
- Tested on **Home Assistant 2026.12.2** in desktop Chrome. Other versions and the mobile apps
  are untested, so if you try one, tell us how it went in an issue.

## 🩺 Troubleshooting

| What you see | What to do |
| --- | --- |
| **Custom element doesn't exist: ha-plant-care-card** | The resource is not loaded. Check Settings → Dashboards → Resources for `ha-plant-care-card.js` (type: JavaScript module), then hard-refresh the browser (Ctrl/Cmd + Shift + R). In the mobile app, clear the app cache |
| **Select at least one sensor entity** | The card needs at least one of `moisture`, `temperature`, `illuminance`, `conductivity` or `battery` |
| **Install the Open Plantbook integration** | That species is not in the built-in list, and the card could not find the integration in Home Assistant. Pick a built-in plant, or install and set up the integration (see Requirements), then wait up to five minutes or reload the dashboard |
| **Could not load this species from Open Plantbook** | The name is not in Open Plantbook (use the editor's search to find the exact name), the account hit its rate limit, or the service was unreachable. The line under the message says what Home Assistant answered. The card tries again after five minutes |
| The light row says **no data** and mentions long-term statistics | Home Assistant keeps statistics only for sensors with a `state_class` (usually `measurement`). Give the light sensor one, or check the Recorder is on. The card never judges light on the reading of the moment |
| A row says **no species data** | No species is chosen, or Open Plantbook has no range for that reading for this species |
| Photo does not show | Use a URL, or pick the image in the media selector. Files from `/config/www/` are served at `/local/...` |
| Numbers look off | Cheap capacitive soil probes are not calibrated to a common scale. Judge the trend, not one absolute value |

## 🌱 Plants

23 plants are built in. Pick one in the editor, or write its key in YAML (`species: monstera`). The
Latin name in lower case works as well (`species: monstera deliciosa`).

| Key | Plant |
| --- | --- |
| `pothos` | Pothos (Epipremnum aureum) |
| `christmas_cactus` | Christmas cactus (Schlumbergera bridgesii) |
| `flaming_katy` | Flaming Katy (Kalanchoe blossfeldiana) |
| `monstera` | Monstera (Monstera deliciosa) |
| `snake_plant` | Snake plant (Sansevieria trifasciata) |
| `zz_plant` | ZZ plant (Zamioculcas zamiifolia) |
| `aloe_vera` | Aloe vera (Aloe vera) |
| `hoya_carnosa` | Wax plant (Hoya carnosa) |
| `spider_plant` | Spider plant (Chlorophytum comosum) |
| `moth_orchid` | Moth orchid (Phalaenopsis) |
| `jade_plant` | Jade plant (Crassula ovata) |
| `corn_plant` | Corn plant (Dracaena fragrans) |
| `chinese_money_plant` | Chinese money plant (Pilea peperomioides) |
| `money_tree` | Money tree (Pachira macrocarpa) |
| `heartleaf_philodendron` | Heartleaf philodendron (Philodendron hederaceum) |
| `rubber_plant` | Rubber plant (Ficus elastica) |
| `weeping_fig` | Weeping fig (Ficus benjamina) |
| `fiddle_leaf_fig` | Fiddle-leaf fig (Ficus lyrata) |
| `dragon_tree` | Dragon tree (Dracaena marginata) |
| `boston_fern` | Boston fern (Nephrolepis exaltata 'Bostoniensis') |
| `yucca` | Yucca (Yucca elephantipes) |
| `umbrella_plant` | Dwarf umbrella tree (Schefflera arboricola) |
| `peace_lily` | Peace lily (Spathiphyllum 'Green Giant') |

Every other species in [Open Plantbook](https://open.plantbook.io/) works through the optional
integration: use **Search Open Plantbook** in the card editor, or write the name yourself, the Latin
name in lower case, for example `capsicum annuum`.

The list is a start, chosen by hand among common houseplants, not a measure of popularity.

**Is your plant missing?** [Open an issue](https://github.com/smart-home-guide-blog/ha-plant-care-card/issues/new)
with its name (the Latin name is best) and we will add it to the built-in list. Every added plant
gets its ranges checked against a published source, so it can take a little while. In the
meantime, the optional Open Plantbook integration can already look it up.

## 🔍 Honest by design

Every range this card shows is the record [Open Plantbook](https://open.plantbook.io/) holds for
that species, and the card names it ("Source: Open Plantbook (species)"). The built-in list is
those records copied once, by value, from the Open Plantbook API (read on 2026-12-14), and each
entry names its record. Temperature was also checked against independent university extension
services and botanical gardens ([method and raw findings](docs/source-check/README.md)). A bound is
replaced only when at least three institutions agree with each other within 6 °C and their median
differs from Open Plantbook by more than 3 °C. That has happened twice (hoya maximum 24 °C,
heartleaf philodendron minimum 16 °C), and both entries list their sources. Soil moisture and
conductivity stay as Open Plantbook has them: no independent source states soil moisture in
percent, and conductivity appears only in single commercial-production sources. The card invents no numbers: a reading with no range is shown as "no
species data" instead of being judged against a number somebody made up. 🙅

Ranges describe typical conditions for a species. They are a very good starting point, but a
plant on a bright, dry windowsill may want something different.

Thanks to the Open Plantbook maintainers and contributors. If you run Open Plantbook and want an
entry changed, credited differently or removed, open an issue and it is done.

## 🤖 Built with AI, checked by machines

This card is written with AI assistance (Claude, through Claude Code), directed by the people
behind Smart Home Guide. Code written that way can be confidently wrong, so the project does not
ask you to take it on trust. Instead:

- **Every plant range comes from Open Plantbook**, either copied by value into the built-in list
  with its record named, or read through your own integration. The only exceptions are two
  temperature bounds replaced by what three agreeing institutions publish, each listed with its
  sources (see [Honest by design](#-honest-by-design)). AI is never the source of a number.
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
consistency check. The build bundles `src/ha-plant-care-card.ts` into
`dist/ha-plant-care-card.js`, which is committed because that is the file HACS installs.
`preview.html` renders the card with mock data: build first, then serve the repository root with
any static server and play with it without Home Assistant.

**Not done yet:** per-sensor calibration (cheap capacitive soil probes are not on a common
scale, so "30 %" on one is not "30 %" on another).

## ❤️ Made by Smart Home Guide

From the people behind Smart Home Guide, a blog about building a smart house around Home
Assistant. Guides, product research and build notes live at
**[smarthomeguide.blog](https://smarthomeguide.blog/)**.

If this card saved a plant, a ⭐ on the repo is the best thank-you.

## 📄 License

[MIT](LICENSE)
