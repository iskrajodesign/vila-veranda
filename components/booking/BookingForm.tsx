"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Dictionary, Lang } from "@/content";
import { bookingRules, restaurant, weekHours } from "@/content/restaurant";
import { addDays, localNow, slotsFor, weekday } from "@/lib/booking/rules";
import { demoSource, type Slot } from "@/lib/booking/source";

const source = demoSource;
const never = () => () => {};

type Field = "time" | "name" | "phone" | "email";
type Loaded = { key: string; slots: Slot[] | "failed" };

/** Датумот како текст: „петок, 8 јануари“. */
function dateNames(date: string, calendar: Dictionary["calendar"]) {
  const [year, month, day] = date.split("-").map(Number);
  const name = calendar.months[month - 1];
  return {
    short: calendar.weekdaysShort[weekday(date)],
    long: `${calendar.weekdays[weekday(date)]}, ${day} ${name}`,
    month: `${name} ${year}`,
  };
}

/** Првиот ден што има барем еден термин, сметано по времето во Скопје. */
function firstDay() {
  const now = localNow(new Date(), restaurant.timeZone);
  let date = now.date;
  while (!slotsFor(date, weekHours, bookingRules, now).length) date = addDays(date, 1);
  return date;
}

export function BookingForm({ lang, t, calendar }: { lang: Lang; t: Dictionary["booking"]; calendar: Dictionary["calendar"] }) {
  // Датумите зависат од денешниот ден, па на серверот се црта само скелет.
  const start = useSyncExternalStore(never, firstDay, () => null);
  const [guests, setGuests] = useState(2);
  const [picked, setPicked] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [problem, setProblem] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLHeadingElement>(null);

  const date = picked ?? start;
  const key = `${date}/${guests}/${attempt}`;
  const slots = loaded?.key === key ? loaded.slots : null;

  useEffect(() => {
    if (!date) return;
    let current = true;
    source.slots(date, guests).then(
      (list) => {
        if (!current) return;
        setLoaded({ key, slots: list });
        setTime((old) => (list.some((s) => s.free && s.time === old) ? old : null));
      },
      () => current && setLoaded({ key, slots: "failed" }),
    );
    return () => { current = false; };
  }, [date, guests, key]);

  // Банерот за прослава го избира својот датум.
  useEffect(() => {
    const pick = (e: Event) => {
      const day = (e as CustomEvent<string>).detail;
      setDone(false);
      setPicked(day);
      form.current?.querySelector(`[value="${day}"]`)?.closest(".cell")?.scrollIntoView({ block: "nearest", inline: "center" });
    };
    window.addEventListener("booking-date", pick);
    return () => window.removeEventListener("booking-date", pick);
  }, []);

  useEffect(() => { if (done) result.current?.focus(); }, [done]);

  const party = `${guests} ${guests === 1 ? t.guestOne : t.guestMany}`;
  const when = date && dateNames(date, calendar).long;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || !date) return;
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const next: typeof errors = {};
    if (!time) next.time = t.errors.time;
    if (value("name").length < 2) next.name = t.errors.name;
    if (value("phone").replace(/\D/g, "").length < 8) next.phone = t.errors.phone;
    if (!/^\S+@\S+\.\S+$/.test(value("email"))) next.email = t.errors.email;
    setErrors(next);
    setProblem(null);
    const first = (["time", "name", "phone", "email"] as const).find((f) => next[f]);
    if (first || !time) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]:not(:disabled)`)?.focus();
      return;
    }
    setSending(true);
    try {
      const outcome = await source.reserve({ date, time, guests, name: value("name"), phone: value("phone"), email: value("email") });
      if (outcome === "confirmed") setDone(true);
      else {
        setProblem(t.taken);
        setTime(null);
        setAttempt((n) => n + 1);
      }
    } catch {
      setProblem(t.sendFailed);
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="booking booking-done">
        <h3 ref={result} tabIndex={-1}>{t.done}</h3>
        <p className="booking-summary">{when}<br />{t.at} {time}, {party}</p>
        {source.demo && <p><span className="missing">{t.doneDemo}</span></p>}
        <button type="button" className="button outline" onClick={() => { setDone(false); setTime(null); setAttempt((n) => n + 1); }}>{t.doneNew}</button>
      </div>
    );
  }

  const field = (name: "name" | "phone" | "email", type: string, autoComplete: string) => (
    <div className="field">
      <label htmlFor={`booking-${name}`}>{t[name]}</label>
      <input id={`booking-${name}`} name={name} type={type} autoComplete={autoComplete} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `booking-${name}-error` : undefined} />
      {errors[name] && <p id={`booking-${name}-error`} className="error">{errors[name]}</p>}
    </div>
  );

  return (
    <form ref={form} className="booking" noValidate onSubmit={submit} aria-label={t.online}>
      {source.demo && <p className="booking-demo">{t.demoNote}</p>}

      <fieldset>
        <legend>{t.guests}</legend>
        <div className="strip guests">
          {Array.from({ length: bookingRules.maxPartyOnline }, (_, i) => i + 1).map((n) => (
            <label key={n} className="cell">
              <input type="radio" name="guests" value={n} checked={n === guests} onChange={() => setGuests(n)} />
              <span>{n}</span>
            </label>
          ))}
        </div>
        <p className="hint">{t.bigParty}</p>
      </fieldset>

      <fieldset>
        <legend>{t.date}{date && <span> {dateNames(date, calendar).month}</span>}</legend>
        <div className="strip days">
          {start
            ? Array.from({ length: bookingRules.daysAhead }, (_, i) => addDays(start, i)).map((day) => {
                const closed = !weekHours[weekday(day)];
                const names = dateNames(day, calendar);
                return (
                  <label key={day} className="cell">
                    <input type="radio" name="date" value={day} disabled={closed} checked={day === date} onChange={() => setPicked(day)} aria-label={names.long} />
                    <span><small>{closed ? t.closed : names.short}</small>{Number(day.slice(-2))}</span>
                  </label>
                );
              })
            : Array.from({ length: 8 }, (_, i) => <span key={i} className="skeleton" />)}
        </div>
      </fieldset>

      <fieldset aria-describedby={errors.time ? "booking-time-error" : undefined}>
        <legend>{t.time}</legend>
        <div className="slots" aria-busy={!slots}>
          {!slots && <><span className="sr-only" role="status">{t.loading}</span>{Array.from({ length: 12 }, (_, i) => <span key={i} className="skeleton" />)}</>}
          {slots === "failed" && <p className="wide">{t.failed} <button type="button" className="text-link" onClick={() => setAttempt((n) => n + 1)}>{t.retry}</button></p>}
          {Array.isArray(slots) && !slots.some((s) => s.free) && <p className="wide">{t.noSlots}</p>}
          {Array.isArray(slots) && slots.some((s) => s.free) && slots.map((slot) => (
            <label key={slot.time} className="cell">
              <input type="radio" name="time" value={slot.time} disabled={!slot.free} checked={slot.time === time} onChange={() => { setTime(slot.time); setErrors((e) => ({ ...e, time: undefined })); }} />
              <span>{slot.time}{!slot.free && <span className="sr-only">, {t.full}</span>}</span>
            </label>
          ))}
        </div>
        {errors.time && <p id="booking-time-error" className="error">{errors.time}</p>}
      </fieldset>

      <div className="fields">
        {field("name", "text", "name")}
        {field("phone", "tel", "tel")}
        {field("email", "email", "email")}
      </div>

      <div role="alert">{problem && <p className="error">{problem}</p>}</div>
      <button type="submit" className="button" aria-disabled={sending}>
        {sending ? t.sending : time && date ? `${t.confirm}: ${dateNames(date, calendar).long}, ${time}, ${party}` : t.chooseTime}
      </button>
      <p className="hint">{t.privacy} <a href={`/${lang}/privacy`}>{t.privacyLink}</a></p>
    </form>
  );
}
