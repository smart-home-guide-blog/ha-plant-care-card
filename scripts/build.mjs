import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SPECIES_PATH = "data/species.json";
const CARD_SOURCE_PATH = "src/ha-plant-care-card.js";
const BUNDLE_PATH = "dist/ha-plant-care-card.js";

const species = JSON.parse(readFileSync(SPECIES_PATH, "utf8"));
const source = readFileSync(CARD_SOURCE_PATH, "utf8");

mkdirSync("dist", { recursive: true });
writeFileSync(BUNDLE_PATH, `window.__PLANT_CARE_SPECIES__ = ${JSON.stringify(species)};\n${source}`);
console.log(`Wrote ${BUNDLE_PATH}`);
