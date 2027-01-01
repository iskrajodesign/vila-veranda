import assert from "node:assert/strict";
import { test } from "node:test";
import { bookingRules, weekHours } from "../../content/restaurant.ts";
import { localNow, openState, slotsFor } from "./rules.ts";

const before = { date: "2027-01-01", minutes: 0 };

test("понеделник нема термини", () => {
  assert.deepEqual(slotsFor("2027-01-04", weekHours, bookingRules, before), []);
});

test("четврток и петок имаат различен последен термин", () => {
  assert.equal(slotsFor("2027-01-07", weekHours, bookingRules, before).at(-1), "22:30");
  assert.equal(slotsFor("2027-01-08", weekHours, bookingRules, before).at(-1), "23:30");
});

test("поминатите термини и денови не се нудат", () => {
  const now = { date: "2027-01-08", minutes: 18 * 60 + 10 };
  assert.equal(slotsFor("2027-01-08", weekHours, bookingRules, now)[0], "19:30");
  assert.deepEqual(slotsFor("2027-01-07", weekHours, bookingRules, now), []);
});

test("времето се смета во Скопје, зиме и лете", () => {
  assert.deepEqual(localNow(new Date("2027-01-08T23:30:00Z"), "Europe/Skopje"), { date: "2027-01-09", minutes: 30 });
  assert.deepEqual(localNow(new Date("2027-07-01T10:00:00Z"), "Europe/Skopje"), { date: "2027-07-01", minutes: 720 });
});

test("по полноќ важи претходниот ден", () => {
  assert.deepEqual(openState(weekHours, { date: "2027-01-09", minutes: 30 }), { state: "open", time: "01:00" });
  assert.deepEqual(openState(weekHours, { date: "2027-01-10", minutes: 30 }), { state: "open", time: "01:00" });
  assert.equal(openState(weekHours, { date: "2027-01-11", minutes: 30 }).state, "closed");
  assert.deepEqual(openState(weekHours, { date: "2027-01-08", minutes: 30 }), { state: "later", time: "09:00" });
  assert.deepEqual(openState(weekHours, { date: "2027-01-07", minutes: 1400 }), { state: "open", time: "00:00" });
});
