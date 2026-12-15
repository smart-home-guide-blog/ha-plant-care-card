import type { Strings } from "./types.ts";

export const de: Strings = {
  rtl: false,
  labels: {
    moisture: "Bodenfeuchte",
    temperature: "Temperatur",
    illuminance: "Licht",
    conductivity: "Nährstoffe (EC)",
    battery: "Batterie",
  },
  status: { ok: "ok", low: "zu niedrig", high: "zu hoch", noReading: "kein Messwert", noData: "keine Daten" },
  showHistory: "Verlauf anzeigen",
  ideal: "ideal",
  atLeast: "mindestens",
  upTo: "bis",
  noSpeciesData: "keine Artdaten",
  pickSpecies: "Wähle im Karteneditor eine Pflanzenart zum Vergleichen.",
  noReadings: "Noch keine Messwerte zum Vergleichen.",
  allGood: "Alles gut. Die Bedingungen passen zu dieser Art.",
  partial: "{checked} von {total} geprüft, alles in Ordnung. Der Rest hat keine Artdaten oder keinen Messwert.",
  issues: { one: "1 Punkt braucht Aufmerksamkeit.", other: "{n} Punkte brauchen Aufmerksamkeit." },
  sensorBattery: "Sensorbatterie",
  source: "Quelle",
  noSpecies: "Keine Art ausgewählt",
  defaultName: "Pflanze",
  loadingSpecies: "Artdaten werden von Open Plantbook geladen ...",
  noIntegration: "Installiere die Open-Plantbook-Integration, um Artbereiche zu erhalten.",
  lookupFailed: "Diese Art konnte nicht von Open Plantbook geladen werden.",
  noResults: "Keine passende Art in Open Plantbook gefunden.",
  lightAverage: "Tageslicht-Durchschnitt",
  lightNoStats:
    "Licht wird nach Tages-, Wochen- und Monatsdurchschnitt beurteilt. Dieser Sensor hat noch keine Langzeitstatistik.",
  advice: {
    moisture: {
      low: { title: "Pflanze gießen", detail: "Die Erde ist trockener, als diese Art es mag." },
      high: { title: "Erde abtrocknen lassen", detail: "Nicht gießen und den Abfluss prüfen." },
    },
    temperature: {
      low: { title: "An einen wärmeren Ort stellen", detail: "Vor Zugluft und kalten Fenstern schützen." },
      high: { title: "Weg von der Wärme stellen", detail: "Heizkörper und pralle Mittagssonne meiden." },
    },
    illuminance: {
      low: { title: "Mehr Licht geben", detail: "Näher ans Fenster stellen oder eine Pflanzenlampe nutzen." },
      high: { title: "Vor direkter Sonne schützen", detail: "Weiter vom Fenster abrücken oder einen Vorhang nutzen." },
    },
    conductivity: {
      low: { title: "Leicht düngen", detail: "Der Nährstoffgehalt in der Erde ist niedrig." },
      high: { title: "Erde mit Wasser spülen", detail: "Düngen pausieren, bis der Wert sinkt." },
    },
  },
  editor: {
    name: "Pflanzenname",
    species: "Art",
    image: "Foto (Bild auswählen oder hochladen)",
    moisture: "Bodenfeuchte-Sensor",
    temperature: "Temperatursensor",
    illuminance: "Lichtsensor",
    conductivity: "Nährstoff-Sensor (Leitfähigkeit)",
    battery: "Sensorbatterie",
    search: "Open Plantbook durchsuchen",
  },
};
