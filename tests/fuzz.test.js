import assert from "node:assert/strict";
import { test } from "node:test";
import fc from "fast-check";
import { formatIssues, resolveLanguage, STRINGS } from "../src/i18n.ts";
import { entityIdFor, normalizePid, speciesFromData } from "../src/plantbook.ts";
import { loadCard } from "./helpers/load-card.mjs";
import { PLANTBOOK_STATES, POTHOS } from "./helpers/plantbook.mjs";

// Property-based tests: instead of a handful of hand-picked inputs, fast-check throws hundreds of
// generated ones (hostile markup, odd numbers, unknown languages) at the card and checks invariants
// that must hold for every input.

const { Card } = loadCard();
const LANGUAGES = Object.keys(STRINGS);
const NUM_RUNS = 300;

const SPECIAL_CHARS = ["<", ">", '"', "'", "&", "`", "a", "Z", "ż", "1", " "];
const hostileText = fc.oneof(
  fc.string({ maxLength: 40 }),
  fc.string({ unit: fc.constantFrom(...SPECIAL_CHARS), maxLength: 30 }),
  fc.constantFrom("<img src=x onerror=alert(1)>", '"><script>x</script>', "' onmouseover='x", "</style><b>"),
);

const reading = fc.oneof(
  fc.double().map(String),
  fc.integer({ min: -1_000_000, max: 1_000_000 }).map(String),
  fc.constantFrom(
    "unavailable",
    "unknown",
    "none",
    "",
    "NaN",
    "Infinity",
    "-Infinity",
    "1e999",
    "-0",
    ".5",
    "5.",
    "0x10",
    "1,5",
  ),
  hostileText,
);

const speciesKey = fc.constantFrom("pothos", "epipremnum aureum", "", "no_such_plant", "Monstera  Deliciosa");
const languageTag = fc.oneof(fc.constantFrom(...LANGUAGES), fc.string({ maxLength: 12 }), fc.constant(undefined));

const scenario = fc.record({
  name: hostileText,
  species: speciesKey,
  image: fc.oneof(fc.constant(undefined), hostileText),
  language: languageTag,
  area: hostileText,
  states: fc.record({ m: reading, t: reading, l: reading, c: reading, b: reading }),
  units: fc.record({ m: hostileText, t: hostileText, l: hostileText, c: hostileText, b: hostileText }),
});

function render(s) {
  const card = new Card();
  card.setConfig({
    name: s.name,
    species: s.species,
    image: s.image,
    moisture: "sensor.m",
    temperature: "sensor.t",
    illuminance: "sensor.l",
    conductivity: "sensor.c",
    battery: "sensor.b",
  });
  const state = (key) => ({ state: s.states[key], attributes: { unit_of_measurement: s.units[key] } });
  card.hass = {
    language: s.language,
    states: {
      ...PLANTBOOK_STATES,
      "sensor.m": state("m"),
      "sensor.t": state("t"),
      "sensor.l": state("l"),
      "sensor.c": state("c"),
      "sensor.b": state("b"),
    },
    entities: { "sensor.m": { area_id: "a" } },
    areas: { a: { name: s.area } },
  };
  return card;
}

