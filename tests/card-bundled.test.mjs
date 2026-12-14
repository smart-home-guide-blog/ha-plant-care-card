import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCard, sensor } from "./helpers/load-card.mjs";
import { PLANTBOOK_STATES } from "./helpers/plantbook.mjs";

const SENSORS = { "sensor.m": sensor(40, "%"), "sensor.t": sensor(21, "°C") };
const config = (species) => ({ name: "Fern", species, moisture: "sensor.m", temperature: "sensor.t" });
const html = (card) => card.shadowRoot.innerHTML;

/** A hass with no Open Plantbook integration: any call to it fails the test. */
function offlineHass(states = SENSORS) {
  const calls = [];
  return {
    calls,
    states,
    callWS(message) {
      calls.push(message);
      return Promise.reject({ code: "not_found", message: "Service openplantbook.get not found." });
    },
  };
}

function makeCard(cfg, hass) {
  const { Card } = loadCard();
  const card = new Card();
  card.setConfig(cfg);
  card.hass = hass;
  return card;
}

test("a built-in species works with no Open Plantbook integration and makes no call", () => {
  const hass = offlineHass();
  const card = makeCard(config("monstera"), hass);
  assert.match(html(card), /Monstera \(Monstera deliciosa\)/);
  assert.match(html(card), /Source: Open Plantbook \(monstera deliciosa\)/);
  assert.match(html(card), /ideal <bdi dir="ltr">15–60 %/);
  assert.doesNotMatch(html(card), /Install the Open Plantbook integration/);
  assert.equal(hass.calls.length, 0);
});

test("the Open Plantbook name, any case, finds the same built-in entry", () => {
  for (const spelling of ["Monstera Deliciosa", "  monstera   deliciosa ", "MONSTERA"]) {
    const card = makeCard(config(spelling), offlineHass());
    assert.match(html(card), /Monstera \(Monstera deliciosa\)/, spelling);
  }
  const hyphen = makeCard(config("snake-plant"), offlineHass());
  assert.match(html(hyphen), /Snake plant/);
});

test("configs written for 0.6 keep their plants", () => {
  for (const [key, label] of [
    ["pothos", "Pothos"],
    ["christmas_cactus", "Christmas cactus"],
    ["flaming_katy", "Flaming Katy"],
  ]) {
    const hass = offlineHass();
    assert.match(html(makeCard(config(key), hass)), new RegExp(label), key);
    assert.equal(hass.calls.length, 0, key);
  }
});

test("the built-in list wins over an Open Plantbook entity for the same species", () => {
  const changed = { ...PLANTBOOK_STATES["openplantbook.epipremnum_aureum"] };
  changed.attributes = { ...changed.attributes, min_soil_moist: 1, max_soil_moist: 2 };
  const card = makeCard(config("pothos"), offlineHass({ ...SENSORS, "openplantbook.epipremnum_aureum": changed }));
  assert.match(html(card), /ideal <bdi dir="ltr">15–60 %/);
});

test("a species that is not built in still asks the integration, and says what to install without it", async () => {
  const hass = offlineHass();
  const card = makeCard(config("rosa chinensis"), hass);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(hass.calls.length, 1, "the integration is asked once");
  assert.match(html(card), /Install the Open Plantbook integration/);
});

test("the editor lists the built-in plants before any search", () => {
  const { Editor } = loadCard();
  const editor = new Editor();
  editor.setConfig(config("monstera"));
  editor.hass = offlineHass();
  const options = Array.from(
    editor.children[0].schema.find((field) => field.name === "species").selector.select.options,
    (option) => ({ value: option.value, label: option.label }),
  );
  assert.equal(options.length, 23);
  assert.ok(options.some((option) => option.value === "monstera" && /Monstera/.test(option.label)));
  const labels = options.map((option) => option.label);
  assert.deepEqual(
    labels,
    [...labels].sort((a, b) => a.localeCompare(b)),
    "sorted by name",
  );
});

test("a typed species the card does not know stays selectable in the editor", () => {
  const { Editor } = loadCard();
  const editor = new Editor();
  editor.setConfig(config("rosa chinensis"));
  editor.hass = offlineHass();
  const values = Array.from(
    editor.children[0].schema.find((field) => field.name === "species").selector.select.options,
    (option) => option.value,
  );
  assert.equal(values[0], "rosa chinensis");
  assert.equal(values.length, 24);
});
