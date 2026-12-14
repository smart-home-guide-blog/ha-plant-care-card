import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { loadCard, sensor } from "./helpers/load-card.mjs";
import { PLANTBOOK_STATES, POTHOS, plantbookState } from "./helpers/plantbook.mjs";

const flush = () => new Promise((resolve) => setImmediate(resolve));
const SENSORS = { "sensor.m": sensor(40, "%"), "sensor.t": sensor(21, "°C") };
const config = (species) => ({ name: "Fern", species, moisture: "sensor.m", temperature: "sensor.t" });

const ROSA = {
  ...POTHOS,
  pid: "rosa chinensis",
  display_pid: "Rosa chinensis",
  min_soil_moist: 20,
  max_soil_moist: 65,
};

/** A hass whose callWS records every call and answers through `reply`. */
function fakeHass(states, reply, extra = {}) {
  const calls = [];
  return {
    calls,
    states,
    callWS(message) {
      calls.push(message);
      return reply(message);
    },
    ...extra,
  };
}

function makeCard(cfg, hass) {
  const { Card } = loadCard();
  const card = new Card();
  card.setConfig(cfg);
  card.hass = hass;
  return card;
}

const html = (card) => card.shadowRoot.innerHTML;

test("a species the integration already holds is read from its entity, with no service call", () => {
  const hass = fakeHass({ ...PLANTBOOK_STATES, ...SENSORS }, () => assert.fail("must not call the service"));
  const card = makeCard(config("epipremnum aureum"), hass);
  assert.match(html(card), /Source: Open Plantbook \(epipremnum aureum\)/);
  assert.match(html(card), /ideal <bdi dir="ltr">15–60 %/);
  assert.equal(hass.calls.length, 0);
});

test("a species the integration does not hold yet is requested once, then shown", async () => {
  const hass = fakeHass(SENSORS, () => Promise.resolve({ response: ROSA }));
  const card = makeCard(config("Rosa Chinensis"), hass);
  assert.match(html(card), /Loading species data from Open Plantbook/);
  assert.match(html(card), /rosa chinensis/, "the requested name is shown while loading");

  // Another update while the first answer is still on its way must not ask a second time.
  card.hass = { ...hass, states: { ...SENSORS, "sensor.other": sensor(1) } };
  await flush();

  assert.deepEqual(
    hass.calls.map((call) => ({ ...call, service_data: { ...call.service_data } })),
    [
      {
        type: "call_service",
        domain: "openplantbook",
        service: "get",
        service_data: { species: "rosa chinensis" },
        return_response: true,
      },
    ],
  );
  assert.match(html(card), /Source: Open Plantbook \(rosa chinensis\)/);
  assert.match(html(card), /20–65 %/);
  assert.doesNotMatch(html(card), /Loading species data/);
});

test("many updates while loading still make one call", async () => {
  const hass = fakeHass(SENSORS, () => new Promise(() => {}));
  const card = makeCard(config("rosa chinensis"), hass);
  for (let i = 0; i < 5; i++) {
    card.hass = { ...hass, states: { ...SENSORS, [`sensor.other${i}`]: sensor(i) } };
  }
  await flush();
  assert.equal(hass.calls.length, 1);
});

test("without the integration the card says what to install", async () => {
  const error = { code: "not_found", message: "Service openplantbook.get not found." };
  const hass = fakeHass(SENSORS, () => Promise.reject(error));
  const card = makeCard(config("rosa chinensis"), hass);
  await flush();
  assert.match(html(card), /Install the Open Plantbook integration/);
  const calls = hass.calls.length;
  card.hass = { ...hass, states: { ...SENSORS, "sensor.x": sensor(1) } };
  await flush();
  assert.equal(hass.calls.length, calls, "a failed lookup is not retried on every update");
});

test("another failure is reported, and its message is escaped", async () => {
  const hass = fakeHass(SENSORS, () => Promise.reject({ code: "home_assistant_error", message: "<b>Rate limit</b>" }));
  const card = makeCard(config("rosa chinensis"), hass);
  await flush();
  assert.match(html(card), /Could not load this species from Open Plantbook/);
  assert.match(html(card), /&lt;b&gt;Rate limit&lt;\/b&gt;/);
  assert.doesNotMatch(html(card), /<b>Rate limit/);
});

test("an answer with no ranges is a failure, not a species", async () => {
  const hass = fakeHass(SENSORS, () => Promise.resolve({ response: { pid: "x" } }));
  const card = makeCard(config("x"), hass);
  await flush();
  assert.match(html(card), /Could not load this species/);
});

test("a throwing or missing callWS does not break rendering", async () => {
  const card = makeCard(config("rosa chinensis"), { states: SENSORS });
  await flush();
  assert.match(html(card), /Could not load this species/);
});

test("a late answer for an earlier species is ignored", async () => {
  let resolveFirst;
  const hass = fakeHass(SENSORS, (message) =>
    message.service_data.species === "rosa chinensis"
      ? new Promise((resolve) => {
          resolveFirst = resolve;
        })
      : Promise.resolve({ response: { ...POTHOS, pid: "mentha spicata", display_pid: "Mentha spicata" } }),
  );
  const card = makeCard(config("rosa chinensis"), hass);
  card.setConfig(config("mentha spicata"));
  card.hass = hass;
  await flush();
  resolveFirst({ response: ROSA });
  await flush();
  assert.match(html(card), /Open Plantbook \(mentha spicata\)/);
  assert.doesNotMatch(html(card), /rosa/i);
});

