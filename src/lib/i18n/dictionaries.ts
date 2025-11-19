import { dictionary as ru } from "@/content/ru";
import { dictionary as en } from "@/content/en";
import { dictionary as uz } from "@/content/uz";
import { Locale } from "./locales";
import { Dictionary } from "./types";

export const dictionaries: Record<Locale, Dictionary> = {
  ru,
  uz,
  en
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
