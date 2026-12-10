import test from "node:test";
import assert from "node:assert/strict";
import { weekStats, headline, tips, buildSummary } from "./weekly.service.js";
const P = (dateKey, ...done) => ({ dateKey, priorities: done.map((d) => ({ done: d })) });
const habits = [{ _id: "h1", identityKey: "career" }, { _id: "h2", identityKey: "health" }];
const from = "2026-11-30"; // Monday
test("weekStats counts only elapsed days and applies the streak rule", () => {
  const s = weekStats({ from, days: 3, min: 2, habits,
    plans: [P("2026-11-30", true, true, false), P("2026-12-01", true, false, false), P("2026-12-05", true, true, true)],
    checkins: [{ dateKey: "2026-11-30", habitId: "h1" }, { dateKey: "2026-12-01", habitId: "h1" }, { dateKey: "2026-12-05", habitId: "h2" }] });
  assert.equal(s.activeDays, 1); assert.equal(s.prioritiesDone, 3); assert.equal(s.habitCheckins, 2); // Dec 5 is not elapsed yet
  assert.equal(s.habitPossible, 6); assert.equal(s.perDay[4].future, true);
  assert.equal(s.areas.find((a) => a.key === "career").value, Math.round((2 / 3) * 100)); assert.equal(s.areas.find((a) => a.key === "health").value, 0);
});
test("averages ignore missing mood values", () => {
  const s = weekStats({ from, days: 7, reviews: [{ dateKey: from, mood: 4, energy: 2 }, { dateKey: "2026-12-01", mood: 2 }, { dateKey: "2026-12-02" }] });
  assert.equal(s.mood, 3); assert.equal(s.energy, 2); assert.equal(s.reviews, 3);
});
test("headline is kind at every level", () => {
  const h = (a, d) => headline({ activeDays: a, days: d });
  assert.match(h(7, 7), /Every day/); assert.match(h(5, 7), /strong/); assert.match(h(3, 7), /steady/); assert.match(h(1, 7), /not failure/); assert.match(h(0, 7), /begin again/);
  assert.match(h(0, 0), /not started/);
  const part = (a, d) => headline({ activeDays: a, days: d });
  assert.match(part(1, 1), /Day one/); assert.match(part(3, 3), /so far/); assert.doesNotMatch(part(3, 3), /all week/); assert.match(part(0, 2), /Begin today/);
});
test("tips: weakest area, reviews, and at most three", () => {
  const s = weekStats({ from, days: 7, min: 1, habits, plans: [P("2026-11-30", true), P("2026-12-01", true), P("2026-12-02", true)],
    checkins: [{ dateKey: from, habitId: "h1" }, { dateKey: "2026-12-01", habitId: "h1" }, { dateKey: "2026-12-02", habitId: "h1" }, { dateKey: "2026-12-03", habitId: "h1" }, { dateKey: "2026-12-04", habitId: "h1" }, { dateKey: "2026-12-05", habitId: "h1" }, { dateKey: "2026-12-06", habitId: "h1" }] });
  const t = tips(s, null);
  assert.ok(t.some((x) => /Health had the fewest/.test(x))); assert.ok(t.some((x) => /reviewed on 0 of 7/.test(x))); assert.ok(t.length <= 3);
});
test("buildSummary: current week is partial, deltas compare with last week, empty weeks are flagged", () => {
  const data = { habits, checkins: [], reviews: [{ dateKey: "2026-12-01", answers: { tomorrow: "Start earlier" } }], studies: [{ dateKey: "2026-11-24", minutes: 30, learned: "x" }, { dateKey: "2026-12-02", minutes: 50, learned: "hooks" }],
    plans: [P("2026-11-24", true), P("2026-12-01", true), P("2026-12-02", true, true)], moments: [{ _id: "m1", kind: "win", text: "Shipped", dateKey: "2026-12-02" }] };
  const s = buildSummary({ from, today: "2026-12-03", data, min: 1, focus: { "2026-12-07": "Walk daily" } });
  assert.equal(s.week.isCurrent, true); assert.equal(s.stats.days, 4); assert.equal(s.week.next, null); assert.equal(s.week.prev, "2026-11-23");
  assert.equal(s.stats.activeDays, 2); assert.equal(s.deltas.studyMinutes, 20); assert.equal(s.deltas.activeDays, 1);
  assert.equal(s.highlights.moments[0].text, "Shipped"); assert.equal(s.highlights.tomorrow[0].text, "Start earlier"); assert.equal(s.nextFocus, "Walk daily");
  const e = buildSummary({ from: "2026-10-05", today: "2026-12-03", data: { ...data, plans: [], studies: [], moments: [], reviews: [] }, min: 1 });
  assert.equal(e.empty, true); assert.equal(e.deltas, null); assert.equal(e.week.next, "2026-10-12");
});
