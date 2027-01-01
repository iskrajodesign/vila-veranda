"use client";

import Image from "next/image";
import { useState } from "react";
import { photos } from "@/content/photos";
import type { SectionProps } from "./types";

// По една фотографија за секоја категорија, по истиот ред.
const stage = ["grill", "meat", "beans", "salad"] as const;

export function Menu({ lang, t }: SectionProps) {
  const [active, setActive] = useState(0);
  return (
    <section id="menu" className="menu cream">
      <div>
        <p className="label">{t.menu.label}</p>
        <h2>{t.menu.title}</h2>
        <p className="menu-lead">{t.menu.text}</p>
        <div className="categories">
          {t.menu.categories.map((name, i) => (
            <button key={name} type="button" aria-pressed={active === i} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>{name}</button>
          ))}
        </div>
        <a className="text-link" href={`/${lang}/menu`}>{t.actions.fullMenu}</a>
      </div>
      <div className="stage">
        {stage.map((name, i) => (
          <Image key={name} src={photos[name]} alt={active === i ? t.photos[name] : ""} fill sizes="(max-width: 860px) 100vw, 55vw" placeholder="blur" data-active={active === i} />
        ))}
      </div>
    </section>
  );
}
