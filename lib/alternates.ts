import type { Metadata } from "next";

/** Двете јазични верзии на иста страница, за Google. Адресите бараат SITE_URL. */
export function alternates(lang: string, path: string): Metadata {
  if (!process.env.SITE_URL) return {};
  return {
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { mk: `/mk${path}`, en: `/en${path}`, "x-default": `/mk${path}` },
    },
  };
}
