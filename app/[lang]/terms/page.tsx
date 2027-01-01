import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalText } from "@/components/LegalText";
import { SubPage } from "@/components/SubPage";
import { getDictionary, isLang } from "@/content";
import { alternates } from "@/lib/alternates";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: getDictionary(lang).legal.termsTitle, ...alternates(lang, "/terms") };
}

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <SubPage lang={lang} t={t} path="/terms" title={t.legal.termsTitle}>
      <LegalText draft={t.legal.draft} parts={t.legal.terms} missing={{}} />
    </SubPage>
  );
}
