import {
  formatIssues,
  formatPartial,
  type Language,
  type Param,
  resolveLanguage,
  type SensorKey,
  STRINGS,
  type Strings,
} from "./i18n.ts";
import {
  describeFailure,
  entityIdFor,
  type LookupFailure,
  normalizePid,
  type Range,
  type Species,
  searchOptions,
  speciesFromData,
} from "./plantbook.ts";
import { bundledOptions, bundledSpecies } from "./species.ts";

type Status = "ok" | "low" | "high" | "unknown";

interface HassState {
  state: string;
  attributes: { unit_of_measurement?: string; device_class?: string; [key: string]: unknown };
}

// What the card knows about its species right now. "ready" is the only state with ranges to judge by.
type SpeciesState =
  | { status: "none" }
  | { status: "loading" }
  | { status: "ready"; species: Species }
  | { status: "error"; kind: LookupFailure; message: string };

type Lookup =
  | { pid: string; status: "loading" }
  | { pid: string; status: "ready"; species: Species }
  | { pid: string; status: "error"; kind: LookupFailure; message: string; retryAt: number };

interface Hass {
  language?: string;
  states: Record<string, HassState>;
  entities?: Record<string, { area_id?: string; device_id?: string }>;
  devices?: Record<string, { area_id?: string }>;
  areas?: Record<string, { name?: string }>;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
}

type CardConfig = Partial<Record<SensorKey, string>> & {
  type?: string;
  name?: string;
  species?: string;
  image?: string | { media_content_id?: string };
};

interface HaForm extends HTMLElement {
  hass?: Hass;
  data?: CardConfig;
  schema?: unknown[];
  computeLabel?: (schema: { name: string }) => string;
  computeHelper?: (schema: { name: string }) => string;
}

interface Row {
  param: Param;
  value: string;
  unit: string;
  range: Range | undefined;
  status: Status;
  /** Light only: the value the verdict was made on, as a string (the 7-day average). */
  judged?: string;
  averages?: LightAverages;
}

/** Daylight averages of the light sensor over the last day, week and month. Missing = no daylight hour in the window. */
interface LightAverages {
  day: number | undefined;
  week: number | undefined;
  month: number | undefined;
}

type LightStats =
  | { entity: string; status: "loading" }
  | { entity: string; status: "ready"; averages: LightAverages; refreshAt: number }
  | { entity: string; status: "error"; refreshAt: number };

interface StatisticPoint {
  start?: number | string;
  mean?: number | null;
}

declare global {
  interface Window {
    customCards?: unknown[];
  }
}

const CARD_TAG = "ha-plant-care-card";
const EDITOR_TAG = "ha-plant-care-card-editor";
const CARD_VERSION = "0.8.0";

// A failed lookup is tried again after this long, so installing the integration needs no page reload.
const LOOKUP_RETRY_MS = 5 * 60 * 1000;
const SEARCH_DEBOUNCE_MS = 500;
const SEARCH_MIN_LENGTH = 2;

// Light is judged on averages from Home Assistant's long-term statistics, not on the reading of the
// moment: a sensor that says 0 lx at night or 40000 lx for a minute of direct sun says little about the plant.
const LIGHT_STATS_REFRESH_MS = 30 * 60 * 1000;
const LIGHT_STATS_RETRY_MS = 5 * 60 * 1000;
const LIGHT_STATS_WINDOW_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
// An hour counts as daylight when its mean is at least this. Night hours would otherwise pull every average
// far below any species minimum, and the species ranges describe the light a plant gets while it is lit.
const DAYLIGHT_MIN_LX = 10;
const LIGHT_VERDICT_PERIOD: keyof LightAverages = "week";

const PARAMS: readonly Param[] = ["moisture", "temperature", "illuminance", "conductivity"];
const SENSOR_KEYS: readonly SensorKey[] = [...PARAMS, "battery"];

const UNAVAILABLE_STATES = ["unavailable", "unknown", "none", ""];

const STATUS_OK = "ok";
const STATUS_LOW = "low";
const STATUS_HIGH = "high";
const STATUS_UNKNOWN = "unknown";

// Signed media URLs expire; ask for an hour and re-resolve a little before that.
const MEDIA_URL_LIFETIME_SECONDS = 3600;
const MEDIA_URL_REFRESH_MS = 50 * 60 * 1000;
const MEDIA_URL_RETRY_MS = 60 * 1000;

const BAR_ZONE_START_PERCENT = 25;
const BAR_ZONE_WIDTH_PERCENT = 50;

