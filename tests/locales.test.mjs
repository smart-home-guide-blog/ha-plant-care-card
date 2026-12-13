import assert from "node:assert/strict";
import { test } from "node:test";
import { formatIssues, formatPartial, resolveLanguage, STRINGS } from "../src/i18n.ts";
import { loadCard, sensor } from "./helpers/load-card.mjs";
import { PLANTBOOK_STATES } from "./helpers/plantbook.mjs";

// TypeScript already guarantees every locale has every key. These tests check what types cannot:
// that the strings are real, usable translations and the plumbing around them behaves.

const LANGUAGES = Object.keys(STRINGS);

function* strings(value, path = "") {
  if (typeof value === "string") {
    yield [path, value];
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      yield* strings(child, path ? `${path}.${key}` : key);
    }
  }
}

test("the card ships the world's major languages", () => {
  for (const tag of ["en", "zh-Hans", "zh-Hant", "hi", "es", "fr", "ar", "bn", "pt", "ru", "ja", "de"]) {
    assert.ok(LANGUAGES.includes(tag), `${tag} must be available`);
  }
  assert.ok(LANGUAGES.length >= 20, `only ${LANGUAGES.length} languages`);
});

for (const language of LANGUAGES) {
  test(`${language}: every string is filled in and trimmed`, () => {
    for (const [path, text] of strings(STRINGS[language])) {
      assert.ok(text.length > 0, `${path} is empty`);
      assert.equal(text, text.trim(), `${path} has stray whitespace`);
    }
  });

  test(`${language}: is a valid locale for number formatting`, () => {
    assert.equal(Intl.getCanonicalLocales(language).length, 1);
    assert.equal(Intl.NumberFormat.supportedLocalesOf(language).length, 1, `${language} is not supported by Intl`);
  });

  test(`${language}: placeholders are intact and counts 1 to 4 read as sentences`, () => {
    const t = STRINGS[language];
    assert.ok(t.partial.includes("{checked}") && t.partial.includes("{total}"));
    assert.ok(t.issues.other.includes("{n}"), "the fallback form must carry the count");
    for (let count = 1; count <= 4; count += 1) {
      const sentence = formatIssues(language, count);
      assert.ok(sentence.length > 0 && !/[{}]/.test(sentence), `bad sentence for ${count}: ${sentence}`);
    }
    assert.doesNotMatch(formatPartial(language, 2, 4), /[{}]/);
  });

  test(`${language}: the five statuses are distinct words`, () => {
    const values = Object.values(STRINGS[language].status);
    assert.equal(new Set(values).size, values.length);
  });

  if (language !== "en") {
    test(`${language}: is translated, not a copy of the English text`, () => {
      const en = STRINGS.en;
      const t = STRINGS[language];
      assert.notEqual(t.labels.moisture, en.labels.moisture);
      assert.notEqual(t.allGood, en.allGood);
      for (const param of ["moisture", "temperature", "illuminance", "conductivity"]) {
        for (const side of ["low", "high"]) {
          assert.notEqual(t.advice[param][side].title, en.advice[param][side].title, `${param}.${side}`);
        }
      }
    });
  }

  test(`${language}: renders a complete card`, () => {
    const { Card } = loadCard();
    const card = new Card();
    card.setConfig({
      name: "Fern",
      species: "pothos",
      moisture: "sensor.m",
      temperature: "sensor.t",
      illuminance: "sensor.l",
      conductivity: "sensor.c",
      battery: "sensor.b",
    });
    card.hass = {
      language,
      states: {
        ...PLANTBOOK_STATES,
        "sensor.m": sensor(3, "%"),
        "sensor.t": sensor(21.5, "°C"),
        "sensor.l": sensor(12000, "lx"),
        "sensor.c": sensor("unavailable"),
        "sensor.b": sensor(87, "%"),
      },
    };
    const html = card.shadowRoot.innerHTML;
    const t = STRINGS[language];
    assert.ok(html.includes(t.labels.moisture), "label");
    assert.ok(html.includes(t.advice.moisture.low.title), "advice");
    assert.ok(html.includes(t.status.noReading), "status of the unavailable sensor");
    assert.doesNotMatch(html, /undefined|\{n\}|\{checked\}|\{total\}|NaN/);
    assert.ok(html.includes(`dir="${t.rtl ? "rtl" : "ltr"}"`), "text direction");
  });
}

test("only right-to-left scripts mirror the layout", () => {
  const rtl = LANGUAGES.filter((language) => STRINGS[language].rtl);
  assert.deepEqual(rtl, ["ar"]);
});

test("right-to-left cards place the marker from the inline start", () => {
  const { Card } = loadCard();
  const card = new Card();
  card.setConfig({ name: "x", species: "pothos", moisture: "sensor.m" });
  card.hass = { language: "ar", states: { ...PLANTBOOK_STATES, "sensor.m": sensor(30, "%") } };
  assert.match(card.shadowRoot.innerHTML, /\.card\[dir=rtl\] \.tick/);
  assert.match(card.shadowRoot.innerHTML, /inset-inline-start:[\d.]+%/);
});

test("language tags from Home Assistant resolve sensibly", () => {
  const cases = {
    "en-US": "en",
    "es-419": "es",
    pt: "pt",
    "pt-BR": "pt",
    "zh-CN": "zh-Hans",
    "zh-Hans": "zh-Hans",
    zh: "zh-Hans",
    "zh-TW": "zh-Hant",
    "zh-HK": "zh-Hant",
    "zh-Hant": "zh-Hant",
    zh_TW: "zh-Hant",
    AR: "ar",
    sv: "en",
    constructor: "en",
  };
  for (const [tag, expected] of Object.entries(cases)) {
    assert.equal(resolveLanguage(tag), expected, tag);
  }
});

test("plural forms: Polish, Russian and Arabic pick their own categories", () => {
  assert.match(formatIssues("ru", 1), /^1 пункт требует/);
  assert.match(formatIssues("ru", 3), /^3 пункта требуют/);
  assert.match(formatIssues("ru", 5), /^5 пунктов требуют/);
  assert.match(formatIssues("uk", 2), /^2 пункти потребують/);
  assert.match(formatIssues("ar", 1), /^عنصر واحد/);
  assert.match(formatIssues("ar", 2), /^عنصران/);
  assert.match(formatIssues("ar", 4), /عناصر تحتاج/);
  assert.match(formatIssues("ja", 3), /^3件に注意/);
  assert.match(formatIssues("id", 1), /^1 hal/);
});
