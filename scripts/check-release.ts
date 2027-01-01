import { bookingRules, dishes, offer, restaurant, reviews } from "../content/restaurant.ts";
import { temporaryPhotos } from "../content/temporary.ts";

const missing = Object.entries(restaurant).filter(([, value]) => value === null).map(([key]) => key);
if (!bookingRules.confirmed) missing.push("bookingRules");
if (reviews.some((r) => !r.confirmed)) missing.push("reviews");
if (!offer.details) missing.push("offer");
if (!dishes) missing.push("dishes");
missing.push(...temporaryPhotos.map((name) => `images/${name}.jpg`));
if (missing.length) {
  console.error(`Сајтот не е подготвен за објавување. Недостига: ${missing.join(", ")}`);
  process.exit(1);
}
console.log("Сите податоци се внесени.");
