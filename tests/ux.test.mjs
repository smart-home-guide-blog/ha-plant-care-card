import assert from "node:assert/strict";
import { test } from "node:test";
import { formatIssues, resolveLanguage } from "../src/i18n.ts";
import { loadCard, sensor } from "./helpers/load-card.mjs";
import { PLANTBOOK_STATES, POTHOS, plantbookState } from "./helpers/plantbook.mjs";

const CONFIG = { name: "Fern", species: "pothos", moisture: "sensor.m", temperature: "sensor.t" };
const STATES = { ...PLANTBOOK_STATES, "sensor.m": sensor(40, "%"), "sensor.t": sensor(21.5, "°C") };

function makeCard(config, hass) {
  const { Card } = loadCard();
  const card = new Card();
  card.setConfig(config);
  card.hass = hass;
  return card;
}

const html = (card) => card.shadowRoot.innerHTML;

// --- Home Assistant sets `hass` on every card whenever any entity changes -------------------

test("a hass update that changes nothing the card shows does not touch the DOM", () => {
  const card = makeCard(CONFIG, { states: STATES });
  const writes = card.shadowRoot.writes;
  card.hass = { states: { ...STATES, "sensor.unrelated": sensor(1) } };
  card.hass = { states: { ...STATES } };
  assert.equal(card.shadowRoot.writes, writes);
});

test("a changed reading does re-render", () => {
  const card = makeCard(CONFIG, { states: STATES });
  const writes = card.shadowRoot.writes;
  card.hass = { states: { ...STATES, "sensor.m": sensor(3, "%") } };
  assert.equal(card.shadowRoot.writes, writes + 1);
  assert.match(html(card), /Water the plant/);
});

test("keyboard focus survives a re-render", () => {
  const card = makeCard(CONFIG, { states: STATES });
  let focused = false;
  card.shadowRoot.activeElement = { dataset: { entity: "sensor.m" } };
  card.shadowRoot.heads = [
    { dataset: { entity: "sensor.t" }, focus() {} },
    {
      dataset: { entity: "sensor.m" },
      focus() {
        focused = true;
      },
    },
  ];
  card.hass = { states: { ...STATES, "sensor.m": sensor(3, "%") } };
  assert.ok(focused, "the row that had focus must get it back");
});

// --- accessibility ----------------------------------------------------------------------------

test("a row's accessible name carries its value and status, not just its label", () => {
  const card = makeCard(CONFIG, { states: STATES });
  assert.match(html(card), /aria-label="Soil moisture: 40 %, ok, show history"/);
  assert.match(html(card), /aria-label="Temperature: 21\.5 °C, ok, show history"/);
});

test("the card is a labelled group and the bars are hidden from assistive tech", () => {
  const card = makeCard(CONFIG, { states: STATES });
  assert.match(html(card), /class="card" dir="ltr" role="group" aria-label="Fern"/);
  assert.match(html(card), /class="bar" aria-hidden="true"/);
});

test("a missing reading and a missing species range are told apart", () => {
  const noReading = makeCard(CONFIG, { states: { ...STATES, "sensor.m": sensor("unavailable") } });
  assert.match(html(noReading), /no reading/);
  // A species record that has no moisture range: that row has nothing to compare against.
  const partial = plantbookState({ ...POTHOS, min_soil_moist: undefined, max_soil_moist: undefined });
  // Not a built-in species, so the Open Plantbook record is what the card reads.
  const noData = makeCard(
    { ...CONFIG, species: "rosa chinensis" },
    { states: { ...STATES, "openplantbook.rosa_chinensis": partial } },
  );
  assert.match(html(noData), /no data/);
  assert.match(html(noData), /no species data/);
});

// --- language and numbers ---------------------------------------------------------------------

test("Polish: labels, advice, decimals and plural forms", () => {
  const one = makeCard(CONFIG, { language: "pl", states: { ...STATES, "sensor.m": sensor(3, "%") } });
  assert.match(html(one), /Wilgotność gleby/);
  assert.match(html(one), /Podlej roślinę/);
  assert.match(html(one), /21,5 °C/, "decimal comma");
  assert.match(html(one), /1 rzecz wymaga uwagi\./);

  const two = makeCard(CONFIG, {
    language: "pl",
    states: { ...STATES, "sensor.m": sensor(3, "%"), "sensor.t": sensor(60, "°C") },
  });
  assert.match(html(two), /2 rzeczy wymagają uwagi\./);
});

test("German is available", () => {
  const card = makeCard(CONFIG, { language: "de", states: STATES });
  assert.match(html(card), /Bodenfeuchte/);
  assert.match(html(card), /Alles gut/);
});

test("an unsupported language falls back to English", () => {
  const card = makeCard(CONFIG, { language: "sv-SE", states: STATES });
  assert.match(html(card), /Soil moisture/);
});

