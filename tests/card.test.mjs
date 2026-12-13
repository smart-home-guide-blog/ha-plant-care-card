import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

// The card runs in a browser, but its render path only needs a few DOM pieces.
// We load the shipped bundle (dist/) into a vm context with tiny stand-ins, so a
// regression in what users actually install fails here, not in a dashboard.

const BUNDLE = readFileSync(new URL("../dist/ha-plant-care-card.js", import.meta.url), "utf8");

function loadCard() {
  const registry = new Map();
  const logged = [];

  class FakeElement {
    attachShadow() {
      this.shadowRoot = { innerHTML: "", addEventListener() {} };
      return this.shadowRoot;
    }
    dispatchEvent() {}
  }

  const window = {};
  const context = {
    window,
    HTMLElement: FakeElement,
    CustomEvent: class {},
    customElements: { define: (tag, ctor) => registry.set(tag, ctor) },
    document: { createElement: () => new FakeElement() },
    console: { info: (...args) => logged.push(args.join(" ")), warn() {}, error() {} },
  };
  vm.createContext(context);
  vm.runInContext(BUNDLE, context);

  const Card = registry.get("ha-plant-care-card");
  assert.ok(Card, "the card element must be registered");
  return { Card, window, registry, logged };
}

function render(config, states, hassExtra = {}) {
  const { Card } = loadCard();
  const card = new Card();
  card.setConfig(config);
  card.hass = { states, ...hassExtra };
  return card.shadowRoot.innerHTML;
}

const sensor = (state, unit = "") => ({ state: String(state), attributes: { unit_of_measurement: unit } });

const BASE = {
  name: "Test plant",
  species: "pothos",
  moisture: "sensor.m",
  temperature: "sensor.t",
};

test("the bundle registers both elements and the card picker entry", () => {
  const { registry, window } = loadCard();
  assert.ok(registry.has("ha-plant-care-card"));
  assert.ok(registry.has("ha-plant-care-card-editor"));
  assert.equal(window.customCards.length, 1);
  assert.equal(window.customCards[0].type, "ha-plant-care-card");
});

test("the species table is bundled, so the card makes no network request", () => {
  const species = JSON.parse(readFileSync(new URL("../data/species.json", import.meta.url), "utf8"));
  for (const [key, entry] of Object.entries(species)) {
    if (!key.startsWith("_")) {
      assert.ok(BUNDLE.includes(entry.name), `bundle must contain ${key}`);
    }
  }
  assert.ok(!/\bfetch\s*\(|XMLHttpRequest/.test(BUNDLE), "bundle must not fetch anything");
});

test("setConfig rejects a card with no sensors", () => {
  const { Card } = loadCard();
  assert.throws(() => new Card().setConfig({ name: "x", species: "pothos" }), /at least one sensor/);
});

test("a single problem is singular, several are plural", () => {
  const one = render(BASE, { "sensor.m": sensor(2, "%"), "sensor.t": sensor(21, "°C") });
  assert.match(one, /1 thing needs attention\./);
  assert.doesNotMatch(one, /1 things/);

  const two = render(BASE, { "sensor.m": sensor(2, "%"), "sensor.t": sensor(60, "°C") });
  assert.match(two, /2 things need attention\./);
});

test("healthy readings produce the all-good summary and no advice", () => {
  const html = render(BASE, { "sensor.m": sensor(40, "%"), "sensor.t": sensor(21, "°C") });
  assert.match(html, /All good\./);
  assert.doesNotMatch(html, /class="advice"/);
});

test("an unavailable sensor is treated as no reading, not as a problem", () => {
  const html = render(BASE, { "sensor.m": sensor("unavailable"), "sensor.t": sensor(21, "°C") });
  assert.doesNotMatch(html, /needs? attention/);
  assert.match(html, /1 of 2 checked, all fine\./);
});

test("an unknown species asks the user to pick one instead of guessing", () => {
  const html = render(
    { ...BASE, species: "no_such_plant" },
    { "sensor.m": sensor(40, "%"), "sensor.t": sensor(21, "°C") },
  );
  assert.match(html, /Pick a species/);
});

test("user-controlled text is escaped", () => {
  const html = render(
    { ...BASE, name: '<img src=x onerror="alert(1)">' },
    { "sensor.m": sensor(40, "%"), "sensor.t": sensor(21, "°C") },
  );
  assert.doesNotMatch(html, /<img src=x/);
  assert.match(html, /&lt;img src=x/);
});

test("a sensor state with markup in it is escaped", () => {
  const html = render(BASE, { "sensor.m": sensor("<b>9</b>", "%"), "sensor.t": sensor(21, "°C") });
  assert.doesNotMatch(html, /<b>9<\/b>/);
});

test("the area badge comes from the entity registry when present", () => {
  const html = render(
    { ...BASE, moisture: "sensor.m" },
    { "sensor.m": sensor(40, "%"), "sensor.t": sensor(21, "°C") },
    { entities: { "sensor.m": { area_id: "bedroom" } }, areas: { bedroom: { name: "Bedroom" } } },
  );
  assert.match(html, /Bedroom/);
});

test("the version logged in the console matches package.json", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const { logged } = loadCard();
  assert.ok(
    logged.some((line) => line.includes(pkg.version)),
    "console banner must show the package version",
  );
});
