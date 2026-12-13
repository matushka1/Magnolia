import type { Locale } from "../types";
import ka, { type Dictionary } from "./ka";
import en from "./en";
import ru from "./ru";

const dictionaries: Record<Locale, Dictionary> = { ka, en, ru };
export type { Dictionary };
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
