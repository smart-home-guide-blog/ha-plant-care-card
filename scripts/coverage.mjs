import { spawnSync } from "node:child_process";
import { readFileSync, rmSync } from "node:fs";
import { build } from "esbuild";

// Coverage of the card, measured on the same kind of bundle that ships.
// The report lists lines of that throwaway build (.coverage-build), not of src/:
// Node does not map V8 coverage of vm-loaded scripts back through source maps.
//
// The species table is collapsed to a single JSON.parse line here. Left as an object
// literal it is hundreds of "executed" lines of data, which would inflate the number
// without testing any behavior.
const OUT_DIR = ".coverage-build";
const OUT_FILE = `${OUT_DIR}/ha-plant-care-card.js`;
const MIN_LINES = Number(process.env.COVERAGE_MIN_LINES ?? 95);
const MIN_BRANCHES = Number(process.env.COVERAGE_MIN_BRANCHES ?? 85);
const MIN_FUNCTIONS = Number(process.env.COVERAGE_MIN_FUNCTIONS ?? 95);

const collapseSpeciesData = {
  name: "collapse-species-data",
  setup(b) {
    b.onLoad({ filter: /species\.json$/ }, (args) => ({
      contents: `export default JSON.parse(${JSON.stringify(readFileSync(args.path, "utf8"))});`,
      loader: "js",
    }));
  },
};

rmSync(OUT_DIR, { recursive: true, force: true });
await build({
  entryPoints: ["src/ha-plant-care-card.ts"],
  outfile: OUT_FILE,
  bundle: true,
  format: "iife",
  target: "es2022",
  platform: "browser",
  charset: "utf8",
  plugins: [collapseSpeciesData],
  logLevel: "warning",
});

const result = spawnSync(
  process.execPath,
  [
    "--test",
    "--experimental-test-coverage",
    `--test-coverage-include=${OUT_FILE}`,
    `--test-coverage-lines=${MIN_LINES}`,
    `--test-coverage-branches=${MIN_BRANCHES}`,
    `--test-coverage-functions=${MIN_FUNCTIONS}`,
    "tests/card.test.mjs",
    "tests/card-interaction.test.mjs",
  ],
  { stdio: "inherit", env: { ...process.env, PLANT_BUNDLE: OUT_FILE } },
);

rmSync(OUT_DIR, { recursive: true, force: true });
process.exit(result.status ?? 1);
