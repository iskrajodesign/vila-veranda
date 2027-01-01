"use client";

import { useEffect, useState } from "react";
import { restaurant } from "@/content/restaurant";

/** Фиксни копчиња на телефон. Се тргаат на почетниот екран и додека формата за резервација е на екранот. */
export function MobileBar({ call, reserve }: { call: string; reserve: string }) {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
        setHidden(visible.size > 0);
      },
      { rootMargin: "-30% 0px -20% 0px" },
    );
    document.querySelectorAll("#top, #reservations").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="mobile-bar" data-hidden={hidden} inert={hidden}>
      <a href={`tel:${restaurant.phone.link}`}>{call}</a>
      <a href="#reservations">{reserve}</a>
    </div>
  );
}
