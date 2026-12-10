import test from "node:test";
import assert from "node:assert/strict";
import { buildWeek, assertEditable } from "./day.service.js";
const P = (dateKey, ...done) => ({ dateKey, priorities: done.map((d) => ({ done: d })) });
test("buildWeek returns 7 days ending today, oldest first", () => {
  const w = buildWeek({ today: "2026-12-07", plans: [], checkins: [], reviews: [], habitCount: 0 });
  assert.equal(w.length, 7); assert.equal(w[0].dateKey, "2026-12-01"); assert.equal(w[6].dateKey, "2026-12-07");
  assert.equal(w[6].isToday, true); assert.equal(w[0].dow, 1); assert.equal(w[6].dow, 0);
});
test("status reflects the streak rule and partial effort", () => {
  const w = buildWeek({ today: "2026-12-07", min: 2, habitCount: 3,
    plans: [P("2026-12-07", true, true, true), P("2026-12-06", true, false, false), P("2026-12-05", true, true, false)],
    checkins: [{ dateKey: "2026-12-04" }], reviews: [{ dateKey: "2026-12-05" }] });
  const by = Object.fromEntries(w.map((d) => [d.dateKey, d]));
  assert.equal(by["2026-12-07"].status, "perfect");
  assert.equal(by["2026-12-06"].status, "partial");   // 1 done, rule needs 2
  assert.equal(by["2026-12-05"].status, "active"); assert.equal(by["2026-12-05"].hasReview, true);
  assert.equal(by["2026-12-04"].status, "partial");   // habit only
  assert.equal(by["2026-12-03"].status, "empty");
});
test("only the last 7 days can be edited", () => {
  assert.doesNotThrow(() => assertEditable("2026-12-07", "2026-12-07"));
  assert.doesNotThrow(() => assertEditable("2026-12-01", "2026-12-07"));
  assert.throws(() => assertEditable("2026-11-30", "2026-12-07"), /last 7 days/);
  assert.throws(() => assertEditable("2026-12-08", "2026-12-07"), /not happened/);
  assert.throws(() => assertEditable("2026-02-30", "2026-12-07"), /Invalid/);
  assert.throws(() => assertEditable("yesterday", "2026-12-07"), /Invalid/);
});
