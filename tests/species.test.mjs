import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const species = JSON.parse(readFileSync(new URL("../data/species.json", import.meta.url), "utf8"));
const entries = Object.entries(species).filter(([key]) => !key.startsWith("_"));

const PARAMS = ["moisture", "temperature", "illuminance", "conductivity"];
const UNITS = { moisture: "%", temperature: "°C", illuminance: "lx", conductivity: "µS/cm" };

test("there is at least one species", () => {
  assert.ok(entries.length > 0);
});

for (const [key, entry] of entries) {
  test(`${key}: key is lowercase snake_case`, () => {
    assert.match(key, /^[a-z][a-z0-9_]*$/);
  });

  test(`${key}: has a name and a named source`, () => {
    assert.equal(typeof entry.name, "string");
    assert.ok(entry.name.length > 0);
    assert.equal(typeof entry.source, "string", "every entry needs a source");
    assert.ok(entry.source.length > 0, "every entry needs a source");
  });

  test(`${key}: is not marked as a placeholder`, () => {
    assert.notEqual(entry.placeholder, true, "unverified values are not accepted");
  });

  test(`${key}: has at least one range`, () => {
    assert.ok(PARAMS.some((param) => entry[param]));
  });

  for (const param of PARAMS) {
    if (!entry[param]) {
      continue;
    }
    test(`${key}: ${param} range is sane`, () => {
      const range = entry[param];
      assert.equal(typeof range.min, "number");
      assert.equal(typeof range.max, "number");
      assert.ok(range.min >= 0, "min must not be negative");
      assert.ok(range.min < range.max, "min must be below max");
      assert.equal(range.unit, UNITS[param], `unit must be ${UNITS[param]}`);
    });
  }
}
