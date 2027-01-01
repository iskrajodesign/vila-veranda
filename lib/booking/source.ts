import { bookingRules, restaurant, weekHours } from "@/content/restaurant";
import { localNow, slotsFor } from "./rules";

export type Slot = { time: string; free: boolean };
export type Request = { date: string; time: string; guests: number; name: string; phone: string; email: string };
export type Result = "confirmed" | "taken";

/** Формата зборува само со ова. Вистинскиот извор ќе го користи API-то од третата фаза. */
export type BookingSource = {
  demo: boolean;
  slots(date: string, guests: number): Promise<Slot[]>;
  reserve(request: Request): Promise<Result>;
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Проба: термините се пример, ништо не се зачувува и ништо не се испраќа. */
export const demoSource: BookingSource = {
  demo: true,
  async slots(date, guests) {
    await wait(450);
    const day = Number(date.slice(-2));
    return slotsFor(date, weekHours, bookingRules, localNow(new Date(), restaurant.timeZone)).map((time, i) => ({
      time,
      free: (i * 7 + day * 3) % 11 > (guests > 4 ? 3 : 1),
    }));
  },
  async reserve() {
    await wait(700);
    return "confirmed";
  },
};
