"use client";

import Image from "next/image";
import { useRef } from "react";
import logo from "@/images/logo.jpg";
import type { Dictionary, Lang } from "@/content";

const sections = ["story", "menu", "gallery", "contact", "reservations"] as const;

/** Секцијата што е моментално на екранот, за промената на јазик да не ве врати на почеток. */
function currentSection() {
  const line = window.innerHeight * 0.4;
  const found = [...document.querySelectorAll<HTMLElement>("main > section[id]")].filter((s) => s.getBoundingClientRect().top <= line).at(-1);
  return found && found.id !== "top" ? `#${found.id}` : "";
}

export function Header({ lang, t, home = false, path = "" }: { lang: Lang; t: Dictionary; home?: boolean; path?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  const base = home ? "" : `/${lang}`;
  const other = lang === "mk" ? "en" : "mk";
  const links = sections.map((id) => (
    <a key={id} href={`${base}#${id}`} onClick={() => dialog.current?.close()}>{t.nav[id]}</a>
  ));
  const language = (
    <a className="language" href={`/${other}${path}`} hrefLang={other} lang={other} aria-label={t.language.label} onClick={(e) => { if (home) e.currentTarget.hash = currentSection(); }}>
      {t.language.switchTo}
    </a>
  );

  return (
    <>
      <header className="header">
        <a className="skip" href="#main">{t.skip}</a>
        <a className="logo" href={home ? "#top" : base}><Image src={logo} alt={t.logo} sizes="170px" preload /><span>{t.kind}</span></a>
        <nav aria-label={t.nav.label}>{links}</nav>
        {language}
        <button type="button" className="burger" aria-label={t.nav.open} onClick={() => dialog.current?.showModal()}><i /><i /></button>
      </header>
      <dialog ref={dialog} className="mobile-nav" aria-label={t.nav.label}>
        <button type="button" onClick={() => dialog.current?.close()}>{t.nav.close}</button>
        <nav aria-label={t.nav.label}>{links}</nav>
      </dialog>
    </>
  );
}
