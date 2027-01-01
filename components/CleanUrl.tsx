"use client";

import { useEffect } from "react";

const page = (path: string) => path.replace(/(index)?(\.html)?$/, "");

/** Клик на линк до секција само скрола. Во адресата не останува #story, #menu и слично. */
export function CleanUrl() {
  useEffect(() => {
    const clean = () => {
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    };
    // Од друга страница: веднаш на секцијата, без долго скролање низ целиот сајт.
    const onLoad = () => {
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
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
      target.scrollIntoView();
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
