import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCard, sensor } from "./helpers/load-card.mjs";
import { PLANTBOOK_STATES } from "./helpers/plantbook.mjs";

const flush = () => new Promise((resolve) => setImmediate(resolve));

function makeCard(config, hass) {
  const { Card } = loadCard();
  const card = new Card();
  card.setConfig(config);
  card.hass = hass;
  return card;
}

const STATES = { ...PLANTBOOK_STATES, "sensor.m": sensor(40, "%"), "sensor.t": sensor(21, "°C") };
const CONFIG = { name: "Fern", species: "pothos", moisture: "sensor.m", temperature: "sensor.t" };

test("clicking a reading row opens the entity's history dialog", () => {
  const card = makeCard(CONFIG, { states: STATES });
  const row = { dataset: { entity: "sensor.m" } };
  let prevented = false;
  card.shadowRoot.listeners.click({ target: { closest: () => row }, preventDefault: () => (prevented = true) });
  assert.ok(prevented);
  assert.equal(card.events[0].type, "hass-more-info");
  assert.equal(card.events[0].detail.entityId, "sensor.m");
  assert.ok(card.events[0].bubbles && card.events[0].composed, "the event must cross the shadow boundary");
});

test("clicking outside a reading row does nothing", () => {
  const card = makeCard(CONFIG, { states: STATES });
  card.shadowRoot.listeners.click({ target: { closest: () => null }, preventDefault() {} });
  assert.equal(card.events.length, 0);
});

test("Enter and Space activate a row, other keys do not", () => {
  const card = makeCard(CONFIG, { states: STATES });
  const row = { dataset: { entity: "sensor.t" } };
  const press = (key) =>
    card.shadowRoot.listeners.keydown({ key, target: { closest: () => row }, preventDefault() {} });
  press("Enter");
  press(" ");
  press("a");
  assert.equal(card.events.length, 2);
});

test("a plain image URL is shown as the plant photo", () => {
  const card = makeCard({ ...CONFIG, image: "/local/fern.jpg" }, { states: STATES });
  assert.match(card.shadowRoot.innerHTML, /<img src="\/local\/fern\.jpg" alt="Fern">/);
});

test("without an image the card shows the leaf placeholder", () => {
  const card = makeCard(CONFIG, { states: STATES });
  assert.match(card.shadowRoot.innerHTML, /class="ph"/);
});

test("a media-source image is resolved once, then rendered from the signed URL", async () => {
  const calls = [];
  const hass = {
    states: STATES,
    callWS: (message) => {
      calls.push(message);
      return Promise.resolve({ url: "https://ha.example/signed/fern.jpg" });
    },
  };
  const card = makeCard({ ...CONFIG, image: "media-source://media_source/local/fern.jpg" }, hass);
  assert.doesNotMatch(card.shadowRoot.innerHTML, /<img /, "no photo until the URL is resolved");
  await flush();
  assert.match(card.shadowRoot.innerHTML, /https:\/\/ha\.example\/signed\/fern\.jpg/);
  card.hass = hass;
  assert.equal(calls.length, 1, "the cached URL must be reused");
  assert.equal(calls[0].type, "media_source/resolve_media");
  assert.equal(calls[0].media_content_id, "media-source://media_source/local/fern.jpg");
});

test("the media picker's object form is understood", async () => {
  const hass = { states: STATES, callWS: () => Promise.resolve({ url: "https://ha.example/x.jpg" }) };
  const card = makeCard({ ...CONFIG, image: { media_content_id: "media-source://media_source/local/x.jpg" } }, hass);
  await flush();
  assert.match(card.shadowRoot.innerHTML, /https:\/\/ha\.example\/x\.jpg/);
});

test("a failed media lookup falls back to the placeholder instead of breaking the card", async () => {
  const hass = { states: STATES, callWS: () => Promise.reject(new Error("offline")) };
  const card = makeCard({ ...CONFIG, image: "media-source://media_source/local/fern.jpg" }, hass);
  await flush();
  assert.match(card.shadowRoot.innerHTML, /class="ph"/);
  assert.match(card.shadowRoot.innerHTML, /All good\./);
});

test("battery is shown when available and hidden when not", () => {
  const withBattery = makeCard(
    { ...CONFIG, battery: "sensor.b" },
    { states: { ...STATES, "sensor.b": sensor(87, "%") } },
  );
  assert.match(withBattery.shadowRoot.innerHTML, /Sensor battery <bdi dir="ltr">87 %<\/bdi>/);

  const without = makeCard(
    { ...CONFIG, battery: "sensor.b" },
    { states: { ...STATES, "sensor.b": sensor("unavailable") } },
  );
  assert.doesNotMatch(without.shadowRoot.innerHTML, /Sensor battery/);
});

