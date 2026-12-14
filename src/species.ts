import speciesData from "../data/species.json";
import type { Param } from "./i18n.ts";
import type { Range, Species } from "./plantbook.ts";

/**
 * The built-in species list: plain data in data/species.json, bundled at build time, so a card works
 * with no integration, no account and no request. Every entry names the Open Plantbook record its
 * numbers were read from. Keys starting with "_" are notes, not plants.
 */

type Entry = { name: string; pid?: string; source: string } & Partial<Record<Param, Range>>;

const PARAMS: Param[] = ["moisture", "temperature", "illuminance", "conductivity"];

const BUNDLED = Object.fromEntries(
  Object.entries(speciesData as unknown as Record<string, Entry | string>).filter(
    (pair): pair is [string, Entry] => !pair[0].startsWith("_") && typeof pair[1] === "object",
  ),
);

/** The Open Plantbook name of each entry (its Latin name in lower case), so either spelling finds it. */
const BY_PID = new Map(
  Object.entries(BUNDLED).flatMap(([key, entry]) => (entry.pid ? [[entry.pid.toLowerCase(), key] as const] : [])),
);

function clean(raw: unknown): string {
  return typeof raw === "string" ? raw.trim().replace(/\s+/g, " ").toLowerCase() : "";
}

/** The built-in entry for a configured species: by its key (`monstera`) or its Open Plantbook name. */
export function bundledSpecies(raw: unknown): Species | null {
  const text = clean(raw);
  if (!text) {
    return null;
  }
  const key = Object.hasOwn(BUNDLED, text) ? text : (BY_PID.get(text) ?? text.replace(/[\s-]+/g, "_"));
  const entry = Object.hasOwn(BUNDLED, key) ? BUNDLED[key] : undefined;
  if (!entry) {
    return null;
  }
  const ranges: Partial<Record<Param, Range>> = {};
  for (const param of PARAMS) {
    const range = entry[param];
    if (range) {
      ranges[param] = { ...range };
    }
  }
  return { name: entry.name, source: entry.source, ranges };
}

/** What the editor's species dropdown offers before any search, sorted by name. */
export function bundledOptions(): { value: string; label: string }[] {
  return Object.entries(BUNDLED)
    .map(([value, entry]) => ({ value, label: entry.name }))
    .sort((a, b) => a.label.localeCompare(b.label));
}
