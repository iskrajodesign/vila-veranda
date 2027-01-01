"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photos } from "@/content/photos";
import { temporaryPhotos } from "@/content/temporary";
import type { SectionProps } from "./types";

/** Само слики што ги нема во другите секции. Распоред: лево две мали над една голема, десно две една под друга, долу ред од три. Редот ги следи местата во globals.css. */
const mosaic = ["eggs", "cheese", "stew", "soup", "spoon", "pot", "spread", "bread"] as const;

export function Gallery({ t }: SectionProps) {
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setCurrent((i) => (i + by + mosaic.length) % mosaic.length);

  return (
    <section id="gallery" className="gallery sand">
      <h2>{t.gallery.title}</h2>
      <ul className="mosaic">
        {mosaic.map((key, i) => (
          <li key={key}>
            <button type="button" aria-label={`${t.gallery.open}: ${t.photos[key]}`} onClick={() => { setCurrent(i); dialog.current?.showModal(); }}>
              <Image src={photos[key]} alt="" fill sizes="(max-width: 860px) 100vw, 65vw" placeholder="blur" />
              {temporaryPhotos.includes(key) && <span className="tag">{t.temporary}</span>}
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={t.gallery.title}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
      >
        <Image src={photos[mosaic[current]]} alt={t.photos[mosaic[current]]} sizes="100vw" loading="lazy" />
        <div>
          <button type="button" onClick={() => step(-1)}>{t.gallery.previous}</button>
          <button type="button" onClick={() => step(1)}>{t.gallery.next}</button>
          <button type="button" onClick={() => dialog.current?.close()}>{t.gallery.close}</button>
        </div>
      </dialog>
    </section>
  );
}
