import type { Hours } from "../../content/restaurant.ts";

export type Rules = { slotMinutes: number; lastSeatingBeforeClose: number; leadMinutes: number };

/** Датум и минути на часовникот во дадена временска зона. */
export function localNow(now: Date, timeZone: string) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(now)
      .map((x) => [x.type, x.value]),
  );
  return { date: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

export function addDays(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

export const clock = (minutes: number) =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** Термини за еден ден. Термините што веќе поминале не се враќаат. */
export function slotsFor(date: string, week: Hours[], rules: Rules, now: { date: string; minutes: number }) {
  const hours = week[weekday(date)];
  if (!hours || date < now.date) return [];
  const earliest = date === now.date ? now.minutes + rules.leadMinutes : 0;
  const slots: string[] = [];
  for (let m = hours.open; m <= hours.close - rules.lastSeatingBeforeClose; m += rules.slotMinutes) {
    if (m >= earliest) slots.push(clock(m));
  }
  return slots;
}

/** Дали е отворено сега. По полноќ важи работното време од претходниот ден. */
export function openState(week: Hours[], now: { date: string; minutes: number }) {
  const yesterday = week[weekday(addDays(now.date, -1))];
  if (yesterday && yesterday.close > 1440 && now.minutes < yesterday.close - 1440) {
    return { state: "open" as const, time: clock(yesterday.close) };
  }
  const today = week[weekday(now.date)];
  if (!today) return { state: "closed" as const };
  if (now.minutes < today.open) return { state: "later" as const, time: clock(today.open) };
  if (now.minutes < today.close) return { state: "open" as const, time: clock(today.close) };
  return { state: "closed" as const };
}