test("an old config that names a bundled plant keeps working", () => {
  for (const [old, pid] of [
    ["pothos", "epipremnum aureum"],
    ["christmas_cactus", "schlumbergera bridgesii"],
  ]) {
    const states = {
      ...SENSORS,
      [`openplantbook.${pid.replace(" ", "_")}`]: plantbookState({ ...POTHOS, pid, display_pid: pid }),
    };
    const card = makeCard(
      config(old),
      fakeHass(states, () => assert.fail("no call expected")),
    );
    assert.match(html(card), new RegExp(`Open Plantbook \\(${pid}\\)`), old);
  }
});

// --- the editor search -------------------------------------------------------------------------

function makeEditor(reply, language = "en") {
  const { Editor } = loadCard();
  const editor = new Editor();
  const hass = fakeHass({}, reply, { language });
  editor.setConfig(config("epipremnum aureum"));
  editor.hass = hass;
  return { editor, hass, form: editor.children[0] };
}

// Array.from: arrays made inside the vm context have another prototype than the test's own.
const allValues = (form) =>
  Array.from(form.schema.find((field) => field.name === "species").selector.select.options, (option) => option.value);

// The dropdown always starts with the built-in list. These tests are about what a search adds to it.
const BUILT_IN = new Set(
  Object.keys(JSON.parse(readFileSync(new URL("../data/species.json", import.meta.url), "utf8"))).filter(
    (key) => !key.startsWith("_"),
  ),
);
const speciesValues = (form) => allValues(form).filter((value) => !BUILT_IN.has(value));

test("searching Open Plantbook fills the species dropdown and keeps the chosen species", async () => {
  const { editor, hass, form } = makeEditor(() =>
    Promise.resolve({
      response: { "rosa chinensis": "Rosa chinensis", "monstera adansonii": "Monstera adansonii" },
    }),
  );
  await editor._runSearch("monstera");
  assert.deepEqual({ ...hass.calls[0].service_data }, { alias: "monstera" });
  assert.equal(hass.calls[0].service, "search");
  assert.deepEqual(speciesValues(form), ["epipremnum aureum", "rosa chinensis", "monstera adansonii"]);
  assert.equal(form.computeHelper({ name: "search" }), "");
});

test("a search with no matches says so", async () => {
  const { editor, form } = makeEditor(() => Promise.resolve({ response: {} }));
  await editor._runSearch("zzzz");
  assert.equal(form.computeHelper({ name: "search" }), "No matching species in Open Plantbook.");
  assert.equal(form.computeHelper({ name: "species" }), "");
});

test("a search without the integration points to the integration, in the user's language", async () => {
  const { editor, form } = makeEditor(() => Promise.reject({ code: "not_found", message: "Service not found" }), "pl");
  await editor._runSearch("monstera");
  assert.match(form.computeHelper({ name: "search" }), /Zainstaluj integrację Open Plantbook/);
});

test("a failed search offers nothing but the current species", async () => {
  const { editor, form } = makeEditor(() => Promise.reject(new Error("boom")));
  await editor._runSearch("monstera");
  assert.equal(form.computeHelper({ name: "search" }), "Could not load this species from Open Plantbook.");
  assert.deepEqual(speciesValues(form), ["epipremnum aureum"]);
});

test("only the newest search wins", async () => {
  const resolvers = [];
  const { editor, form } = makeEditor(
    () =>
      new Promise((resolve) => {
        resolvers.push(resolve);
      }),
  );
  const first = editor._runSearch("mon");
  const second = editor._runSearch("monstera");
  resolvers[1]({ response: { "rosa chinensis": "Rosa chinensis" } });
  await second;
  resolvers[0]({ response: { mint: "Mint" } });
  await first;
  assert.deepEqual(speciesValues(form), ["epipremnum aureum", "rosa chinensis"]);
});

test("typing in the search box searches after a pause, and short text clears the results", async () => {
  const { editor, hass, form } = makeEditor(() =>
    Promise.resolve({ response: { "mentha spicata": "Mentha spicata" } }),
  );
  form.listeners["value-changed"]({ detail: { value: { ...config("epipremnum aureum"), search: "f" } } });
  assert.equal(hass.calls.length, 0, "one letter is too short to search");

  form.listeners["value-changed"]({ detail: { value: { ...config("epipremnum aureum"), search: "ficus" } } });
  assert.equal(hass.calls.length, 0, "the search waits for the typing to pause");
  await new Promise((resolve) => setTimeout(resolve, 700));
  assert.equal(hass.calls.length, 1);
  assert.ok(speciesValues(form).includes("mentha spicata"));

  form.listeners["value-changed"]({ detail: { value: { ...config("epipremnum aureum"), search: "" } } });
  assert.deepEqual(speciesValues(form), ["epipremnum aureum"]);
  assert.ok(
    editor.events.every((event) => !("search" in event.detail.config)),
    "search never reaches the config",
  );
});

test("while a species loads, the rows do not claim there is no species data", async () => {
  const hass = fakeHass(SENSORS, () => new Promise(() => {}));
  const card = makeCard(config("rosa chinensis"), hass);
  assert.match(html(card), /Loading species data/);
  assert.doesNotMatch(html(card), /no species data/);
});
