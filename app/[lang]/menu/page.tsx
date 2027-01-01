import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Missing } from "@/components/Missing";
import { SubPage } from "@/components/SubPage";
import { getDictionary, isLang } from "@/content";
import { dishes } from "@/content/restaurant";
import { alternates } from "@/lib/alternates";

export async function generateMetadata({ params }: PageProps<"/[lang]/menu">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = getDictionary(lang);
  return { title: `${t.menu.title}, ${t.name}`, ...alternates(lang, "/menu") };
}

export default async function MenuPage({ params }: PageProps<"/[lang]/menu">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <SubPage lang={lang} t={t} path="/menu" title={t.menu.title}>
      <div className="menu-list">
        {t.menu.categories.map((name, i) => (
          <section key={name}>
            <h2>{name}</h2>
            {dishes ? (
              <dl>{dishes[i].map((dish) => <div key={dish.name.mk}><dt>{dish.name[lang]}</dt><dd>{dish.price} {t.menu.currency}</dd></div>)}</dl>
            ) : (
              <p><Missing>{t.menu.missing}</Missing></p>
            )}
          </section>
        ))}
      </div>
      <p>{t.menu.allergens}</p>
    </SubPage>
  );
}
