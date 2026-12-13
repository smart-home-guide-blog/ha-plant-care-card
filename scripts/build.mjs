import { build } from "esbuild";

// One readable file, no minification: HACS users and reviewers can read what they install.
// The card bundles no plant data and makes no request of its own: species ranges come from the
// Open Plantbook integration in the user's Home Assistant.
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