test("with every sensor unavailable the card says there is nothing to compare", () => {
  const card = makeCard(CONFIG, {
    states: { ...PLANTBOOK_STATES, "sensor.m": sensor("unavailable"), "sensor.t": sensor("unknown") },
  });
  assert.match(card.shadowRoot.innerHTML, /No readings to compare yet\./);
});

test("the species source is credited on the card", () => {
  const card = makeCard(CONFIG, { states: STATES });
  assert.match(card.shadowRoot.innerHTML, /Source: Open Plantbook/);
});

test("low and high readings each get their own advice", () => {
  const low = makeCard(CONFIG, { states: { ...STATES, "sensor.m": sensor(1, "%") } });
  assert.match(low.shadowRoot.innerHTML, /Water the plant/);
  const high = makeCard(CONFIG, { states: { ...STATES, "sensor.m": sensor(99, "%") } });
  assert.match(high.shadowRoot.innerHTML, /Let the soil dry out/);
});

test("the card needs both a config and a hass before it renders", () => {
  const { Card } = loadCard();
  const card = new Card();
  card.hass = { states: STATES };
  assert.equal(card.shadowRoot, undefined, "no config yet, so nothing is rendered");
});

test("getCardSize and getConfigElement describe the card to the dashboard", () => {
  const { Card, Editor } = loadCard();
  assert.equal(new Card().getCardSize(), 6);
  assert.ok(Card.getConfigElement() instanceof Editor);
});

test("getStubConfig picks sensors by device class and a starter species", () => {
  const { Card } = loadCard();
  const stub = Card.getStubConfig({
    states: {
      "light.hall": { state: "on", attributes: {} },
      "sensor.soil": { state: "30", attributes: { device_class: "moisture" } },
      "sensor.temp": { state: "21", attributes: { device_class: "temperature" } },
      "sensor.lux": { state: "800", attributes: { device_class: "illuminance" } },
    },
  });
  assert.equal(stub.moisture, "sensor.soil");
  assert.equal(stub.temperature, "sensor.temp");
  assert.equal(stub.illuminance, "sensor.lux");
  assert.equal(stub.species, "epipremnum aureum");

  const empty = Card.getStubConfig({ states: {} });
  assert.equal(empty.moisture, "");
});

test("the editor builds one form, feeds it the config and reports changes", () => {
  const { Editor } = loadCard();
  const editor = new Editor();
  const hass = { states: STATES };
  editor.setConfig(CONFIG);
  editor.hass = hass;

  assert.equal(editor.children.length, 1);
  const form = editor.children[0];
  assert.equal(form.tag, "ha-form");
  assert.deepEqual({ ...form.data }, { ...CONFIG, search: "" });
  assert.equal(form.hass, hass);
  assert.deepEqual(
    // Array.from: arrays made inside the vm context have another prototype than the test's own.
    Array.from(form.schema, (field) => field.name),
    ["name", "search", "species", "image", "moisture", "temperature", "illuminance", "conductivity", "battery"],
  );

  const speciesField = form.schema.find((field) => field.name === "species");
  assert.ok(speciesField.selector.select.options.some((option) => option.value === "epipremnum aureum"));
  assert.equal(speciesField.selector.select.custom_value, true, "a species typed by hand must be accepted");
  assert.equal(form.schema.find((field) => field.name === "moisture").selector.entity.device_class, "moisture");
  assert.equal(form.schema.find((field) => field.name === "conductivity").selector.entity.device_class, undefined);

  assert.equal(form.computeLabel({ name: "species" }), "Species");
  assert.equal(form.computeLabel({ name: "something_new" }), "something_new");

  const next = { ...CONFIG, name: "Renamed" };
  form.listeners["value-changed"]({ detail: { value: { ...next, search: "" } } });
  assert.equal(editor.events[0].type, "config-changed");
  assert.deepEqual({ ...editor.events[0].detail.config }, next, "the search box is not part of the config");

  editor.setConfig(next);
  assert.equal(editor.children.length, 1, "re-rendering must reuse the same form");
  assert.deepEqual({ ...form.data }, { ...next, search: "" });
});

test("the editor passes hass to an existing form when it changes", () => {
  const { Editor } = loadCard();
  const editor = new Editor();
  editor.setConfig(CONFIG);
  const second = { states: {} };
  editor.hass = second;
  assert.equal(editor.children[0].hass, second);
});
