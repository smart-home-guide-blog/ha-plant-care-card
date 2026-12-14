import { build } from "esbuild";

// One readable file, no minification: HACS users and reviewers can read what they install.
// The built-in species list (data/species.json) is bundled, so the card works with no integration.
// It makes no request of its own: a species outside the list is looked up through the Open Plantbook
// integration in the user's Home Assistant, when that is installed.
await build({
  entryPoints: ["src/ha-plant-care-card.ts"],
  outfile: "dist/ha-plant-care-card.js",
  bundle: true,
  format: "iife",
  target: "es2022",
  platform: "browser",
  charset: "utf8",
  legalComments: "none",
  logLevel: "warning",
});
