import { en } from "./en";
import { mk } from "./mk";
import type { Dictionary } from "./types";

export const languages = ["mk", "en"] as const;
export type Lang = (typeof languages)[number];

const dictionaries: Record<Lang, Dictionary> = { mk, en };

export const isLang = (value: string): value is Lang => (languages as readonly string[]).includes(value);
export const getDictionary = (lang: Lang) => dictionaries[lang];
export type { Dictionary };
