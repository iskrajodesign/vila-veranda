import { Photo } from "@/components/Photo";
import { restaurant as r } from "@/content/restaurant";
import { OpenStatus } from "./OpenStatus";
import type { SectionProps } from "./types";

export const Contact = ({ lang, t }: SectionProps) => (
  <section id="contact" className="contact sand">
    <Photo t={t} name="booth" sizes="(max-width: 860px) 100vw, 55vw" />
    <div>
      <h2>{t.contact.title}</h2>
      <address>
        {r.street[lang]}{"\u00a0"}{r.streetNumber}<br />
        {r.postcode} {r.city[lang]}<br />
        <a href={`tel:${r.phone.link}`}>{r.phone.display}</a><br />
        <a href={`mailto:${r.email}`}>{r.email}</a>
      </address>
      <h3 className="sr-only">{t.contact.hours}</h3>
      <OpenStatus t={t.contact} />
      <dl>{t.contact.rows.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl>
    </div>
  </section>
);
