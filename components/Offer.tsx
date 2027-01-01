"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Dictionary, Lang } from "@/content";
import { photos } from "@/content/photos";
import { offer, restaurant } from "@/content/restaurant";
import { localNow } from "@/lib/booking/rules";
import { Missing } from "./Missing";

const seen = "vila-veranda-offer";

const Sprig = ({ className }: { className: string }) => (
  <svg className={`sprig ${className}`} viewBox="0 0 90 120" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M44 118C46 84 42 46 54 6" />
    <path d="M45 96C30 96 16 88 10 74c16-2 30 6 35 22ZM46 84c16-2 28-12 32-28-16 2-29 12-32 28ZM45 68C32 66 21 57 18 44c14 0 25 10 27 24ZM46 55c13-3 23-13 25-27-14 3-24 13-25 27ZM47 41c-10-3-17-11-18-22 11 2 18 11 18 22Z" />
  </svg>
);

/** Се појавува еднаш при посета, до крајот на денот на прославата. */
export function Offer({ lang, t }: { lang: Lang; t: Dictionary["offer"] }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (localNow(new Date(), restaurant.timeZone).date > offer.date) return;
    try {
      if (sessionStorage.getItem(seen)) return;
    } catch {
      // Прелистувачот не дава меморија: банерот се покажува пак.
    }
    const timer = setTimeout(() => {
      if (document.querySelector("dialog[open]")) return;
      dialog.current?.showModal();
      dialog.current?.querySelector("h2")?.focus();
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const close = () => dialog.current?.close();
  const remember = () => {
    try {
      sessionStorage.setItem(seen, "1");
    } catch {}
  };

  return (
    <dialog ref={dialog} className="offer" aria-labelledby="offer-title" onClose={remember} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="offer-box">
        <Image src={photos.booth} alt="" fill sizes="(max-width: 860px) 100vw, 900px" />
        <button type="button" className="offer-close" onClick={close}>{t.close}</button>
        <h2 id="offer-title" tabIndex={-1}><span>{t.title}</span></h2>
        <div className="offer-text">
          <p className="offer-date">{t.date}</p>
          <p>{t.text}</p>
          <h3>{t.evening}</h3>
          <p>{offer.details ? offer.details[lang] : <Missing>{t.missing}</Missing>}</p>
        </div>
        <div className="offer-actions">
          <Sprig className="one" />
          <a className="button" href="#reservations" onClick={() => { close(); window.dispatchEvent(new CustomEvent("booking-date", { detail: offer.date })); }}>{t.reserve}</a>
          <a className="button" href={`/${lang}/menu`} onClick={close}>{t.menu}</a>
          <Sprig className="two" />
        </div>
      </div>
    </dialog>
  );
}
