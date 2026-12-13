import type { Strings } from "./types.ts";

export const en: Strings = {
  rtl: false,
  labels: {
    moisture: "Soil moisture",
    temperature: "Temperature",
    illuminance: "Light",
    conductivity: "Nutrients (EC)",
    battery: "Battery",
  },
  status: { ok: "ok", low: "low", high: "high", noReading: "no reading", noData: "no data" },
  showHistory: "show history",
  ideal: "ideal",
  atLeast: "at least",
  upTo: "up to",
  noSpeciesData: "no species data",
  pickSpecies: "Pick a species in the card editor to compare.",
  noReadings: "No readings to compare yet.",
  allGood: "All good. Conditions fit this species.",
  partial: "{checked} of {total} checked, all fine. The rest has no species data or no reading.",
  issues: { one: "1 thing needs attention.", other: "{n} things need attention." },
  sensorBattery: "Sensor battery",
  source: "Source",
  exampleValues: "Species ranges are example values, not verified.",
  noSpecies: "No species selected",
  defaultName: "Plant",
  advice: {
    moisture: {
      low: { title: "Water the plant", detail: "The soil is drier than this species likes." },
      high: { title: "Let the soil dry out", detail: "Hold off watering and check drainage." },
    },
    temperature: {
      low: { title: "Move it somewhere warmer", detail: "Keep it away from drafts and cold windows." },
      high: { title: "Move it away from heat", detail: "Avoid radiators and direct midday sun." },
    },
    illuminance: {
      low: { title: "Give it more light", detail: "Move it closer to a window or add a grow light." },
      high: { title: "Shade it from direct sun", detail: "Move it back from the window or use a curtain." },
    },
    conductivity: {
      low: { title: "Fertilize lightly", detail: "Nutrient level in the soil is low." },
      high: { title: "Flush the soil with water", detail: "Pause fertilizer until the level drops." },
    },
  },
  editor: {
    name: "Plant name",
    species: "Species",
    image: "Photo (choose or upload an image)",
    moisture: "Soil moisture sensor",
    temperature: "Temperature sensor",
    illuminance: "Light sensor",
    conductivity: "Nutrients (conductivity) sensor",
    battery: "Sensor battery",
  },
};