test("large numbers get a thousands separator in the user's language", () => {
  const en = makeCard(
    { ...CONFIG, illuminance: "sensor.l" },
    { states: { ...STATES, "sensor.l": sensor(12000, "lx") } },
  );
  assert.match(html(en), /ideal <bdi dir="ltr">500–12,000 lx/);
  const pl = makeCard(
    { ...CONFIG, illuminance: "sensor.l" },
    { language: "pl", states: { ...STATES, "sensor.l": sensor(12000, "lx") } },
  );
  assert.match(html(pl), /idealnie <bdi dir="ltr">500–12\s000 lx/);
});

test("the editor's field labels follow the language", () => {
  const { Editor } = loadCard();
  const editor = new Editor();
  editor.setConfig(CONFIG);
  editor.hass = { language: "pl", states: {} };
  assert.equal(editor.children[0].computeLabel({ name: "species" }), "Gatunek");
});

test("i18n: language tags resolve to a supported language", () => {
  assert.equal(resolveLanguage("en-GB"), "en");
  assert.equal(resolveLanguage("PL"), "pl");
  assert.equal(resolveLanguage("de-CH"), "de");
  assert.equal(resolveLanguage("pt-BR"), "pt");
  assert.equal(resolveLanguage("sv-SE"), "en");
  assert.equal(resolveLanguage(undefined), "en");
});

test("i18n: Polish plural rules pick the right form", () => {
  const issues = (count) => formatIssues("pl", count);
  assert.match(issues(1), /^1 rzecz wymaga/);
  assert.match(issues(2), /^2 rzeczy wymagają/);
  assert.match(issues(4), /^4 rzeczy wymagają/);
  assert.match(issues(5), /^5 rzeczy wymaga /);
  assert.match(issues(22), /^22 rzeczy wymagają/);
});

// --- scale and images -------------------------------------------------------------------------

test("light sits on a log scale, so very dark and slightly dark do not look the same", async () => {
  // The tick marks the 7-day daylight average, which the card reads from Home Assistant's statistics.
  const tick = async (lux) => {
    const hass = {
      states: { ...STATES, "sensor.l": sensor(lux, "lx") },
      callWS: () => Promise.resolve({ "sensor.l": [{ start: Date.now() - 3600000, mean: lux }] }),
    };
    const card = makeCard({ ...CONFIG, illuminance: "sensor.l" }, hass);
    await new Promise((resolve) => setImmediate(resolve));
    return Number(
      /class="tick" style="inset-inline-start:([\d.]+)%"/.exec(
        html(card).slice(html(card).indexOf('data-entity="sensor.l"')),
      )[1],
    );
  };
  assert.equal(await tick(33), 0, "33 lx against 500-12000 lx is the far left");
  assert.ok((await tick(480)) > 20 && (await tick(480)) < 25, "480 lx is just below the zone");
  assert.ok((await tick(6000)) > 25 && (await tick(6000)) < 75, "a normal reading sits inside the zone");
});

test("a photo that fails to load falls back to the placeholder", () => {
  const card = makeCard({ ...CONFIG, image: "/local/gone.jpg" }, { states: STATES });
  assert.match(html(card), /<img src="\/local\/gone\.jpg"/);
  card.shadowRoot.imgStub.listeners.error();
  assert.doesNotMatch(html(card), /<img /);
  assert.match(html(card), /class="ph"/);
});

test("every reading the card shows is finite", () => {
  for (const reading of ["NaN", "Infinity", "-Infinity", "1e999", "0", "-5", ".5"]) {
    const card = makeCard(CONFIG, { states: { ...STATES, "sensor.m": sensor(reading, "%") } });
    assert.doesNotMatch(html(card), /inset-inline-start:(NaN|Infinity|-Infinity)%/, `bad marker for ${reading}`);
    assert.doesNotMatch(html(card), /undefined/, `undefined leaked for ${reading}`);
  }
});

test("the partial-check summary and issue count exist in every language", () => {
  const partial = { ...PLANTBOOK_STATES, "sensor.m": sensor("unavailable"), "sensor.t": sensor(21, "°C") };
  assert.match(html(makeCard(CONFIG, { language: "pl", states: partial })), /1 z 2 sprawdzono/);
  assert.match(html(makeCard(CONFIG, { language: "de", states: partial })), /1 von 2 geprüft/);

  const twoProblems = { ...PLANTBOOK_STATES, "sensor.m": sensor(1, "%"), "sensor.t": sensor(60, "°C") };
  assert.match(html(makeCard(CONFIG, { language: "de", states: twoProblems })), /2 Punkte brauchen Aufmerksamkeit\./);
  const oneProblem = { ...PLANTBOOK_STATES, "sensor.m": sensor(1, "%"), "sensor.t": sensor(21, "°C") };
  assert.match(html(makeCard(CONFIG, { language: "de", states: oneProblem })), /1 Punkt braucht Aufmerksamkeit\./);
});
