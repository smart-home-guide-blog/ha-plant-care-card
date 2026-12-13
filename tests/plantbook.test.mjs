import assert from "node:assert/strict";
import { test } from "node:test";
import {
  describeFailure,
  entityIdFor,
  LEGACY_SPECIES,
  normalizePid,
  searchOptions,
  speciesFromData,
} from "../src/plantbook.ts";
import { POTHOS } from "./helpers/plantbook.mjs";

test("normalizePid lower-cases, trims and collapses spaces", () => {
  assert.equal(normalizePid("  Monstera   Deliciosa "), "monstera deliciosa");
  assert.equal(normalizePid(undefined), "");
  assert.equal(normalizePid(42), "");
  assert.equal(normalizePid(""), "");
});

test("names from the bundled-plant era map to their Open Plantbook name", () => {
  assert.equal(normalizePid("pothos"), "epipremnum aureum");
  assert.equal(normalizePid("Christmas_Cactus"), "schlumbergera bridgesii");
  assert.equal(normalizePid("flaming_katy"), "kalanchoe blossfeldiana");
  assert.deepEqual(Object.keys(LEGACY_SPECIES).sort(), ["christmas_cactus", "flaming_katy", "pothos"]);
});

test("prototype property names are not treated as legacy species", () => {
  assert.equal(normalizePid("constructor"), "constructor");
  assert.equal(normalizePid("__proto__"), "__proto__");
});

test("entityIdFor builds the entity the integration creates", () => {
  assert.equal(entityIdFor("epipremnum aureum"), "openplantbook.epipremnum_aureum");
  assert.equal(entityIdFor("capsicum annuum"), "openplantbook.capsicum_annuum");
  assert.equal(entityIdFor("rubus fruticosus agg."), "openplantbook.rubus_fruticosus_agg");
  assert.equal(entityIdFor(" -x- "), "openplantbook.x");
});

test("speciesFromData maps Open Plantbook fields to ranges with fixed units", () => {
  const species = speciesFromData(POTHOS, "epipremnum aureum");
  assert.equal(species.name, "Epipremnum aureum");
  assert.equal(species.source, "Open Plantbook (epipremnum aureum)");
  assert.deepEqual({ ...species.ranges.moisture }, { min: 15, max: 60, unit: "%" });
  assert.deepEqual({ ...species.ranges.temperature }, { min: 10, max: 32, unit: "°C" });
  assert.deepEqual({ ...species.ranges.illuminance }, { min: 500, max: 12000, unit: "lx" });
  assert.deepEqual({ ...species.ranges.conductivity }, { min: 350, max: 2000, unit: "µS/cm" });
});

test("numbers that arrive as strings are accepted, junk is dropped", () => {
  const species = speciesFromData({ min_temp: "12.5", max_temp: "30", min_soil_moist: "", max_soil_moist: "abc" }, "x");
  assert.deepEqual({ ...species.ranges.temperature }, { min: 12.5, max: 30, unit: "°C" });
  assert.equal(species.ranges.moisture, undefined, "empty and non-numeric values are not a range");
});

test("a one-sided range is kept as one-sided", () => {
  const species = speciesFromData({ min_light_lux: 800 }, "x");
  assert.deepEqual({ ...species.ranges.illuminance }, { min: 800, unit: "lx" });
});

test("a range that contradicts itself is dropped instead of being judged against", () => {
  const species = speciesFromData({ min_temp: 30, max_temp: 10, min_soil_moist: 10, max_soil_moist: 50 }, "x");
  assert.equal(species.ranges.temperature, undefined);
  assert.ok(species.ranges.moisture);
});

test("a record with no usable range is not a species", () => {
  assert.equal(speciesFromData({ pid: "x", display_pid: "X" }, "x"), null);
  assert.equal(speciesFromData({}, "x"), null);
  assert.equal(speciesFromData(null, "x"), null);
  assert.equal(speciesFromData("text", "x"), null);
  assert.equal(speciesFromData({ min_temp: Number.NaN, max_temp: Number.POSITIVE_INFINITY }, "x"), null);
});

test("the display name falls back to the pid", () => {
  assert.equal(speciesFromData({ min_temp: 1, max_temp: 2 }, "abc def").name, "abc def");
  assert.equal(speciesFromData({ min_temp: 1, max_temp: 2, display_pid: "  " }, "abc def").name, "abc def");
});

test("describeFailure tells a missing integration from other errors", () => {
  assert.equal(
    describeFailure({ code: "not_found", message: "Service openplantbook.get not found." }).kind,
    "integration",
  );
  assert.equal(describeFailure({ message: "Service openplantbook.get not found" }).kind, "integration");
  assert.equal(describeFailure({ code: "home_assistant_error", message: "Rate limit reached" }).kind, "other");
  assert.equal(describeFailure("boom").message, "boom");
  assert.equal(describeFailure(undefined).kind, "other");
  assert.equal(describeFailure({ message: "x".repeat(500) }).message.length, 160);
});

test("searchOptions turns { pid: name } into dropdown options", () => {
  assert.deepEqual(
    searchOptions({ "monstera deliciosa": "Monstera deliciosa", "ficus elastica": "Ficus elastica" }).map((o) => ({
      ...o,
    })),
    [
      { value: "monstera deliciosa", label: "Monstera deliciosa" },
      { value: "ficus elastica", label: "Ficus elastica" },
    ],
  );
  assert.deepEqual(
    searchOptions({ a: 1, b: "B" }).map((o) => ({ ...o })),
    [{ value: "b", label: "B" }],
  );
  assert.deepEqual(searchOptions(null), []);
  assert.deepEqual(searchOptions("nope"), []);
});