const SVG_OPEN =
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const SVG_ACTION_OPEN = SVG_OPEN.replace('width="18" height="18"', 'width="26" height="26"');
const DROP_PATH = '<path d="M12 3C12 3 5.5 10.5 5.5 15a6.5 6.5 0 0 0 13 0C18.5 10.5 12 3 12 3z"/>';
const SUN_PATH =
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
const LEAF_PATH =
  '<path d="M20 4C10 4 4 9 4 16c0 1.5.4 2.9 1 4 1.1.6 2.5 1 4 1 7 0 11-6 11-17z"/><path d="M4 20c2-5 5-8 9-10"/>';

const ICONS = {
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
  unknown: `${SVG_OPEN}<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/></svg>`,
};

const ACTION_ICONS = {
  waterAdd: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M12 12v6M9 15h6"/></svg>`,
  waterStop: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M4 4l16 16"/></svg>`,
  warm: `${SVG_ACTION_OPEN}<path d="M12 22c4 0 7-3 7-7 0-3-2-5-3.5-7C14.5 10 14 11 13 11c0-3-1-6-4-9 0 4-4 6-4 12 0 4 3 8 7 8z"/></svg>`,
  cool: `${SVG_ACTION_OPEN}<path d="M12 2v20M4.2 7l15.6 10M4.2 17L19.8 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5"/></svg>`,
  sunAdd: `${SVG_ACTION_OPEN}${SUN_PATH}</svg>`,
  shade: `${SVG_ACTION_OPEN}<path d="M7 18a4.5 4.5 0 1 1 1-8.9A6 6 0 0 1 19.5 11 3.5 3.5 0 0 1 18 18z"/></svg>`,
  feed: `${SVG_ACTION_OPEN}${LEAF_PATH}</svg>`,
  flush: `${SVG_ACTION_OPEN}${DROP_PATH}<path d="M12 11v6M9.5 14.5L12 17l2.5-2.5"/></svg>`,
};

type ActionIcon = keyof typeof ACTION_ICONS;

const ADVICE_ICONS: Record<Param, Record<"low" | "high", ActionIcon>> = {
  moisture: { low: "waterAdd", high: "waterStop" },
  temperature: { low: "warm", high: "cool" },
  illuminance: { low: "sunAdd", high: "shade" },
  conductivity: { low: "feed", high: "flush" },
};

function escapeHtml(text: unknown): string {
  return String(text ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char] ?? char,
  );
}

function isUnavailable(rawState: string): boolean {
  return UNAVAILABLE_STATES.includes(String(rawState).toLowerCase());
}

