import { Photo } from "@/components/Photo";
import { restaurant } from "@/content/restaurant";
import type { SectionProps } from "./types";

export const Hero = ({ lang, t }: SectionProps) => (
  <section id="top" className="hero">
    <Photo t={t} name="hall" sizes="100vw" priority />
    <div className="hero-text">
      <h1><small>{t.fullName}<span className="sr-only">. </span></small>{t.hero.title}</h1>
      <em>{t.hero.tagline}</em>
      <p>{restaurant.street[lang]}{"\u00a0"}{restaurant.streetNumber}, {restaurant.city[lang]}</p>
    </div>
    <a className="button" href="#reservations">{t.actions.reserve}</a>
  </section>
);
