import type { Dictionary, Lang } from "@/content";
import { Footer } from "./Footer";
import { Header } from "./Header";

type Props = { lang: Lang; t: Dictionary; path: string; title: string; children: React.ReactNode };

export const SubPage = ({ lang, t, path, title, children }: Props) => (
  <>
    <Header lang={lang} t={t} path={path} />
    <main id="main" className="subpage">
      <h1>{title}</h1>
      {children}
      <a className="text-link" href={`/${lang}`}>{t.actions.back}</a>
    </main>
    <Footer lang={lang} t={t} />
  </>
);
