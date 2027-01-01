import { Missing } from "@/components/Missing";
import { rating, reviews } from "@/content/restaurant";
import { ReviewCards } from "./ReviewCards";
import type { SectionProps } from "./types";

const star = "M12 2.5l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.4 9.5l6.700-.9z";
const Row = () => <svg viewBox="0 0 120 24" width="130" height="26">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={star} transform={`translate(${i * 24})`} fill="currentColor" />)}</svg>;

/** Пет ѕвезди, пополнети точно колку што е оценката. */
const Stars = () => <span className="stars" aria-hidden><Row /><span style={{ width: `${(rating.value / 5) * 100}%` }}><Row /></span></span>;

export const Reviews = ({ lang, t }: SectionProps) => (
  <section id="reviews" className="reviews cream">
    <h2>{t.reviews.title}</h2>
    <div className="rating">
      <div><b>{lang === "mk" ? String(rating.value).replace(".", ",") : rating.value}</b><Stars /></div>
      <p><span>{t.reviews.outOf}</span>{rating.count} {t.reviews.count}</p>
    </div>
    <ReviewCards label={t.reviews.title} previous={t.gallery.previous} next={t.gallery.next}>
      {reviews.map((r) => (
        <li key={r.text.mk}>
          <div><span className="initials" aria-hidden>{r.initials}</span><p><b>{r.initials}</b>{r.from[lang]}</p></div>
          <blockquote>{r.text[lang]}</blockquote>
        </li>
      ))}
      {Array.from({ length: Math.max(0, 3 - reviews.length) }, (_, i) => (
        <li key={i}>
          <div><span className="initials" /><p><Missing>{t.reviews.missingName}</Missing></p></div>
          <blockquote><Missing>{t.reviews.missing}</Missing></blockquote>
        </li>
      ))}
    </ReviewCards>
  </section>
);
