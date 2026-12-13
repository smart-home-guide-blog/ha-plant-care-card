"use strict";
(() => {
  // data/species.json
  var species_default = {
    _note: "Ranges come from Open Plantbook (https://open.plantbook.io/); the source field names the entry used. A parameter with no range is left out on purpose. Every entry needs a source.",
    pothos: {
      name: "Pothos (Epipremnum aureum)",
      source: "Open Plantbook (epipremnum aureum)",
      moisture: {
        min: 15,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 500,
        max: 12e3,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    christmas_cactus: {
      name: "Christmas cactus (Schlumbergera bridgesii)",
      source: "Open Plantbook (schlumbergera bridgesii)",
      moisture: {
        min: 20,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 1200,
        max: 3e4,
        unit: "lx"
      },
      conductivity: {
        min: 200,
        max: 2e3,
        unit: "µS/cm"
      }
    },
    flaming_katy: {
      name: "Flaming Katy (Kalanchoe blossfeldiana)",
      source: "Open Plantbook (kalanchoe blossfeldiana)",
      moisture: {
        min: 7,
        max: 60,
        unit: "%"
      },
      temperature: {
        min: 10,
        max: 32,
        unit: "°C"
      },
      illuminance: {
        min: 3e3,
        max: 6e4,
        unit: "lx"
      },
      conductivity: {
        min: 350,
        max: 2e3,
        unit: "µS/cm"
      }
    }
  };

  // src/ha-plant-care-card.ts
  var CARD_TAG = "ha-plant-care-card";
  var EDITOR_TAG = "ha-plant-care-card-editor";
  var CARD_VERSION = "0.5.1";
  var SPECIES = Object.fromEntries(
    Object.entries(species_default).filter(([key]) => !key.startsWith("_"))
  );
  var PARAMS = ["moisture", "temperature", "illuminance", "conductivity"];
  var SENSOR_KEYS = [...PARAMS, "battery"];
  var LABELS = {
    moisture: "Soil moisture",
    temperature: "Temperature",
    illuminance: "Light",
    conductivity: "Nutrients (EC)",
    battery: "Battery"
  };
  var UNAVAILABLE_STATES = ["unavailable", "unknown", "none", ""];
  var STATUS_OK = "ok";
  var STATUS_LOW = "low";
  var STATUS_HIGH = "high";
  var STATUS_UNKNOWN = "unknown";
  var MEDIA_URL_LIFETIME_SECONDS = 3600;
  var MEDIA_URL_REFRESH_MS = 50 * 60 * 1e3;
  var MEDIA_URL_RETRY_MS = 60 * 1e3;
  var BAR_ZONE_START_PERCENT = 25;
  var BAR_ZONE_WIDTH_PERCENT = 50;
  var SVG_OPEN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var SVG_ACTION_OPEN = SVG_OPEN.replace('width="18" height="18"', 'width="26" height="26"');
  var DROP_PATH = '<path d="M12 3C12 3 5.5 10.5 5.5 15a6.5 6.5 0 0 0 13 0C18.5 10.5 12 3 12 3z"/>';
  var SUN_PATH = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  var LEAF_PATH = '<path d="M20 4C10 4 4 9 4 16c0 1.5.4 2.9 1 4 1.1.6 2.5 1 4 1 7 0 11-6 11-17z"/><path d="M4 20c2-5 5-8 9-10"/>';
  var ICONS = {
    moisture: `${SVG_OPEN}${DROP_PATH}</svg>`,
    temperature: `${SVG_OPEN}<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/></svg>`,
    illuminance: `${SVG_OPEN}${SUN_PATH}</svg>`,
    conductivity: `${SVG_OPEN}${LEAF_PATH}</svg>`,
    battery: `${SVG_OPEN}<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/></svg>`,
    ok: `${SVG_OPEN}<path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
    low: `${SVG_OPEN}<path d="M12 5v14M6 13l6 6 6-6"/></svg>`,
    high: `${SVG_OPEN}<path d="M12 19V5M6 11l6-6 6 6"/></svg>`,
    warn: `${SVG_OPEN}<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/></svg>`,
    pin: `${SVG_OPEN}<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>`,
    history: `${SVG_OPEN}<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/></svg>`,
    unknown: `${SVG_OPEN}<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/></svg>`
  };
  var ACTION_ICONS = {
    waterAdd: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M12 12v6M9 15h6"/></svg>`,
    waterStop: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M4 4l16 16"/></svg>`,
    warm: `${SVG_ACTION_OPEN}<path d="M12 22c4 0 7-3 7-7 0-3-2-5-3.5-7C14.5 10 14 11 13 11c0-3-1-6-4-9 0 4-4 6-4 12 0 4 3 8 7 8z"/></svg>`,
    cool: `${SVG_ACTION_OPEN}<path d="M12 2v20M4.2 7l15.6 10M4.2 17L19.8 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/></svg>`,
    sunAdd: `${SVG_ACTION_OPEN}${SUN_PATH}</svg>`,
    shade: `${SVG_ACTION_OPEN}<path d="M7 18a4.5 4.5 0 1 1 1-8.9A6 6 0 0 1 19.5 11 3.5 3.5 0 0 1 18 18z"/></svg>`,
    feed: `${SVG_ACTION_OPEN}${LEAF_PATH}</svg>`,
    flush: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M12 11v6M9.5 14.5L12 17l2.5-2.5"/></svg>`
  };
  var ADVICE = {
    moisture: {
      low: { icon: "waterAdd", title: "Water the plant", detail: "The soil is drier than this species likes." },
      high: { icon: "waterStop", title: "Let the soil dry out", detail: "Hold off watering and check drainage." }
    },
    temperature: {
      low: { icon: "warm", title: "Move it somewhere warmer", detail: "Keep it away from drafts and cold windows." },
      high: { icon: "cool", title: "Move it away from heat", detail: "Avoid radiators and direct midday sun." }
    },
    illuminance: {
      low: { icon: "sunAdd", title: "Give it more light", detail: "Move it closer to a window or add a grow light." },
      high: {
        icon: "shade",
        title: "Shade it from direct sun",
        detail: "Move it back from the window or use a curtain."
      }
    },
    conductivity: {
      low: { icon: "feed", title: "Fertilize lightly", detail: "Nutrient level in the soil is low." },
      high: { icon: "flush", title: "Flush the soil with water", detail: "Pause fertilizer until the level drops." }
    }
  };
  function escapeHtml(text) {
    return String(text ?? "").replace(
      /[&<>"']/g,
      (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char] ?? char
    );
  }
  function evaluate(rawState, range) {
    if (UNAVAILABLE_STATES.includes(String(rawState).toLowerCase()) || !range) {
      return STATUS_UNKNOWN;
    }
    const value = Number.parseFloat(rawState);
    if (Number.isNaN(value)) {
      return STATUS_UNKNOWN;
    }
    if (typeof range.min === "number" && value < range.min) {
      return STATUS_LOW;
    }
    if (typeof range.max === "number" && value > range.max) {
      return STATUS_HIGH;
    }
    return STATUS_OK;
  }
  function formatRange(range) {
    const unit = escapeHtml(range.unit ?? "");
    const hasMin = typeof range.min === "number";
    const hasMax = typeof range.max === "number";
    if (hasMin && hasMax) {
      return `${range.min}–${range.max} ${unit}`;
    }
    return hasMin ? `at least ${range.min} ${unit}` : `up to ${range.max} ${unit}`;
  }
  function isBounded(range) {
    return range !== void 0 && typeof range.min === "number" && typeof range.max === "number" && range.max !== range.min;
  }
  function markerPercent(rawState, range) {
    const value = Number.parseFloat(rawState);
    if (Number.isNaN(value) || !isBounded(range)) {
      return 50;
    }
    const relative = (value - range.min) / (range.max - range.min);
    return Math.max(0, Math.min(100, BAR_ZONE_START_PERCENT + relative * BAR_ZONE_WIDTH_PERCENT));
  }
  function speciesOptions() {
    return Object.entries(SPECIES).map(([key, value]) => ({ value: key, label: value.name }));
  }
  var PlantCareCard = class extends HTMLElement {
    // Both are always set before _render() does anything: it returns early until setConfig and hass have run.
    _config;
    _hass;
    _imageCache;
    _imageResolving = false;
    static getConfigElement() {
      return document.createElement(EDITOR_TAG);
    }
    static getStubConfig(hass) {
      const find = (deviceClass) => Object.keys(hass.states).find(
        (id) => id.startsWith("sensor.") && hass.states[id]?.attributes.device_class === deviceClass
      );
      return {
        name: "My plant",
        species: speciesOptions()[0]?.value,
        moisture: find("moisture") ?? "",
        temperature: find("temperature") ?? "",
        illuminance: find("illuminance") ?? ""
      };
    }
    setConfig(config) {
      if (!SENSOR_KEYS.some((key) => config[key])) {
        throw new Error("Select at least one sensor entity");
      }
      this._config = config;
      this._render();
    }
    set hass(hass) {
      this._hass = hass;
      this._render();
    }
    getCardSize() {
      return 6;
    }
    _mediaSourceId() {
      const image = this._config.image;
      if (image && typeof image === "object") {
        return image.media_content_id ?? null;
      }
      return typeof image === "string" && image.startsWith("media-source://") ? image : null;
    }
    _imageSource() {
      const mediaId = this._mediaSourceId();
      if (!mediaId) {
        return typeof this._config.image === "string" ? this._config.image : "";
      }
      const cached = this._imageCache;
      if (cached && cached.id === mediaId && Date.now() < cached.expiresAt) {
        return cached.url;
      }
      if (!this._imageResolving) {
        this._imageResolving = true;
        this._hass.callWS({
          type: "media_source/resolve_media",
          media_content_id: mediaId,
          expires: MEDIA_URL_LIFETIME_SECONDS
        }).then(({ url }) => {
          this._imageCache = { id: mediaId, url, expiresAt: Date.now() + MEDIA_URL_REFRESH_MS };
        }).catch(() => {
          this._imageCache = { id: mediaId, url: "", expiresAt: Date.now() + MEDIA_URL_RETRY_MS };
        }).finally(() => {
          this._imageResolving = false;
          this._render();
        });
      }
      return cached?.id === mediaId ? cached.url : "";
    }
    _ensureShadow() {
      if (this.shadowRoot) {
        return this.shadowRoot;
      }
      const root = this.attachShadow({ mode: "open" });
      const openMoreInfo = (event) => {
        const row = event.target?.closest("[data-entity]");
        if (!row) {
          return;
        }
        event.preventDefault();
        this.dispatchEvent(
          new CustomEvent("hass-more-info", {
            detail: { entityId: row.dataset.entity },
            bubbles: true,
            composed: true
          })
        );
      };
      root.addEventListener("click", openMoreInfo);
      root.addEventListener("keydown", (event) => {
        const { key } = event;
        if (key === "Enter" || key === " ") {
          openMoreInfo(event);
        }
      });
      return root;
    }
    _areaName() {
      const { entities, devices, areas } = this._hass;
      for (const key of SENSOR_KEYS) {
        const entityId = this._config[key];
        const entry = entityId ? entities?.[entityId] : void 0;
        const deviceId = entry?.device_id;
        const areaId = entry?.area_id ?? (deviceId ? devices?.[deviceId]?.area_id : void 0);
        const name = areaId ? areas?.[areaId]?.name : void 0;
        if (name) {
          return name;
        }
      }
      return null;
    }
    _readSensor(key) {
      const entityId = this._config[key];
      const state = entityId ? this._hass.states[entityId] : void 0;
      return {
        value: state ? state.state : "unavailable",
        unit: state?.attributes?.unit_of_measurement ?? ""
      };
    }
    _render() {
      if (!this._config || !this._hass) {
        return;
      }
      const root = this._ensureShadow();
      const config = this._config;
      const species = config.species ? SPECIES[config.species] : void 0;
      const rows = PARAMS.filter((param) => config[param]).map((param) => {
        const { value, unit } = this._readSensor(param);
        const range = species?.[param];
        return { param, value, unit, range, status: evaluate(value, range) };
      });
      const problems = rows.filter((row) => row.status === STATUS_LOW || row.status === STATUS_HIGH);
      const battery = config.battery ? this._readSensor("battery") : null;
      let summary;
      if (!species) {
        summary = `<div class="summary info">${ICONS.unknown}Pick a species in the card editor to compare.</div>`;
      } else if (problems.length === 0) {
        const checkedCount = rows.filter((row) => row.status !== STATUS_UNKNOWN).length;
        if (checkedCount === 0) {
          summary = `<div class="summary info">${ICONS.unknown}No readings to compare yet.</div>`;
        } else if (checkedCount < rows.length) {
          summary = `<div class="summary info">${ICONS.ok}${checkedCount} of ${rows.length} checked, all fine. The rest has no species data or no reading.</div>`;
        } else {
          summary = `<div class="summary ok">${ICONS.ok}All good. Conditions fit this species.</div>`;
        }
      } else {
        summary = `<div class="summary warn">${ICONS.warn}${problems.length === 1 ? "1 thing needs attention." : `${problems.length} things need attention.`}</div>`;
      }
      const rowsHtml = rows.map((row) => {
        const action = row.status === STATUS_LOW || row.status === STATUS_HIGH ? ADVICE[row.param][row.status] : null;
        const advice = action ? `<div class="advice"><span class="aico">${ACTION_ICONS[action.icon]}</span><div><div class="atitle">${action.title}</div><div class="adetail">${action.detail}</div></div></div>` : "";
        const rangeText = row.range ? formatRange(row.range) : "no species data";
        const shown = row.status === STATUS_UNKNOWN && UNAVAILABLE_STATES.includes(String(row.value).toLowerCase()) ? "–" : `${escapeHtml(row.value)} ${escapeHtml(row.unit)}`;
        return `
        <div class="row ${row.status}">
          <div class="head" role="button" tabindex="0" data-entity="${escapeHtml(config[row.param])}" aria-label="${LABELS[row.param]}, show history"><span class="lbl"><span class="ico">${ICONS[row.param]}</span>${LABELS[row.param]}</span><span class="val"><b>${shown}</b><span class="hist">${ICONS.history}</span></span></div>
          ${isBounded(row.range) ? `<div class="bar"><div class="zone"></div><div class="tick" style="left:${markerPercent(row.value, row.range)}%"></div></div>` : ""}
          <div class="meta"><span>ideal ${rangeText}</span><span class="tag">${ICONS[row.status]}${row.status}</span></div>
          ${advice}
        </div>`;
      }).join("");
      const imageSource = this._imageSource();
      const photo = imageSource ? `<img src="${escapeHtml(imageSource)}" alt="${escapeHtml(config.name ?? "Plant")}">` : `<div class="ph" aria-hidden="true">🌱</div>`;
      const batteryHtml = battery && !UNAVAILABLE_STATES.includes(battery.value.toLowerCase()) ? `<span class="lbl"><span class="ico">${ICONS.battery}</span>Sensor battery ${escapeHtml(battery.value)} ${escapeHtml(battery.unit)}</span>` : "";
      let notice = "";
      if (species?.placeholder) {
        notice = "Species ranges are example values, not verified.";
      } else if (species?.source) {
        notice = `Source: ${escapeHtml(species.source)}`;
      }
      const areaName = this._areaName();
      const areaHtml = areaName ? `<span class="area">${ICONS.pin}${escapeHtml(areaName)}</span>` : "";
      const noticeHtml = notice ? `<div class="notice">${notice}</div>` : "";
      root.innerHTML = `
      <style>
        :host { display:block; }
        .card { background: var(--ha-card-background, var(--card-background-color, #fff)); border-radius: var(--ha-card-border-radius, 14px);
          box-shadow: var(--ha-card-box-shadow, 0 1px 4px rgba(0,0,0,.18)); overflow:hidden;
          font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif); color: var(--primary-text-color, #212121); }
        .top { display:flex; gap:14px; padding:16px; align-items:center; }
        .top img, .ph { width:72px; height:72px; border-radius:12px; object-fit:cover; background:#e6efe6;
          display:flex; align-items:center; justify-content:center; font-size:36px; }
        .titleline { display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; }
        .name { font-size:18px; font-weight:600; }
        .area { display:inline-flex; align-items:center; gap:4px; font-size:12px; padding:2px 8px; border-radius:10px;
          background: var(--secondary-background-color, #eee); color: var(--secondary-text-color, #555); }
        .area svg { width:14px; height:14px; }
        .species { color: var(--secondary-text-color, #666); font-size:13px; }
        .summary { display:flex; align-items:center; gap:8px; margin:0 16px 8px; padding:8px 12px; border-radius:8px; font-size:13px; }
        .summary.ok { background:#e3f3e5; color:#1b5e20; }
        .summary.warn { background:#fdecc8; color:#7a4a00; }
        .summary.info { background:#e8eaf0; color:#37474f; }
        .row { padding:8px 16px 10px; }
        .head { display:flex; justify-content:space-between; align-items:center; font-size:14px; cursor:pointer; border-radius:6px; }
        .head:focus-visible { outline:2px solid var(--primary-color, #03a9f4); outline-offset:2px; }
        .val { display:inline-flex; align-items:center; gap:8px; }
        .hist { display:inline-flex; color: var(--secondary-text-color, #666); }
        .lbl { display:inline-flex; align-items:center; gap:8px; }
        .ico { display:inline-flex; color:#2e7d32; }
        .row.low .ico, .row.high .ico { color:#e65100; }
        .row.unknown .ico { color:#9e9e9e; }
        .bar { position:relative; height:8px; border-radius:4px; background: var(--divider-color, #e0e0e0); margin:8px 0 4px; }
        .zone { position:absolute; left:${BAR_ZONE_START_PERCENT}%; width:${BAR_ZONE_WIDTH_PERCENT}%; top:0; bottom:0; background:#a5d6a7; border-radius:4px; }
        .tick { position:absolute; top:50%; width:5px; height:20px; transform:translate(-50%, -50%); border-radius:2px; background:#2e7d32;
          box-shadow:0 0 0 2px var(--ha-card-background, var(--card-background-color, #fff)); }
        .row.low .tick, .row.high .tick { background:#e65100; }
        .row.unknown .tick { background:#9e9e9e; }
        .head + .meta { margin-top:4px; }
        .meta { display:flex; justify-content:space-between; font-size:12px; color: var(--secondary-text-color, #666); }
        .tag { display:inline-flex; align-items:center; gap:4px; text-transform:uppercase; letter-spacing:.04em; }
        .tag svg { width:14px; height:14px; }
        .row.low .tag, .row.high .tag { color:#e65100; font-weight:600; }
        .advice { display:flex; align-items:center; gap:12px; margin-top:8px; padding:10px 12px; border-radius:10px; background:#fff3e0; color:#5d3200; }
        .aico { display:inline-flex; flex:none; width:40px; height:40px; align-items:center; justify-content:center; border-radius:50%; background:#e65100; color:#fff; }
        .atitle { font-size:15px; font-weight:700; }
        .adetail { font-size:12.5px; opacity:.85; margin-top:1px; }
        .foot { padding:8px 16px 4px; font-size:12px; color: var(--secondary-text-color, #666); }
        .notice { padding:0 16px 12px; font-size:11px; color: var(--secondary-text-color, #888); }
      </style>
      <div class="card">
        <div class="top">${photo}<div><div class="titleline"><span class="name">${escapeHtml(config.name ?? "Plant")}</span>${areaHtml}</div>
          <div class="species">${species ? escapeHtml(species.name) : "No species selected"}</div></div></div>
        ${summary}
        ${rowsHtml}
        <div class="foot">${batteryHtml}</div>
        ${noticeHtml}
      </div>`;
    }
  };
  var PlantCareCardEditor = class extends HTMLElement {
    _config;
    _hass;
    _form;
    setConfig(config) {
      this._config = config;
      this._render();
    }
    set hass(hass) {
      this._hass = hass;
      if (this._form) {
        this._form.hass = hass;
      }
    }
    _schema() {
      const entity = (name, deviceClass) => ({
        name,
        selector: { entity: { domain: "sensor", ...deviceClass ? { device_class: deviceClass } : {} } }
      });
      return [
        { name: "name", selector: { text: {} } },
        { name: "species", selector: { select: { mode: "dropdown", options: speciesOptions() } } },
        { name: "image", selector: { media: { accept: ["image/*"] } } },
        entity("moisture", "moisture"),
        entity("temperature", "temperature"),
        entity("illuminance", "illuminance"),
        entity("conductivity"),
        entity("battery", "battery")
      ];
    }
    _render() {
      if (!this._form) {
        const form = document.createElement("ha-form");
        this._form = form;
        form.computeLabel = (schema) => ({
          name: "Plant name",
          species: "Species",
          image: "Photo (choose or upload an image)",
          moisture: "Soil moisture sensor",
          temperature: "Temperature sensor",
          illuminance: "Light sensor",
          conductivity: "Nutrients (conductivity) sensor",
          battery: "Sensor battery"
        })[schema.name] ?? schema.name;
        form.addEventListener("value-changed", (event) => {
          this.dispatchEvent(
            new CustomEvent("config-changed", {
              detail: { config: event.detail.value },
              bubbles: true,
              composed: true
            })
          );
        });
        this.appendChild(form);
      }
      this._form.hass = this._hass;
      this._form.data = this._config;
      this._form.schema = this._schema();
    }
  };
  customElements.define(CARD_TAG, PlantCareCard);
  customElements.define(EDITOR_TAG, PlantCareCardEditor);
  window.customCards = window.customCards ?? [];
  window.customCards.push({
    type: CARD_TAG,
    name: "Plant Care Card",
    description: "Compares plant sensor readings with the requirements of the chosen species.",
    preview: false
  });
  console.info(
    `%c PLANT-CARE-CARD %c ${CARD_VERSION} `,
    "color:white;background:#2e7d32;font-weight:700",
    "color:#2e7d32"
  );
})();
