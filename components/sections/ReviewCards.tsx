"use client";

import { Children, useEffect, useRef, useState } from "react";

type Props = { children: React.ReactNode; label: string; previous: string; next: string };

/** Картичките се лизгаат само рачно. Стрелките и точките се гледаат кога не ги собира сите. */
export function ReviewCards({ children, label, previous, next }: Props) {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true, at: 0 });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () => {
      const start = el.scrollLeft < 8;
      const end = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      const width = (el.querySelector("li")?.offsetWidth ?? 1) + 16;
      setEdge({ start, end, at: end && !start ? el.children.length - 1 : Math.round(el.scrollLeft / width) });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (by: number) => {
    const card = list.current?.querySelector("li");
    if (card) list.current?.scrollBy({ left: by * (card.offsetWidth + 16) });
  };
  const arrow = (d: string) => <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden><path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;

  return (
    <div className="cards">
      <ul ref={list} tabIndex={0} aria-label={label}>{children}</ul>
      <div className="arrows" hidden={edge.start && edge.end}>
        <button type="button" aria-label={previous} disabled={edge.start} onClick={() => step(-1)}>{arrow("M15 4 7 12l8 8")}</button>
        <span className="dots" aria-hidden>{Children.toArray(children).map((_, i) => <i key={i} data-on={i === edge.at} />)}</span>
        <button type="button" aria-label={next} disabled={edge.end} onClick={() => step(1)}>{arrow("m9 4 8 8-8 8")}</button>
      </div>
    </div>
  );
}
