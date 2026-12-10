import test from "node:test";
import assert from "node:assert/strict";
import { compute } from "./streak.service.js";
import { weekKey } from "../../utils/dateHelpers.js";
const set = (...d) => new Set(d);
test("counts consecutive active days", () => {
  const r = compute(set("2026-12-01", "2026-12-02", "2026-12-03"), "2026-12-03");
  assert.equal(r.current, 3); assert.equal(r.best, 3); assert.equal(r.tokensLeft, 1);
});
test("a single missed day is covered by the weekly recovery day", () => {
  const r = compute(set("2026-11-30", "2026-12-01", "2026-12-03"), "2026-12-03");
  assert.equal(r.current, 3); assert.equal(r.tokensLeft, 0);
});
test("two missed days in a row reset the streak", () => {
  const r = compute(set("2026-11-30", "2026-12-03"), "2026-12-03");
  assert.equal(r.current, 1); assert.equal(r.best, 1);
});
test("today stays open until it is finished", () => {
  const r = compute(set("2026-12-01", "2026-12-02"), "2026-12-03");
  assert.equal(r.current, 2); assert.equal(r.activeToday, false);
});
test("weeks start on Monday", () => assert.equal(weekKey("2026-12-03"), "2026-11-30"));
