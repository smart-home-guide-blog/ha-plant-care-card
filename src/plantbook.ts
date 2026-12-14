import type { Param } from "./i18n.ts";

/**
 * Species outside the built-in list (src/species.ts) come from the Open Plantbook integration that runs
 * inside the user's Home Assistant (https://github.com/Olen/home-assistant-openplantbook). It is
 * optional. The card never talks to Open Plantbook itself, so it needs no account, key or outside
 * request of its own.
 */

export interface Range {
  min?: number;
  max?: number;
  unit?: string;
}

export interface Species {
  /** Display name, as Open Plantbook spells it. */
  name: string;
  /** Where the numbers came from, shown on the card. */
  source: string;
  ranges: Partial<Record<Param, Range>>;
}

// Open Plantbook always reports these four in the same units, so the units are fixed here.
const FIELDS: Record<Param, { min: string; max: string; unit: string }> = {
  moisture: { min: "min_soil_moist", max: "max_soil_moist", unit: "%" },
  temperature: { min: "min_temp", max: "max_temp", unit: "°C" },
  illuminance: { min: "min_light_lux", max: "max_light_lux", unit: "lx" },
  conductivity: { min: "min_soil_ec", max: "max_soil_ec", unit: "µS/cm" },
};

const PARAMS = Object.keys(FIELDS) as Param[];

/**
 * Configs written for 0.6 and older named three plants. They are in the built-in list again; this maps
 * them to the Open Plantbook name for the case where the built-in list is bypassed. A name table, not data.
 */
export const LEGACY_SPECIES: Readonly<Record<string, string>> = {
  pothos: "epipremnum aureum",
  christmas_cactus: "schlumbergera bridgesii",
  flaming_katy: "kalanchoe blossfeldiana",
};

/** The `pid` Open Plantbook uses: the Latin name in lower case. */
export function normalizePid(raw: unknown): string {
  if (typeof raw !== "string") {
    return "";
  }
  const pid = raw.trim().replace(/\s+/g, " ").toLowerCase();
  return Object.hasOwn(LEGACY_SPECIES, pid) ? (LEGACY_SPECIES[pid] ?? "") : pid;
}

/** The entity the integration creates for a species, for example openplantbook.epipremnum_aureum. */
export function entityIdFor(pid: string): string {
  return `openplantbook.${pid.replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "")}`;
}

function toNumber(value: unknown): number | undefined {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : undefined;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

/**
 * Turns an Open Plantbook record (the attributes of the species entity, or the response of
 * `openplantbook.get`) into the ranges the card compares against. Returns null when the record has
 * no usable range, so the card can say so instead of judging against nothing.
 */
export function speciesFromData(data: unknown, pid: string): Species | null {
  if (typeof data !== "object" || data === null) {
    return null;
  }
  const record = data as Record<string, unknown>;
  const ranges: Partial<Record<Param, Range>> = {};
  for (const param of PARAMS) {
    const field = FIELDS[param];
    const min = toNumber(record[field.min]);
    const max = toNumber(record[field.max]);
    if (min === undefined && max === undefined) {
      continue;
    }
    // A range that contradicts itself is a data error. Judging against it would be a wrong answer.
    if (min !== undefined && max !== undefined && min > max) {
      continue;
    }
    ranges[param] = {
      ...(min === undefined ? {} : { min }),
      ...(max === undefined ? {} : { max }),
      unit: field.unit,
    };
  }
  if (Object.keys(ranges).length === 0) {
    return null;
  }
  const display = typeof record.display_pid === "string" && record.display_pid.trim() ? record.display_pid.trim() : pid;
  return { name: display, source: `Open Plantbook (${pid})`, ranges };
}

export type LookupFailure = "integration" | "other";

/** What went wrong with a call to the integration, in terms the card can word for the user. */
export function describeFailure(error: unknown): { kind: LookupFailure; message: string } {
  const record = typeof error === "object" && error !== null ? (error as Record<string, unknown>) : {};
  const message = typeof record.message === "string" ? record.message : typeof error === "string" ? error : "";
  // Home Assistant answers "not_found" when the service does not exist, i.e. the integration is missing.
  const missing = record.code === "not_found" || /service .*not found|not found.*service/i.test(message);
  return { kind: missing ? "integration" : "other", message: message.slice(0, 160) };
}

/** Search results: Open Plantbook answers with { pid: display name }. */
export function searchOptions(response: unknown): { value: string; label: string }[] {
  if (typeof response !== "object" || response === null) {
    return [];
  }
  return Object.entries(response as Record<string, unknown>)
    .filter(([, name]) => typeof name === "string")
    .map(([pid, name]) => ({ value: pid, label: String(name) }));
}
