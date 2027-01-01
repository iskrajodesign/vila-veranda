"use client";

import { useSyncExternalStore } from "react";
import type { Dictionary } from "@/content";
import { restaurant, weekHours } from "@/content/restaurant";
import { localNow, openState } from "@/lib/booking/rules";

const everyMinute = (update: () => void) => {
  const id = setInterval(update, 60_000);
  return () => clearInterval(id);
};

/** Дали ресторанот е отворен сега, по времето во Скопје. На серверот редот е празен. */
export function OpenStatus({ t }: { t: Dictionary["contact"] }) {
  const text = useSyncExternalStore(
    everyMinute,
    () => {
      const status = openState(weekHours, localNow(new Date(), restaurant.timeZone));
      if (status.state === "open") return `${t.openUntil} ${status.time}`;
      if (status.state === "later") return `${t.opensAt} ${status.time}`;
      return t.closedNow;
    },
    () => "\u00a0",
  );
  return <p className="status">{text}</p>;
}
