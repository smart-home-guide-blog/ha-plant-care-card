# 🌿 Plant Care Card for Home Assistant

### Your plant sensor shows numbers. This card tells you what to *do*. 💧☀️🌱

![Plant Care Card: a healthy plant and one that needs water and fertilizer](docs/screenshot.png)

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
- 🖼️ **Feels like a plant, not a spreadsheet.** Add a photo of your plant, and the card shows
  which room it lives in.
- 📈 **Tap any row** to open the normal Home Assistant history for that sensor.
- 🎛️ **Visual editor.** Pick sensors from a list. No YAML required (YAML works too).
- 🔋 **Battery included.** Know when the sensor itself needs a new coin cell.
- 🔒 **Private by design.** No cloud, no account, no outside requests. Everything runs inside
  your Home Assistant.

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
anything you cannot source.

## 🔍 Honest by design

Every range in this card comes from a named source, [Open Plantbook](https://open.plantbook.io/),
an open plant database. That is why there are only three plants for now: a species without a
source is not added, and a reading with no range is shown as "no species data" instead of being
judged against a number somebody made up. 🙅

Ranges describe typical conditions for a species. They are a very good starting point, but a
plant on a bright, dry windowsill may want something different.

Thanks to the Open Plantbook maintainers and contributors. If you run Open Plantbook and want an
entry changed, credited differently or removed, open an issue and it is done.

## 🛠️ For tinkerers

```sh
node scripts/build.mjs
```

Bundles `data/species.json` and `src/ha-plant-care-card.js` into `dist/ha-plant-care-card.js`.
`preview.html` renders the card with mock data: serve the repository root with any static
server and play with it without Home Assistant.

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
