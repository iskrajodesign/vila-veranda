import { Missing } from "@/components/Missing";
import { rating, reviews } from "@/content/restaurant";
import type { SectionProps } from "./types";

export const Reviews = ({ lang, t }: SectionProps) => (
  <section id="reviews" className="reviews cream">
    <h2>{t.reviews.title}</h2>
    <div className="rating">
      <b>{lang === "mk" ? String(rating.value).replace(".", ",") : rating.value}</b>
      <p><span>{t.reviews.outOf}</span>{rating.count} {t.reviews.count}</p>
    </div>
    <ul>
      {reviews.map((r) => (
        <li key={r.text.mk}>
          <blockquote>{lang === "mk" ? `„${r.text.mk}“` : `“${r.text.en}”`}</blockquote>
          <div><span className="initials" aria-hidden>{r.initials}</span><p><b>{r.initials}</b>{r.from[lang]}</p></div>
        </li>
      ))}
      {Array.from({ length: Math.max(0, 3 - reviews.length) }, (_, i) => (
        <li key={i}>
          <blockquote><Missing>{t.reviews.missing}</Missing></blockquote>
          <div><span className="initials" /><p><Missing>{t.reviews.missingName}</Missing></p></div>
        </li>
      ))}
    </ul>
  </section>
);
