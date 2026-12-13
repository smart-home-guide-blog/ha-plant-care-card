import { readFileSync } from "node:fs";

// One release number lives in four places. This fails when they disagree, so a
// tag can never ship a card that reports a different version than its release.

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

const pkg = JSON.parse(read("package.json")).version;
const source = read("src/ha-plant-care-card.ts").match(/(?:const|var) CARD_VERSION = "([^"]+)"/)?.[1];
const bundle = read("dist/ha-plant-care-card.js").match(/(?:const|var) CARD_VERSION = "([^"]+)"/)?.[1];
const changelog = read("CHANGELOG.md").match(/^## \[?v?(\d+\.\d+\.\d+)/m)?.[1];

const found = {
  "package.json": pkg,
  "src CARD_VERSION": source,
  "dist CARD_VERSION": bundle,
  "CHANGELOG top entry": changelog,
};
const distinct = new Set(Object.values(found));

if (distinct.size !== 1 || distinct.has(undefined)) {
  console.error("Version mismatch:");
  for (const [where, version] of Object.entries(found)) {
    console.error(`  ${where}: ${version ?? "not found"}`);
  }
  process.exit(1);
}

const tag = process.env.GITHUB_REF_TYPE === "tag" ? process.env.GITHUB_REF_NAME : "";
if (tag && tag !== `v${pkg}`) {
  console.error(`Tag ${tag} does not match package version v${pkg}`);
  process.exit(1);
}

console.info(`Version ${pkg} is consistent everywhere.`);
