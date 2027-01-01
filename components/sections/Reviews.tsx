import { Missing } from "@/components/Missing";
import { Sentences } from "@/components/Sentences";
import { rating, reviews } from "@/content/restaurant";
import { ReviewCards } from "./ReviewCards";
import type { SectionProps } from "./types";

const star = "M12 2.5l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.4 9.5l6.700-.9z";
const Row = () => <svg viewBox="0 0 120 24" width="130" height="26">{[0, 1, 2, 3, 4].map((i) => <path key={i} d={star} transform={`translate(${i * 24})`} fill="currentColor" />)}</svg>;

/** Пет ѕвезди, пополнети точно колку што е оценката. */
const Stars = ({ value }: { value: number }) => <span className="stars" aria-hidden><Row /><span style={{ width: `${(value / 5) * 100}%` }}><Row /></span></span>;

const Google = ({ size }: { size: number }) => (
  <svg className="google" viewBox="0 0 48 48" width={size} height={size} role="img" aria-label="Google">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

export const Reviews = ({ lang, t }: SectionProps) => (
  <section id="reviews" className="reviews cream">
    <h2>{t.reviews.title}</h2>
    <div className="rating">
      <svg className="shop" viewBox="0 0 48 48" width="56" height="56" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 21v20h32V21M5 18l5-11h28l5 11M5 18c0 7 9 7 9.5 0 0 7 9.5 7 9.5 0 0 7 9.5 7 9.5 0 .5 7 9.5 7 9.5 0zM14.5 18 17 7M24 18V7M33.5 18 31 7M19 41V29h10v12" />
      </svg>
      <div>
        <h3>{rating.place[lang]}</h3>
        <p className="score"><b>{lang === "mk" ? String(rating.value).replace(".", ",") : rating.value}</b><Stars value={rating.value} /></p>
        <p>{t.reviews.basedOn} {rating.count} {t.reviews.count}</p>
        <a href={rating.url} target="_blank" rel="noopener">{t.reviews.seeOn} <Google size={20} /></a>
      </div>
    </div>
    <ReviewCards label={t.reviews.title} previous={t.gallery.previous} next={t.gallery.next}>
      {reviews.map((r) => (
        <li key={r.text.mk}>
          <div><span className="initials" aria-hidden>{r.initials}</span><p><b>{r.initials}</b>{r.confirmed ? r.from[lang] : <Missing>{r.from[lang]}</Missing>}</p><Google size={20} /></div>
          {r.stars && <Stars value={r.stars} />}
          <blockquote><Sentences text={r.text[lang]} /></blockquote>
        </li>
      ))}
      {Array.from({ length: Math.max(0, 3 - reviews.length) }, (_, i) => (
        <li key={i}>
          <div><span className="initials" /><p><Missing>{t.reviews.missingName}</Missing></p><Google size={20} /></div>
          <Stars value={0} />
          <blockquote><Missing>{t.reviews.missing}</Missing></blockquote>
        </li>
      ))}
    </ReviewCards>
  </section>
);
