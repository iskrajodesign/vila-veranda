"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { photos } from "@/content/photos";
import { temporaryPhotos } from "@/content/temporary";
import type { SectionProps } from "./types";

/** Висина во проценти од екранот и однос на страните. Различните мерки се намерни. */
const reel = [
  { key: "cheese", tall: 74, wide: 62, ratio: 3 / 2 },
  { key: "salad", tall: 60, wide: 72, ratio: 4 / 5 },
  { key: "bread", tall: 74, wide: 62, ratio: 4 / 3 },
  { key: "toast", tall: 56, wide: 72, ratio: 4 / 5 },
  { key: "pot", tall: 74, wide: 62, ratio: 3 / 2 },
  { key: "spread", tall: 48, wide: 60, ratio: 1 },
] as const;

export function Gallery({ t }: SectionProps) {
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setCurrent((i) => (i + by + reel.length) % reel.length);

  return (
    <section id="gallery" className="gallery sand">
      <h2>{t.gallery.title}</h2>
      <ul className="reel">
        {reel.map(({ key, tall, wide, ratio }, i) => (
          <li key={key} style={{ "--h": `min(${tall}vh, ${wide}vw)`, "--r": ratio } as React.CSSProperties}>
            <button type="button" aria-label={`${t.gallery.open}: ${t.photos[key]}`} onClick={() => { setCurrent(i); dialog.current?.showModal(); }}>
              <Image src={photos[key]} alt="" fill sizes="(max-width: 860px) 90vw, 70vw" placeholder="blur" />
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
        <Image src={photos[reel[current].key]} alt={t.photos[reel[current].key]} sizes="100vw" loading="lazy" />
        <div>
          <button type="button" onClick={() => step(-1)}>{t.gallery.previous}</button>
          <button type="button" onClick={() => step(1)}>{t.gallery.next}</button>
          <button type="button" onClick={() => dialog.current?.close()}>{t.gallery.close}</button>
        </div>
      </dialog>
    </section>
  );
}
