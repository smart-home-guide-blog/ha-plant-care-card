import type { Strings } from "./types.ts";

export const nl: Strings = {
  rtl: false,
  labels: {
    moisture: "Bodemvocht",
    temperature: "Temperatuur",
    illuminance: "Licht",
    conductivity: "Voedingsstoffen (EC)",
    battery: "Batterij",
  },
  status: { ok: "ok", low: "te laag", high: "te hoog", noReading: "geen meting", noData: "geen gegevens" },
  showHistory: "geschiedenis tonen",
  ideal: "ideaal",
  atLeast: "minstens",
  upTo: "tot",
  noSpeciesData: "geen soortgegevens",
  pickSpecies: "Kies een soort in de kaarteditor om te vergelijken.",
  noReadings: "Nog geen metingen om te vergelijken.",
  allGood: "Alles goed. De omstandigheden passen bij deze soort.",
  partial: "{checked} van {total} gecontroleerd, alles goed. De rest heeft geen soortgegevens of meting.",
  issues: { one: "1 ding heeft aandacht nodig.", other: "{n} dingen hebben aandacht nodig." },
  sensorBattery: "Sensorbatterij",
  source: "Bron",
  noSpecies: "Geen soort gekozen",
  defaultName: "Plant",
  loadingSpecies: "Soortgegevens laden uit Open Plantbook...",
  noIntegration: "Installeer de Open Plantbook-integratie om de bereiken van de soort te krijgen.",
  lookupFailed: "Deze soort kon niet uit Open Plantbook worden geladen.",
  noResults: "Geen overeenkomende soort in Open Plantbook.",
  lightAverage: "Daglichtgemiddelde",
  lightNoStats:
    "Licht wordt beoordeeld op dag-, week- en maandgemiddelden. Deze sensor heeft nog geen langetermijnstatistieken.",
  advice: {
    moisture: {
      low: { title: "Geef de plant water", detail: "De grond is droger dan deze soort fijn vindt." },
      high: { title: "Laat de grond opdrogen", detail: "Wacht met water geven en controleer de afvoer." },
    },
    temperature: {
      low: { title: "Zet hem ergens warmer", detail: "Houd hem uit de tocht en weg van koude ramen." },
      high: { title: "Zet hem weg van warmte", detail: "Vermijd radiatoren en felle middagzon." },
    },
    illuminance: {
      low: { title: "Geef hem meer licht", detail: "Zet hem dichter bij een raam of gebruik een kweeklamp." },
      high: { title: "Bescherm tegen directe zon", detail: "Zet hem verder van het raam of gebruik een gordijn." },
    },
    conductivity: {
      low: { title: "Geef een lichte bemesting", detail: "Het voedingsniveau in de grond is laag." },
      high: { title: "Spoel de grond met water", detail: "Pauzeer de bemesting tot het niveau daalt." },
    },
  },
  editor: {
    name: "Plantnaam",
    species: "Soort",
    image: "Foto (kies of upload een afbeelding)",
    moisture: "Bodemvochtsensor",
    temperature: "Temperatuursensor",
    illuminance: "Lichtsensor",
    conductivity: "Voedingssensor (geleidbaarheid)",
    battery: "Sensorbatterij",
    search: "Zoeken in Open Plantbook",
  },
};
