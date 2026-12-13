import { build } from "esbuild";

// One readable file, no minification: HACS users and reviewers can read what they install.
// The species table is imported from data/species.json and bundled, so the card makes no request.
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
