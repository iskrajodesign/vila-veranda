import { en } from "./en";
import { mk } from "./mk";
import type { Dictionary } from "./types";

export const languages = ["mk", "en"] as const;
export type Lang = (typeof languages)[number];

/** Кратките зборови, броевите и зборовите со цртичка не се делат од соседот кога редот се крши. */
const bind = (text: string) =>
  text
    .replace(/(?<![\p{L}\p{N}])(\p{L}{1,2}|што|зад|при|без|ако|the) (?=\S)/giu, "$1\u00a0")
    .replace(/ (?=\d)/g, "\u00a0")
    .replace(/\S+/g, (word) => (word.includes("@") ? word : word.replace(/(?<=\p{L})-(?=\p{L})/gu, "-\u2060")));

const tidy = <T,>(value: T): T => {
  if (typeof value === "string") return bind(value) as T;
  if (Array.isArray(value)) return value.map(tidy) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, v]) => [key, key === "meta" ? v : tidy(v)])) as T;
  return value;
};

const dictionaries: Record<Lang, Dictionary> = { mk: tidy<Dictionary>(mk), en: tidy<Dictionary>(en) };

export const isLang = (value: string): value is Lang => (languages as readonly string[]).includes(value);
export const getDictionary = (lang: Lang) => dictionaries[lang];
export type { Dictionary };
