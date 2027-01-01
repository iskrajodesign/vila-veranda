// Сите податоци за ресторанот се тука. null значи дека податокот уште го чекаме:
// на страницата се појавува жолта ознака, а `npm run check:release` не поминува.
export const restaurant = {
  name: { mk: "Веранда Илинденска", en: "Veranda Ilindenska" },
  street: { mk: "Булевар Илинден", en: "Ilinden Boulevard" },
  streetNumber: "95",
  postcode: "1000",
  city: { mk: "Скопје", en: "Skopje" },
  phone: { display: "078 267 881", link: "+38978267881" },
  email: "info@villa-veranda.mk",
  facebook: null as string | null, // целосна адреса
  instagram: null as string | null, // целосна адреса
  legalEntity: null as string | null,
  timeZone: "Europe/Skopje",
};

/** Отворање и затворање во минути од почетокот на денот. 25:00 е 01:00 следниот ден. */
export type Hours = { open: number; close: number } | null;

const h = (n: number) => n * 60;

/** Индекс 0 е недела, како во Date.getUTCDay(). */
export const weekHours: Hours[] = [
  { open: h(9), close: h(24) },
  null,
  { open: h(9), close: h(24) },
  { open: h(9), close: h(24) },
  { open: h(9), close: h(24) },
  { open: h(9), close: h(25) },
  { open: h(9), close: h(25) },
];

/** Оценката е од претходната локација и така мора да пишува на страницата. */
export const rating = {
  value: 4.4,
  count: 458,
  place: { mk: "Веранда Илинденска", en: "Veranda Ilindenska" },
  url: "https://www.google.com/maps/search/?api=1&query=Veranda+Ilindenska+Skopje",
};

/** Само текстови што ни ги дал ресторанот. Под секој пишува од каде е. stars само ако гостинот навистина дал оценка. До три, празните места се означени. */
export const reviews: { text: { mk: string; en: string }; from: { mk: string; en: string }; initials: string; stars?: number; confirmed: boolean }[] = [
  {
    text: {
      mk: "Висококвалитетна скара на жар. Специјалитети од месо. Домашни готвени јадења. Салати и мезиња. Секогаш свежо и квалитетно.",
      en: "High-quality charcoal grill. Meat specialities. Home-cooked dishes. Salads and meze. Always fresh, always good quality.",
    },
    from: { mk: "пример", en: "sample" },
    initials: "MA",
    stars: 5,
    // Пример за изглед: текстот е опис од ресторанот. Додека е false, на картичката пишува „пример“.
    confirmed: false,
  },
];

/** Банер на почетната. Сам се трга по датумот. details: понудата и цената, null додека не ги добиеме. */
export const offer = { date: "2027-01-13", details: null as { mk: string; en: string } | null };

/** Јадења и цени по категорија, по редот од content/mk.ts. null додека не стигне менито. */
export const dishes: { name: { mk: string; en: string }; price: number }[][] | null = null;

/** Предложени вредности. Ресторанот треба да ги потврди пред да работи проверката. */
export const bookingRules = {
  confirmed: false,
  slotMinutes: 30,
  lastSeatingBeforeClose: 90,
  leadMinutes: 60,
  maxPartyOnline: 8,
  daysAhead: 28,
};
