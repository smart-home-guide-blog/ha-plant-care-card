import { ar } from "./locales/ar.ts";
import { bn } from "./locales/bn.ts";
import { de } from "./locales/de.ts";
import { en } from "./locales/en.ts";
import { es } from "./locales/es.ts";
import { fr } from "./locales/fr.ts";
import { hi } from "./locales/hi.ts";
import { id } from "./locales/id.ts";
import { it } from "./locales/it.ts";
import { ja } from "./locales/ja.ts";
import { ko } from "./locales/ko.ts";
import { nl } from "./locales/nl.ts";
import { pl } from "./locales/pl.ts";
import { pt } from "./locales/pt.ts";
import { ru } from "./locales/ru.ts";
import { tr } from "./locales/tr.ts";
import { uk } from "./locales/uk.ts";
import { vi } from "./locales/vi.ts";
import { zhHans } from "./locales/zh-hans.ts";
import { zhHant } from "./locales/zh-hant.ts";

export type { AdviceText, Param, PluralForms, SensorKey, Side, Strings } from "./locales/types.ts";

/**
 * Keys are BCP 47 tags, also used as the locale for number formatting.
 * To add a language: copy locales/en.ts, translate it, and register it here.
 * TypeScript refuses a locale with a missing key.
 */
export const STRINGS = {
  en,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
  hi,
  es,
  fr,
  ar,
  bn,
  pt,
  ru,
  ja,
  de,
  pl,
  it,
  ko,
  tr,
  id,
  nl,
  uk,
  vi,
} as const;

export type Language = keyof typeof STRINGS;

/** Home Assistant reports tags like "pl", "en-GB", "pt-BR" or "zh-Hant". Unknown languages get English. */
export function resolveLanguage(tag: string | undefined): Language {
  const lower = (tag ?? "en").toLowerCase().replace("_", "-");
  if (lower === "zh" || lower.startsWith("zh-")) {
    return /(^|-)(hant|tw|hk|mo)(-|$)/.test(lower) ? "zh-Hant" : "zh-Hans";
  }
  const base = lower.split("-")[0] ?? "en";
  return Object.hasOwn(STRINGS, base) ? (base as Language) : "en";
}

function numerals(language: Language, value: number): string {
  return new Intl.NumberFormat(language).format(value);
}

/** The "N things need attention" sentence, in the plural form the language asks for. */
export function formatIssues(language: Language, count: number): string {
  const forms = STRINGS[language].issues;
  const category = new Intl.PluralRules(language).select(count);
  return (forms[category] ?? forms.other).replace("{n}", numerals(language, count));
}

export function formatPartial(language: Language, checked: number, total: number): string {
  return STRINGS[language].partial
    .replace("{checked}", numerals(language, checked))
    .replace("{total}", numerals(language, total));
}
