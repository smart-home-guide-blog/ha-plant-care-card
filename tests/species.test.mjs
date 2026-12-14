import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const species = JSON.parse(readFileSync(new URL("../data/species.json", import.meta.url), "utf8"));
const entries = Object.entries(species).filter(([key]) => !key.startsWith("_"));

const PARAMS = ["moisture", "temperature", "illuminance", "conductivity"];
const UNITS = { moisture: "%", temperature: "°C", illuminance: "lx", conductivity: "µS/cm" };

test("the built-in list has the three original plants and twenty more", () => {
  assert.equal(entries.length, 23);
  for (const key of ["pothos", "christmas_cactus", "flaming_katy"]) {
    assert.ok(species[key], `${key} must stay: configs written for 0.6 name it`);
  }
});

test("keys and Open Plantbook names are unique", () => {
  const pids = entries.map(([, entry]) => entry.pid);
  assert.equal(new Set(pids).size, pids.length, "two entries share an Open Plantbook name");
});

for (const [key, entry] of entries) {
  test(`${key}: key is lowercase snake_case`, () => {
    assert.match(key, /^[a-z][a-z0-9_]*$/);
  });

  test(`${key}: has a name, and a source that names its Open Plantbook record`, () => {
    assert.equal(typeof entry.name, "string");
    assert.ok(entry.name.length > 0);
    assert.equal(typeof entry.pid, "string");
    assert.equal(entry.pid, entry.pid.toLowerCase(), "pid is the Latin name in lower case");
    assert.equal(entry.source, `Open Plantbook (${entry.pid})`, "every entry needs a source that matches its pid");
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
