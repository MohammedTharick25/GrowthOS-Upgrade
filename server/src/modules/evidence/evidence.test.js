import test from "node:test";
import assert from "node:assert/strict";
import { toItems, page } from "./evidence.service.js";
const d = (s) => new Date(s);
const data = {
  moments: [{ _id: "a1", kind: "courage", text: "Asked in standup", dateKey: "2026-12-05", createdAt: d("2026-12-05T09:00:00Z") }, { _id: "a2", kind: "win", text: "Shipped", dateKey: "2026-12-03", createdAt: d("2026-12-03T10:00:00Z") }],
  studies: [{ _id: "b1", minutes: 45, topic: "JS", learned: "map and filter", dateKey: "2026-12-05", createdAt: d("2026-12-05T18:00:00Z") }],
  reviews: [{ _id: "c1", valuesMoment: "Said no politely", dateKey: "2026-12-04", createdAt: d("2026-12-04T21:00:00Z") }],
};
test("items merge newest first", () => {
  const { items, nextCursor } = page(toItems(data), null, 10);
  assert.deepEqual(items.map((i) => i.id), ["s_b1", "m_a1", "r_c1", "m_a2"]); assert.equal(nextCursor, null);
});
test("paging by cursor never repeats or skips an item", () => {
  const all = toItems(data), seen = []; let cursor = null;
  for (let n = 0; n < 5; n++) { const p = page(all, cursor, 1); seen.push(...p.items.map((i) => i.id)); if (!p.nextCursor) break; cursor = p.nextCursor; }
  assert.deepEqual(seen, ["s_b1", "m_a1", "r_c1", "m_a2"]);
});
test("study items carry minutes; entries from the same day keep their order", () => {
  const items = toItems(data); assert.equal(items.find((i) => i.type === "study").minutes, 45);
  assert.equal(page(items, null, 2).items[1].id, "m_a1");
});
