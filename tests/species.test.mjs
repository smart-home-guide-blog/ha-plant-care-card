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
    assert.ok(
      entry.source.startsWith(`Open Plantbook (${entry.pid})`),
      "every entry needs a source that starts with its Open Plantbook record",
    );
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

test("a temperature bound that differs from Open Plantbook is backed by 3 or more institutions", () => {
  const adjusted = entries.filter(([, entry]) => entry.temperature_sources);
  assert.ok(adjusted.length > 0);
  for (const [key, entry] of adjusted) {
    for (const bound of ["min", "max"]) {
      const used = entry.temperature_sources.filter((source) => source.bound === bound);
      if (used.length === 0) {
        continue;
      }
      assert.ok(used.length >= 3, `${key} ${bound}: needs 3 or more institutions`);
      assert.equal(
        new Set(used.map((source) => source.institution)).size,
        used.length,
        `${key} ${bound}: one per institution`,
      );
      const values = used.map((source) => source.value_c);
      assert.ok(Math.max(...values) - Math.min(...values) <= 6, `${key} ${bound}: the sources must agree within 6 C`);
      for (const source of used) {
        assert.match(source.url, /^https:\/\//, `${key}: a source needs a URL`);
        assert.ok(source.licence.length > 0, `${key}: a source needs a licence note`);
      }
    }
  }
});

test("no source from a site whose terms forbid automated access is used", () => {
  for (const [key, entry] of entries) {
    for (const source of entry.temperature_sources ?? []) {
      const host = new URL(source.url).hostname;
      const excluded = ["aos.org", "rhs.org.uk"].some((site) => host === site || host.endsWith(`.${site}`));
      assert.equal(excluded, false, `${key}: excluded source used`);
    }
  }
});
