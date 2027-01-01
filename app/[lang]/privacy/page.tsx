import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalText } from "@/components/LegalText";
import { SubPage } from "@/components/SubPage";
import { getDictionary, isLang } from "@/content";
import { alternates } from "@/lib/alternates";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: getDictionary(lang).legal.privacyTitle, ...alternates(lang, "/privacy") };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <SubPage lang={lang} t={t} path="/privacy" title={t.legal.privacyTitle}>
      <LegalText draft={t.legal.draft} parts={t.legal.privacy} missing={{ 0: t.missing.legalEntity, 4: t.missing.retention }} ids={{ 5: "cookies" }} />
    </SubPage>
  );
}
