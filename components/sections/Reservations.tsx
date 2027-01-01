import { BookingForm } from "@/components/booking/BookingForm";
import { restaurant } from "@/content/restaurant";
import type { SectionProps } from "./types";

export const Reservations = ({ lang, t }: SectionProps) => (
  <section id="reservations" className="reservations">
    <div className="reservations-text">
      <div>
        <p className="label">{t.nav.reservations}</p>
        <h2>{t.booking.title} <em>{t.booking.titleAccent}</em></h2>
      </div>
      <div>
        <h3 className="label">{t.booking.byPhone}</h3>
        <a href={`tel:${restaurant.phone.link}`}>{restaurant.phone.display}</a>
      </div>
    </div>
    <BookingForm lang={lang} t={t.booking} calendar={t.calendar} />
  </section>
);
