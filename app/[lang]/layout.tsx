import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { CleanUrl } from "@/components/CleanUrl";
import { getDictionary, isLang, languages } from "@/content";
import "../globals.css";

// Курзивот и текстот ги имаат македонските форми (locl MKD), па lang="mk" мора да остане на <html>.
const forumCyrillic = localFont({ src: "../../fonts/forum-cyrillic.woff2", variable: "--forum-cyrillic", adjustFontFallback: false });
const forumLatin = localFont({ src: "../../fonts/forum-latin.woff2", variable: "--forum-latin", adjustFontFallback: false });
const italic = localFont({ src: "../../fonts/display-italic.woff2", weight: "300", style: "italic", variable: "--italic", fallback: ["Georgia", "serif"] });
const text = localFont({ src: "../../fonts/text.woff2", weight: "400 600", variable: "--text", fallback: ["Candara", "sans-serif"] });

const site = process.env.SITE_URL;

export const dynamicParams = false;
export const generateStaticParams = () => languages.map((lang) => ({ lang }));
export const viewport: Viewport = { themeColor: "#252A22" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    ...meta,
    // Без SITE_URL сајтот е проба и пребарувачите не го индексираат.
    ...(site ? { metadataBase: new URL(site) } : { robots: { index: false, follow: false } }),
  };
}

export default async function Layout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={[forumCyrillic, forumLatin, italic, text].map((f) => f.variable).join(" ")}>
      <body>{children}<CleanUrl /></body>
    </html>
  );
}