const MARKUP_CHARS = /[<>"]/;

test("any readings, names, units and languages render without throwing or leaking placeholders", () => {
  fc.assert(
    fc.property(scenario, (s) => {
      const html = render(s).shadowRoot.innerHTML;
      assert.doesNotMatch(html, /\bundefined\b/);
      assert.doesNotMatch(html, /\{(n|checked|total)\}/);
      assert.doesNotMatch(html, /inset-inline-start:[^;"]*(NaN|Infinity)/);
      for (const [, percent] of html.matchAll(/class="tick" style="inset-inline-start:([\d.]+)%"/g)) {
        assert.ok(Number(percent) >= 0 && Number(percent) <= 100, `marker at ${percent}%`);
      }
    }),
    { numRuns: NUM_RUNS },
  );
});

test("text with markup characters is never written to the page unescaped", () => {
  // Each value is wrapped in QX..QY so a leak means that exact wrapped text appears in the HTML.
  // Without the wrapper, a value like "<" would trivially match the card's own tags.
  const wrap = (value) => `QX${value}QY`;
  const wrapAll = (record) => Object.fromEntries(Object.entries(record).map(([key, value]) => [key, wrap(value)]));
  fc.assert(
    fc.property(scenario, (s) => {
      const wrapped = {
        ...s,
        name: wrap(s.name),
        area: wrap(s.area),
        states: wrapAll(s.states),
        units: wrapAll(s.units),
      };
      const html = render(wrapped).shadowRoot.innerHTML;
      for (const text of [s.name, s.area, ...Object.values(s.states), ...Object.values(s.units)]) {
        if (MARKUP_CHARS.test(text)) {
          assert.ok(!html.includes(wrap(text)), `raw text leaked into the page: ${JSON.stringify(text)}`);
        }
      }
    }),
    { numRuns: NUM_RUNS },
  );
});

test("rendering the same inputs twice changes nothing", () => {
  fc.assert(
    fc.property(scenario, (s) => {
      const card = render(s);
      const writes = card.shadowRoot.writes;
      card.hass = { ...card._hass };
      assert.equal(card.shadowRoot.writes, writes);
    }),
    { numRuns: NUM_RUNS },
  );
});

test("any language tag resolves to a supported language", () => {
  fc.assert(
    fc.property(
      fc.oneof(
        fc.string({ maxLength: 20 }),
        fc.constantFrom("zh", "zh-TW", "pt-BR", "en_US", "__proto__", "constructor"),
      ),
      (tag) => {
        assert.ok(LANGUAGES.includes(resolveLanguage(tag)));
      },
    ),
    { numRuns: NUM_RUNS },
  );
});

test("the issue count reads as a sentence in every language for any count", () => {
  fc.assert(
    fc.property(fc.constantFrom(...LANGUAGES), fc.integer({ min: 0, max: 10_000 }), (language, count) => {
      const sentence = formatIssues(language, count);
      assert.ok(sentence.length > 0 && !/[{}]/.test(sentence));
    }),
    { numRuns: NUM_RUNS },
  );
});

const FIELD_NAMES = [
  "min_soil_moist",
  "max_soil_moist",
  "min_temp",
  "max_temp",
  "min_light_lux",
  "max_light_lux",
  "min_soil_ec",
  "max_soil_ec",
  "display_pid",
  "pid",
  "junk",
];
const fieldValue = fc.oneof(
  fc.double(),
  fc.integer(),
  fc.string({ maxLength: 12 }),
  fc.constantFrom(null, undefined, true, false, "", "NaN", "Infinity", "1e999"),
  hostileText,
);

test("any Open Plantbook record maps to finite, ordered ranges or to nothing, and never throws", () => {
  fc.assert(
    fc.property(fc.dictionary(fc.constantFrom(...FIELD_NAMES), fieldValue), (record) => {
      const species = speciesFromData(record, "x");
      if (species === null) {
        return;
      }
      assert.ok(Object.keys(species.ranges).length > 0);
      for (const range of Object.values(species.ranges)) {
        for (const bound of [range.min, range.max]) {
          assert.ok(bound === undefined || Number.isFinite(bound), `bound ${bound}`);
        }
        assert.ok(range.min === undefined || range.max === undefined || range.min <= range.max);
      }
    }),
    { numRuns: NUM_RUNS },
  );
});

test("a hostile species name or Open Plantbook display name is never written unescaped", () => {
  const wrap = (value) => `QX${value}QY`;
  fc.assert(
    fc.property(hostileText, hostileText, (display, pid) => {
      const wrappedPid = normalizePid(wrap(pid));
      const card = new Card();
      card.setConfig({ name: "x", species: wrap(pid), moisture: "sensor.m" });
      card.hass = {
        states: {
          "sensor.m": { state: "30", attributes: { unit_of_measurement: "%" } },
          [entityIdFor(wrappedPid)]: { state: "x", attributes: { ...POTHOS, display_pid: wrap(display) } },
        },
      };
      const html = card.shadowRoot.innerHTML;
      for (const [text, wrapped] of [
        [display, wrap(display)],
        [pid, wrappedPid],
      ]) {
        if (MARKUP_CHARS.test(text)) {
          assert.ok(!html.includes(wrapped), `raw text leaked into the page: ${JSON.stringify(text)}`);
        }
      }
    }),
    { numRuns: NUM_RUNS },
  );
});
