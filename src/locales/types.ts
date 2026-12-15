export type Param = "moisture" | "temperature" | "illuminance" | "conductivity";
export type SensorKey = Param | "battery";
export type Side = "low" | "high";

export interface AdviceText {
  title: string;
  detail: string;
}

/**
 * Sentence forms by CLDR plural category (https://cldr.unicode.org/index/cldr-spec/plural-rules).
 * `other` is required and is the fallback. `{n}` is replaced by the count in the user's numerals.
 */
export interface PluralForms {
  other: string;
  zero?: string;
  one?: string;
  two?: string;
  few?: string;
  many?: string;
}

/**
 * Everything the card says in one language. TypeScript rejects a locale that misses a key, so a
 * new translation cannot silently fall back to a half-English card.
 */
export interface Strings {
  /** Right-to-left script: the card mirrors its layout. */
  rtl: boolean;
  labels: Record<SensorKey, string>;
  status: { ok: string; low: string; high: string; noReading: string; noData: string };
  showHistory: string;
  ideal: string;
  atLeast: string;
  upTo: string;
  noSpeciesData: string;
  pickSpecies: string;
  noReadings: string;
  allGood: string;
  /** Uses {checked} and {total}. */
  partial: string;
  issues: PluralForms;
  sensorBattery: string;
  source: string;
  noSpecies: string;
  defaultName: string;
  /** Shown while the Open Plantbook integration is being asked for a species. */
  loadingSpecies: string;
  /** The Open Plantbook integration is not installed in Home Assistant. */
  noIntegration: string;
  lookupFailed: string;
  /** The Open Plantbook search in the editor found nothing. */
  noResults: string;
  /** Light is judged on daylight averages; the row shows them under this label. */
  lightAverage: string;
  /** Shown when the light sensor has no long-term statistics, so there is no verdict. */
  lightNoStats: string;
  advice: Record<Param, Record<Side, AdviceText>>;
  editor: {
    name: string;
    species: string;
    image: string;
    moisture: string;
    temperature: string;
    illuminance: string;
    conductivity: string;
    battery: string;
    search: string;
  };
}
