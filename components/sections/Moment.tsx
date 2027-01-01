import { Photo } from "@/components/Photo";
import { restaurant } from "@/content/restaurant";
import type { SectionProps } from "./types";

export const Moment = ({ t }: SectionProps) => (
  <section id="moment" className="moment">
    <h2>{t.moment}</h2>
    <Photo t={t} name="steak" sizes="100vw" className="opening" />
    <a className="button outline" href="#reservations">{t.actions.reserve}</a>
    <div className="events">
      <h3 className="label">{t.events.label}</h3>
      <div>
        <p className="events-lead">{t.events.lead}</p>
        <p>{t.events.text}</p>
        <a href={`tel:${restaurant.phone.link}`}>{restaurant.phone.display}</a>
      </div>
    </div>
  </section>
);
