"use client";

import { useEffect } from "react";

/** Ја става целата содржина на секцијата на екран. Ако е повисока од екранот, почнува веднаш под навигацијата, без празниот простор горе. */
function show(target: HTMLElement, behavior?: ScrollBehavior) {
  const height = (selector: string) => document.querySelector<HTMLElement>(selector)?.offsetHeight ?? 0;
  const style = getComputedStyle(target);
  const pad = parseFloat(style.paddingTop);
  const content = target.offsetHeight - pad - parseFloat(style.paddingBottom);
  const bar = height(".header");
  const spare = window.innerHeight - bar - height(".mobile-bar") - content;
  const skip = Math.max(0, pad - Math.max(24, spare / 2));
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - bar + skip, behavior });
}

const page = (path: string) => path.replace(/(index)?(\.html)?$/, "");

/** Клик на линк до секција само скрола. Во адресата не останува #story, #menu и слично. */
export function CleanUrl() {
  useEffect(() => {
    const clean = () => {
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    };
    // Од друга страница: веднаш на секцијата, без долго скролање низ целиот сајт.
    const onLoad = () => {
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) show(target, "instant");
      clean();
    };
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a");
      if (!link?.hash || link.origin !== location.origin || page(link.pathname) !== page(location.pathname)) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      // Тастатурата и читачот на екран продолжуваат од секцијата.
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      show(target);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
    window.addEventListener("hashchange", clean);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("load", onLoad);
      window.removeEventListener("hashchange", clean);
      document.removeEventListener("click", onClick);
    };
  }, []);
  return null;
}
