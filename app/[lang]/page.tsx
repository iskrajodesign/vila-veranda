import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Offer } from "@/components/Offer";
import { MobileBar } from "@/components/MobileBar";
import { Contact } from "@/components/sections/Contact";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Menu } from "@/components/sections/Menu";
import { Moment } from "@/components/sections/Moment";
import { Reservations } from "@/components/sections/Reservations";
import { Reviews } from "@/components/sections/Reviews";
import { Story } from "@/components/sections/Story";
import { getDictionary, isLang } from "@/content";
import { alternates } from "@/lib/alternates";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  return alternates((await params).lang, "");
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDictionary(lang);
  const props = { lang, t };
  return (
    <>
      <Header {...props} home />
      <main id="main">
        <Hero {...props} />
        <Story {...props} />
        <Menu {...props} />
        <Moment {...props} />
        <Reviews {...props} />
        <Gallery {...props} />
        <Reservations {...props} />
        <Contact {...props} />
      </main>
      <Footer {...props} />
      <Offer lang={lang} t={t.offer} />
      <MobileBar call={t.actions.call} reserve={t.actions.reserve} />
    </>
  );
}