function evaluate(rawState: string, range: Range | undefined): Status {
  if (isUnavailable(rawState) || !range) {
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

function formatNumber(value: number, language: string, fractionDigits = 0): string {
  return new Intl.NumberFormat(language, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** Numbers follow the user's language (21,5 and 12 000 in Polish); anything else is shown as sent. */
function formatReading(rawState: string, language: string): string {
  const value = Number(rawState);
  if (rawState.trim() === "" || !Number.isFinite(value)) {
    return rawState;
  }
  const decimals = rawState.split(".")[1]?.length ?? 0;
  return formatNumber(value, language, Math.min(decimals, 3));
}

function formatRange(range: Range, t: Strings, language: string): string {
  const unit = range.unit ?? "";
  const hasMin = typeof range.min === "number";
  const hasMax = typeof range.max === "number";
  const min = hasMin ? formatNumber(range.min as number, language) : "";
  const max = hasMax ? formatNumber(range.max as number, language) : "";
  if (hasMin && hasMax) {
    return `${min}–${max} ${unit}`;
  }
  return hasMin ? `${t.atLeast} ${min} ${unit}` : `${t.upTo} ${max} ${unit}`;
}

function isBounded(range: Range | undefined): range is Range & { min: number; max: number } {
  return (
    range !== undefined && typeof range.min === "number" && typeof range.max === "number" && range.max !== range.min
  );
}

/**
 * Where the tick sits on the bar. Light spans orders of magnitude, so it is placed on a log scale:
 * on a linear one, 33 lx and 480 lx against a 500-12000 lx range land on almost the same pixel.
 */
function markerPercent(rawState: string, range: Range | undefined, logScale = false): number {
  const value = Number.parseFloat(rawState);
  if (Number.isNaN(value) || !isBounded(range)) {
    return 50;
  }
  let relative: number;
  if (logScale && range.min > 0) {
    relative =
      value > 0 ? (Math.log10(value) - Math.log10(range.min)) / (Math.log10(range.max) - Math.log10(range.min)) : -1e9;
  } else {
    relative = (value - range.min) / (range.max - range.min);
  }
  return Math.max(0, Math.min(100, BAR_ZONE_START_PERCENT + relative * BAR_ZONE_WIDTH_PERCENT));
}

function statusLabel(row: Row, t: Strings): string {
  if (row.status !== STATUS_UNKNOWN) {
    return t.status[row.status];
  }
  return isUnavailable(row.value) || Number.isNaN(Number.parseFloat(row.value)) ? t.status.noReading : t.status.noData;
}

function pointTime(point: StatisticPoint): number {
  const start = point.start;
  return typeof start === "string" ? Date.parse(start) : (start ?? Number.NaN);
}

/** Mean of the hourly means that count as daylight, per window. Exported only through the card, kept pure for the tests. */
function lightAverages(points: readonly StatisticPoint[], now: number): LightAverages {
  const average = (days: number): number | undefined => {
    const since = now - days * DAY_MS;
    const lit = points.filter((point) => {
      const time = pointTime(point);
      return Number.isFinite(time) && time >= since && typeof point.mean === "number" && point.mean >= DAYLIGHT_MIN_LX;
    });
    if (lit.length === 0) {
      return undefined;
    }
    return lit.reduce((sum, point) => sum + (point.mean as number), 0) / lit.length;
  };
  return { day: average(1), week: average(7), month: average(30) };
}

function periodLabel(unit: "day" | "week" | "month", language: string): string {
  return new Intl.NumberFormat(language, { style: "unit", unit, unitDisplay: "long" }).format(1);
}

const STYLE = `
  :host { display:block; }
  .card {
    --bg: var(--ha-card-background, var(--card-background-color, #fff));
    --fg: var(--primary-text-color, #212121);
    --muted: var(--secondary-text-color, #5f5f5f);
    --ok: #2e7d32;
    --alert: #e65100;
    --ok-text: #1b5e20;
    --alert-text: #8d3b0f;
    --ok-bg: #e3f3e5;
    --alert-bg: #fdecc8;
    --info-bg: #eceff1;
    --zone: #a5d6a7;
    --hover: rgba(127,127,127,.12);
    --press: rgba(127,127,127,.22);
  }
  /* Where color-mix exists, tints and text colors are derived from the theme's own colors,
     so contrast holds in light and dark themes alike. */
  @supports (color: color-mix(in srgb, red, blue)) {
    .card {
      --ok-text: color-mix(in srgb, var(--ok) 55%, var(--fg));
      --alert-text: color-mix(in srgb, var(--alert) 55%, var(--fg));
      --ok-bg: color-mix(in srgb, var(--ok) 14%, var(--bg));
      --alert-bg: color-mix(in srgb, var(--alert) 14%, var(--bg));
      --info-bg: color-mix(in srgb, var(--fg) 8%, var(--bg));
      --zone: color-mix(in srgb, var(--ok) 75%, var(--bg));
      --hover: color-mix(in srgb, var(--fg) 7%, transparent);
      --press: color-mix(in srgb, var(--fg) 14%, transparent);
    }
  }
  .card { min-width:0; background: var(--bg); border-radius: var(--ha-card-border-radius, 14px);
    box-shadow: var(--ha-card-box-shadow, 0 1px 4px rgba(0,0,0,.18)); overflow:hidden;
    font-family: var(--paper-font-body1_-_font-family, Roboto, system-ui, sans-serif); color: var(--fg); }
  .top { display:flex; gap:14px; padding:16px; align-items:center; }
  .top > div { min-width:0; }
  .top img, .ph { flex:none; width:72px; height:72px; border-radius:12px; object-fit:cover; background: var(--ok-bg);
    display:flex; align-items:center; justify-content:center; font-size:36px; }
  .titleline { display:flex; flex-wrap:wrap; align-items:center; gap:4px 10px; }
  .name { font-size:18px; font-weight:600; overflow-wrap:anywhere; }
  .area { display:inline-flex; align-items:center; gap:4px; font-size:12px; padding:2px 8px; border-radius:10px;
    background: var(--secondary-background-color, #eee); color: var(--muted); }
  .area svg { width:14px; height:14px; }
  .species { color: var(--muted); font-size:13px; overflow-wrap:anywhere; }
  .summary { display:flex; align-items:center; gap:8px; margin:0 16px 8px; padding:8px 12px; border-radius:8px; font-size:13px; color: var(--fg); }
  .summary svg { flex:none; }
  .summary.ok { background: var(--ok-bg); color: var(--ok-text); }
  .summary.warn { background: var(--alert-bg); color: var(--alert-text); }
  .summary.info { background: var(--info-bg); }
  .row { padding:2px 16px 10px; }
  .head { display:flex; justify-content:space-between; align-items:center; gap:8px; min-height:40px; margin:0 -8px; padding:0 8px;
    font-size:14px; cursor:pointer; border-radius:8px; }
  @media (hover: hover) { .head:hover { background: var(--hover); } }
  .head:active { background: var(--press); }
  .head:focus-visible { outline:2px solid var(--primary-color, #03a9f4); outline-offset:-2px; }
  .val { display:inline-flex; align-items:center; gap:8px; flex:none; }
  .hist { display:inline-flex; color: var(--muted); }
  .lbl { display:inline-flex; align-items:center; gap:8px; min-width:0; }
  .ico { display:inline-flex; flex:none; color: var(--ok); }
  .row.low .ico, .row.high .ico { color: var(--alert); }
  .row.unknown .ico { color: var(--muted); }
  .bar { position:relative; height:8px; border-radius:4px; background: var(--divider-color, #e0e0e0); margin:4px 0 4px; }
  .zone { position:absolute; inset-inline-start:${BAR_ZONE_START_PERCENT}%; width:${BAR_ZONE_WIDTH_PERCENT}%; top:0; bottom:0; background: var(--zone); border-radius:4px; }
  .tick { position:absolute; top:50%; width:5px; height:20px; transform:translate(-50%, -50%); border-radius:2px; background: var(--ok-text);
    box-shadow:0 0 0 2px var(--bg); }
  .card[dir=rtl] .tick { transform:translate(50%, -50%); }
  .row.low .tick, .row.high .tick { background: var(--alert); }
  .row.unknown .tick { background: var(--muted); }
  .meta { display:flex; justify-content:space-between; gap:8px; font-size:12px; color: var(--muted); }
  .tag { display:inline-flex; align-items:center; gap:4px; text-transform:uppercase; letter-spacing:.04em; }
  .tag svg { width:14px; height:14px; }
  .row.low .tag, .row.high .tag { color: var(--alert-text); font-weight:600; }
  .advice { display:flex; align-items:center; gap:12px; margin-top:8px; padding:10px 12px; border-radius:10px; background: var(--alert-bg); color: var(--fg); }
  .aico { display:inline-flex; flex:none; width:40px; height:40px; align-items:center; justify-content:center; border-radius:50%; background: var(--alert); color:#fff; }
  .atitle { font-size:15px; font-weight:700; }
  .adetail { font-size:13px; margin-top:1px; color: var(--muted); }
  .avgs { display:flex; flex-wrap:wrap; gap:4px 12px; margin-top:4px; font-size:12px; color: var(--muted); }
  .avg { display:inline-flex; align-items:center; gap:4px; }
  .avg svg { width:14px; height:14px; }
  .avg.ok svg { color: var(--ok); }
  .avg.low, .avg.high { color: var(--alert-text); font-weight:600; }
  .foot { padding:8px 16px 4px; font-size:12px; color: var(--muted); }
  .notice { padding:0 16px 12px; font-size:12px; color: var(--muted); }
`;

class PlantCareCard extends HTMLElement {
  // Both are always set before _render() does anything: it returns early until setConfig and hass have run.
  _config!: CardConfig;
  _hass!: Hass;
  _imageCache?: { id: string; url: string; expiresAt: number };
  _imageResolving = false;
  _failedImage = "";
  _lookup?: Lookup;
  _light?: LightStats;
  _renderKey = "";

  static getConfigElement() {
    return document.createElement(EDITOR_TAG);
  }

  static getStubConfig(hass: Hass): CardConfig {
    const find = (deviceClass: string) =>
      Object.keys(hass.states).find(
        (id) => id.startsWith("sensor.") && hass.states[id]?.attributes.device_class === deviceClass,
      );
    return {
      name: "My plant",
      species: "pothos",
      moisture: find("moisture") ?? "",
      temperature: find("temperature") ?? "",
      illuminance: find("illuminance") ?? "",
    };
  }

  setConfig(config: CardConfig): void {
    if (!SENSOR_KEYS.some((key) => config[key])) {
      throw new Error("Select at least one sensor entity");
    }
    this._config = config;
    this._render();
  }

  set hass(hass: Hass) {
    this._hass = hass;
    this._render();
  }

  getCardSize() {
    return 6;
  }

  _mediaSourceId(): string | null {
    const image = this._config.image;
    if (image && typeof image === "object") {
      return image.media_content_id ?? null;
    }
    return typeof image === "string" && image.startsWith("media-source://") ? image : null;
  }

  _imageSource(): string {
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
      this._hass
        .callWS<{ url: string }>({
          type: "media_source/resolve_media",
          media_content_id: mediaId,
          expires: MEDIA_URL_LIFETIME_SECONDS,
        })
        .then(({ url }) => {
          this._imageCache = { id: mediaId, url, expiresAt: Date.now() + MEDIA_URL_REFRESH_MS };
        })
        .catch(() => {
          this._imageCache = { id: mediaId, url: "", expiresAt: Date.now() + MEDIA_URL_RETRY_MS };
        })
        .finally(() => {
          this._imageResolving = false;
          this._render();
        });
    }
    return cached?.id === mediaId ? cached.url : "";
  }

  _ensureShadow(): ShadowRoot {
    if (this.shadowRoot) {
      return this.shadowRoot;
    }
    const root = this.attachShadow({ mode: "open" });
    const openMoreInfo = (event: Event) => {
      const row = (event.target as Element | null)?.closest<HTMLElement>("[data-entity]");
      if (!row) {
        return;
      }
      event.preventDefault();
      this.dispatchEvent(
        new CustomEvent("hass-more-info", {
          detail: { entityId: row.dataset.entity },
          bubbles: true,
          composed: true,
        }),
      );
    };
    root.addEventListener("click", openMoreInfo);
    root.addEventListener("keydown", (event) => {
      const { key } = event as KeyboardEvent;
      if (key === "Enter" || key === " ") {
        openMoreInfo(event);
      }
    });
    return root;
  }

  _areaName(): string | null {
    const { entities, devices, areas } = this._hass;
    for (const key of SENSOR_KEYS) {
      const entityId = this._config[key];
      const entry = entityId ? entities?.[entityId] : undefined;
      const deviceId = entry?.device_id;
      const areaId = entry?.area_id ?? (deviceId ? devices?.[deviceId]?.area_id : undefined);
      const name = areaId ? areas?.[areaId]?.name : undefined;
      if (name) {
        return name;
      }
    }
    return null;
  }

  _readSensor(key: SensorKey): { value: string; unit: string } {
    const entityId = this._config[key];
    const state = entityId ? this._hass.states[entityId] : undefined;
    return {
      value: state ? state.state : "unavailable",
      unit: state?.attributes?.unit_of_measurement ?? "",
    };
  }

  /**
   * The built-in list answers first: it is instant and needs nothing installed. For any other
   * species the Open Plantbook integration in the user's Home Assistant is the optional second
   * source. If it already holds the species, the entity it created is read synchronously. Otherwise
   * it is asked once through the `openplantbook.get` action, which creates that entity for the next
   * render.
   */
  _speciesState(): SpeciesState {
    const pid = normalizePid(this._config.species);
    if (!pid) {
      return { status: "none" };
    }
    const bundled = bundledSpecies(this._config.species);
    if (bundled) {
      return { status: "ready", species: bundled };
    }
    const entity = this._hass.states[entityIdFor(pid)];
    const known = entity ? speciesFromData(entity.attributes, pid) : null;
    if (known) {
      return { status: "ready", species: known };
    }
    const lookup = this._lookup;
    if (lookup && lookup.pid === pid) {
      if (lookup.status === "ready") {
        return { status: "ready", species: lookup.species };
      }
      if (lookup.status === "loading") {
        return { status: "loading" };
      }
      if (Date.now() < lookup.retryAt) {
        return { status: "error", kind: lookup.kind, message: lookup.message };
      }
    }
    this._fetchSpecies(pid);
    return { status: "loading" };
  }

  _fetchSpecies(pid: string): void {
    const hass = this._hass;
    this._lookup = { pid, status: "loading" };
    Promise.resolve()
      .then(() =>
        hass.callWS<{ response?: unknown }>({
          type: "call_service",
          domain: "openplantbook",
          service: "get",
          service_data: { species: pid },
          return_response: true,
        }),
      )
      .then((result) => {
        const species = speciesFromData(result?.response, pid);
        this._settleLookup(
          pid,
          species
            ? { pid, status: "ready", species }
            : { pid, status: "error", kind: "other", message: "", retryAt: Date.now() + LOOKUP_RETRY_MS },
        );
      })
      .catch((error: unknown) => {
        const { kind, message } = describeFailure(error);
        this._settleLookup(pid, { pid, status: "error", kind, message, retryAt: Date.now() + LOOKUP_RETRY_MS });
      });
  }

  _settleLookup(pid: string, outcome: Lookup): void {
    // The user may have picked another species while this one was loading: drop the late answer.
    if (this._lookup?.pid === pid) {
      this._lookup = outcome;
    }
    this._render();
  }

  /**
   * Daylight averages for the light sensor, from long-term statistics. They are fetched once and then
   * refreshed every half hour: statistics are hourly, so asking more often only repeats the answer.
   */
  _lightState(): LightStats | undefined {
    const entityId = this._config.illuminance;
    if (!entityId) {
      return undefined;
    }
    const known = this._light;
    if (known && known.entity === entityId) {
      if (known.status === "loading" || Date.now() < known.refreshAt) {
        return known;
      }
    }
    this._fetchLight(entityId);
    return this._light && this._light.entity === entityId ? this._light : { entity: entityId, status: "loading" };
  }

  _fetchLight(entityId: string): void {
    const hass = this._hass;
    const previous = this._light && this._light.entity === entityId ? this._light : undefined;
    // Keep showing the last good answer while the next one loads, so the card does not flicker back to "no data".
    this._light =
      previous?.status === "ready"
        ? { ...previous, refreshAt: Date.now() + LIGHT_STATS_RETRY_MS }
        : { entity: entityId, status: "loading" };
    const now = Date.now();
    Promise.resolve()
      .then(() =>
        hass.callWS<Record<string, StatisticPoint[]>>({
          type: "recorder/statistics_during_period",
          start_time: new Date(now - LIGHT_STATS_WINDOW_DAYS * DAY_MS).toISOString(),
          statistic_ids: [entityId],
          period: "hour",
          types: ["mean"],
        }),
      )
      .then((result) => {
        const points = result?.[entityId];
        if (!Array.isArray(points) || points.length === 0) {
          throw new Error("no statistics");
        }
        this._settleLight(entityId, {
          entity: entityId,
          status: "ready",
          averages: lightAverages(points, Date.now()),
          refreshAt: Date.now() + LIGHT_STATS_REFRESH_MS,
        });
      })
      .catch(() => {
        this._settleLight(entityId, {
          entity: entityId,
          status: "error",
          refreshAt: Date.now() + LIGHT_STATS_RETRY_MS,
        });
      });
  }

  _settleLight(entityId: string, outcome: LightStats): void {
    // The user may have picked another light sensor while this one was loading: drop the late answer.
    if (this._config.illuminance === entityId) {
      this._light = outcome;
    }
    this._render();
  }

  _summary(language: Language, state: SpeciesState, rows: Row[]): string {
    const t = STRINGS[language];
    const problems = rows.filter((row) => row.status === STATUS_LOW || row.status === STATUS_HIGH);
    if (state.status === "none") {
      return `<div class="summary info">${ICONS.unknown}${t.pickSpecies}</div>`;
    }
    if (state.status === "loading") {
      return `<div class="summary info">${ICONS.unknown}${t.loadingSpecies}</div>`;
    }
    if (state.status === "error") {
      return `<div class="summary info">${ICONS.warn}${state.kind === "integration" ? t.noIntegration : t.lookupFailed}</div>`;
    }
    if (problems.length > 0) {
      return `<div class="summary warn">${ICONS.warn}${formatIssues(language, problems.length)}</div>`;
    }
    const checked = rows.filter((row) => row.status !== STATUS_UNKNOWN).length;
    if (checked === 0) {
      return `<div class="summary info">${ICONS.unknown}${t.noReadings}</div>`;
    }
    if (checked < rows.length) {
      return `<div class="summary info">${ICONS.ok}${formatPartial(language, checked, rows.length)}</div>`;
    }
    return `<div class="summary ok">${ICONS.ok}${t.allGood}</div>`;
  }

  _row(row: Row, t: Strings, language: Language, loading: boolean): string {
    const entityId = this._config[row.param];
    const label = t.labels[row.param];
    const advice = row.status === STATUS_LOW || row.status === STATUS_HIGH ? t.advice[row.param][row.status] : null;
    const adviceHtml = advice
      ? `<div class="advice"><span class="aico">${ACTION_ICONS[ADVICE_ICONS[row.param][row.status as "low" | "high"]]}</span><div><div class="atitle">${advice.title}</div><div class="adetail">${advice.detail}</div></div></div>`
      : "";
    const reading =
      row.status === STATUS_UNKNOWN && isUnavailable(row.value)
        ? "–"
        : `${formatReading(row.value, language)} ${row.unit}`.trim();
    const status = statusLabel(row, t);
    // The accessible name has to carry the value and status: aria-label replaces the visible text.
    const name = `${label}: ${reading}, ${status}, ${t.showHistory}`;
    const bar = isBounded(row.range)
      ? `<div class="bar" aria-hidden="true"><div class="zone"></div><div class="tick" style="inset-inline-start:${markerPercent(row.judged ?? row.value, row.range, row.param === "illuminance")}%"></div></div>`
      : "";
    // While the species is still loading, "no species data" would be a claim the card cannot make yet.
    const missing = loading ? "" : t.noSpeciesData;
    const ideal = row.range
      ? `${t.ideal} <bdi dir="ltr">${escapeHtml(formatRange(row.range, t, language))}</bdi>`
      : missing;
    return `
        <div class="row ${row.status}">
          <div class="head" role="button" tabindex="0" data-entity="${escapeHtml(entityId)}" aria-label="${escapeHtml(name)}"><span class="lbl"><span class="ico">${ICONS[row.param]}</span>${label}</span><span class="val"><b><bdi dir="ltr">${escapeHtml(reading)}</bdi></b><span class="hist">${ICONS.history}</span></span></div>
          ${bar}
          <div class="meta"><span>${ideal}</span><span class="tag">${ICONS[row.status]}${status}</span></div>
          ${this._averagesHtml(row, t, language, loading)}
          ${adviceHtml}
        </div>`;
  }

  _averagesHtml(row: Row, t: Strings, language: Language, loading: boolean): string {
    if (row.param !== "illuminance") {
      return "";
    }
    const entityState = this._light;
    if (!row.averages) {
      // Say why there is no verdict instead of falling back to the reading of the moment.
      return entityState?.status === "error" ? `<div class="avgs">${t.lightNoStats}</div>` : "";
    }
    const periods = [
      ["day", row.averages.day],
      ["week", row.averages.week],
      ["month", row.averages.month],
    ] as const;
    const items = periods.map(([period, value]) => {
      const shown =
        value === undefined
          ? "–"
          : `${formatNumber(Math.round(value), language)} ${escapeHtml(row.unit || row.range?.unit || "lx")}`;
      const status = value === undefined || loading ? STATUS_UNKNOWN : evaluate(String(value), row.range);
      return `<span class="avg ${status}">${ICONS[status]}${escapeHtml(periodLabel(period, language))} <bdi dir="ltr">${shown}</bdi></span>`;
    });
    return `<div class="avgs" role="group" aria-label="${escapeHtml(t.lightAverage)}">${t.lightAverage}: ${items.join("")}</div>`;
  }

  _render(): void {
    if (!this._config || !this._hass) {
      return;
    }
    const config = this._config;
    const language = resolveLanguage(this._hass.language);
    const t = STRINGS[language];
    const speciesState = this._speciesState();
    const species = speciesState.status === "ready" ? speciesState.species : undefined;
    const lightState = this._lightState();
    const rows: Row[] = PARAMS.filter((param) => config[param]).map((param) => {
      const { value, unit } = this._readSensor(param);
      const range = species?.ranges[param];
      if (param === "illuminance") {
        const averages = lightState?.status === "ready" ? lightState.averages : undefined;
        const judged = averages?.[LIGHT_VERDICT_PERIOD];
        const judgedText = judged === undefined ? "unavailable" : String(Math.round(judged));
        return { param, value, unit, range, status: evaluate(judgedText, range), judged: judgedText, averages };
      }
      return { param, value, unit, range, status: evaluate(value, range) };
    });
    const battery = config.battery ? this._readSensor("battery") : null;
    const areaName = this._areaName();
    const resolvedImage = this._imageSource();
    const imageSource = resolvedImage && resolvedImage !== this._failedImage ? resolvedImage : "";

    // Home Assistant sets `hass` on every card whenever ANY entity changes, many times a minute.
    // Rebuilding the DOM each time dropped keyboard focus and restarted text selection, so the
    // card only renders when something it shows has changed.
    const renderKey = JSON.stringify([
      config,
      speciesState,
      rows.map((row) => [row.value, row.unit, row.judged, row.averages]),
      lightState?.status,
      battery,
      areaName,
      language,
      imageSource,
    ]);
    if (renderKey === this._renderKey) {
      return;
    }
    this._renderKey = renderKey;

    const root = this._ensureShadow();
    const focusedEntity = (root.activeElement as HTMLElement | null)?.dataset?.entity;
    const name = config.name ?? t.defaultName;
    const photo = imageSource
      ? `<img src="${escapeHtml(imageSource)}" alt="${escapeHtml(name)}">`
      : `<div class="ph" aria-hidden="true">\u{1F331}</div>`;
    const batteryHtml =
      battery && !isUnavailable(battery.value)
        ? `<span class="lbl"><span class="ico">${ICONS.battery}</span><span>${t.sensorBattery} <bdi dir="ltr">${escapeHtml(formatReading(battery.value, language))} ${escapeHtml(battery.unit)}</bdi></span></span>`
        : "";
    let notice = "";
    if (species) {
      notice = `${t.source}: ${escapeHtml(species.source)}`;
    } else if (speciesState.status === "error" && speciesState.message) {
      notice = escapeHtml(speciesState.message);
    }
    const speciesLine = species ? species.name : normalizePid(config.species) || t.noSpecies;
    const areaHtml = areaName ? `<span class="area">${ICONS.pin}${escapeHtml(areaName)}</span>` : "";
    const noticeHtml = notice ? `<div class="notice">${notice}</div>` : "";

    root.innerHTML = `
      <style>${STYLE}</style>
      <div class="card" dir="${t.rtl ? "rtl" : "ltr"}" role="group" aria-label="${escapeHtml(name)}">
        <div class="top">${photo}<div><div class="titleline"><span class="name">${escapeHtml(name)}</span>${areaHtml}</div>
          <div class="species">${escapeHtml(speciesLine)}</div></div></div>
        ${this._summary(language, speciesState, rows)}
        ${rows.map((row) => this._row(row, t, language, speciesState.status === "loading")).join("")}
        <div class="foot">${batteryHtml}</div>
        ${noticeHtml}
      </div>`;

    // A photo that fails to load (deleted file, expired link) falls back to the placeholder.
    root.querySelector("img")?.addEventListener("error", () => {
      this._failedImage = imageSource;
      this._render();
    });
    if (focusedEntity) {
      for (const head of root.querySelectorAll<HTMLElement>(".head")) {
        if (head.dataset.entity === focusedEntity) {
          head.focus();
          break;
        }
      }
    }
  }
}

class PlantCareCardEditor extends HTMLElement {
  _config?: CardConfig;
  _hass?: Hass;
  _form?: HaForm;
  _search = "";
  _results: { value: string; label: string }[] = [];
  _note = "";
  _timer?: ReturnType<typeof setTimeout>;
  _searchRun = 0;

  setConfig(config: CardConfig): void {
    this._config = config;
    this._render();
  }

  set hass(hass: Hass) {
    this._hass = hass;
    if (this._form) {
      this._form.hass = hass;
    }
  }

  _strings(): Strings {
    return STRINGS[resolveLanguage(this._hass?.language)];
  }

  /** The built-in list, then search results, plus the species already chosen so the dropdown can show it. */
  _speciesOptions(): { value: string; label: string }[] {
    const options = bundledOptions();
    for (const result of this._results) {
      if (!options.some((option) => option.value === result.value)) {
        options.push(result);
      }
    }
    const configured = typeof this._config?.species === "string" ? this._config.species.trim() : "";
    if (configured && !options.some((option) => option.value === configured)) {
      options.unshift({ value: configured, label: configured });
    }
    return options;
  }

  _schema(): unknown[] {
    const entity = (name: SensorKey, deviceClass?: string) => ({
      name,
      selector: { entity: { domain: "sensor", ...(deviceClass ? { device_class: deviceClass } : {}) } },
    });
    return [
      { name: "name", selector: { text: {} } },
      { name: "search", selector: { text: {} } },
      {
        name: "species",
        selector: { select: { mode: "dropdown", custom_value: true, options: this._speciesOptions() } },
      },
      { name: "image", selector: { media: { accept: ["image/*"] } } },
      entity("moisture", "moisture"),
      entity("temperature", "temperature"),
      entity("illuminance", "illuminance"),
      entity("conductivity"),
      entity("battery", "battery"),
    ];
  }

  /** Typing in the search box looks species up in Open Plantbook, once the typing pauses. */
  _onSearch(text: string): void {
    this._search = text;
    clearTimeout(this._timer);
    this._searchRun += 1;
    if (text.trim().length < SEARCH_MIN_LENGTH) {
      this._results = [];
      this._note = "";
      this._render();
      return;
    }
    this._timer = setTimeout(() => {
      void this._runSearch(text.trim());
    }, SEARCH_DEBOUNCE_MS);
  }

  async _runSearch(text: string): Promise<void> {
    const run = ++this._searchRun;
    const t = this._strings();
    try {
      const hass = this._hass;
      if (!hass) {
        return;
      }
      const result = await hass.callWS<{ response?: unknown }>({
        type: "call_service",
        domain: "openplantbook",
        service: "search",
        service_data: { alias: text },
        return_response: true,
      });
      if (run !== this._searchRun) {
        return;
      }
      this._results = searchOptions(result?.response);
      this._note = this._results.length === 0 ? t.noResults : "";
    } catch (error) {
      if (run !== this._searchRun) {
        return;
      }
      this._results = [];
      this._note = describeFailure(error).kind === "integration" ? t.noIntegration : t.lookupFailed;
    }
    this._render();
  }

  _render(): void {
    if (!this._form) {
      const form: HaForm = document.createElement("ha-form");
      this._form = form;
      form.computeLabel = (schema) => {
        const labels: Record<string, string> = this._strings().editor;
        return labels[schema.name] ?? schema.name;
      };
      form.computeHelper = (schema) => (schema.name === "search" ? this._note : "");
      form.addEventListener("value-changed", (event) => {
        // `search` only drives the lookup. It is not part of the card's config.
        const { search, ...config } = (event as CustomEvent<{ value: CardConfig & { search?: string } }>).detail.value;
        if ((search ?? "") !== this._search) {
          this._onSearch(search ?? "");
        }
        this.dispatchEvent(
          new CustomEvent("config-changed", {
            detail: { config },
            bubbles: true,
            composed: true,
          }),
        );
      });
      this.appendChild(form);
    }
    this._form.hass = this._hass;
    this._form.data = { ...this._config, search: this._search } as CardConfig;
    this._form.schema = this._schema();
  }
}

customElements.define(CARD_TAG, PlantCareCard);
customElements.define(EDITOR_TAG, PlantCareCardEditor);

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: CARD_TAG,
  name: "Plant Care Card",
  description:
    "Compares plant sensor readings with the requirements of the chosen species: a built-in list, plus Open Plantbook when installed.",
  preview: false,
});

console.info(
  `%c PLANT-CARE-CARD %c ${CARD_VERSION} `,
  "color:white;background:#2e7d32;font-weight:700",
  "color:#2e7d32",
);
