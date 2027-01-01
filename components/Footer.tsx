import Image from "next/image";
import sign from "@/images/sign.jpg";
import type { Dictionary, Lang } from "@/content";
import { restaurant as r } from "@/content/restaurant";
import { Sentences } from "./Sentences";
import { Social } from "./Social";

const sections = ["story", "menu", "gallery", "contact", "reservations"] as const;

export const Footer = ({ lang, t }: { lang: Lang; t: Dictionary }) => (
  <footer className="footer">
    <div className="footer-main">
      <div>
        <Image className="sign" src={sign} alt={t.logo} sizes="(max-width: 860px) 100vw, 340px" placeholder="blur" />
        <p className="footer-tagline"><em>{t.hero.tagline}</em></p>
        <h2 className="label">{t.footer.follow}</h2>
        <Social />
      </div>
      <nav aria-label={t.footer.pages}>
        <h2 className="label">{t.footer.pages}</h2>
        {sections.map((id) => <a key={id} href={`/${lang}#${id}`}>{t.nav[id]}</a>)}
      </nav>
      <div>
        <h2 className="label">{t.footer.contact}</h2>
        <address>
          {t.fullName}<br />
          {r.street[lang]}{"\u00a0"}{r.streetNumber}<br />
          {r.postcode} {r.city[lang]}<br />
          <a href={`tel:${r.phone.link}`}>{r.phone.display}</a><br />
          <a href={`mailto:${r.email}`}>{r.email}</a>
        </address>
      </div>
      <div className="footer-hours">
        <h2 className="label">{t.contact.hours}</h2>
        <dl>{t.contact.rows.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl>
      </div>
    </div>
    <div className="footer-legal">
      <p><Sentences text={`© ${new Date().getFullYear()} ${t.fullName}. ${t.footer.rights}`} /></p>
      <nav aria-label={t.footer.rules}>
        <a href={`/${lang}/privacy`}>{t.footer.privacy}</a>
        <a href={`/${lang}/privacy#cookies`}>{t.footer.cookies}</a>
        <a href={`/${lang}/terms`}>{t.footer.terms}</a>
      </nav>
    </div>
  </footer>
);
