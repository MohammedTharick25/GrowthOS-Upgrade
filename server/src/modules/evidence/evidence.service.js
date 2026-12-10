import * as repo from "./evidence.repository.js";
import { AppError } from "../../utils/errorHandler.js";

const iso = (d) => (d ? new Date(d).toISOString() : "");
// Sort key: newest day first, then newest entry. Plain string comparison orders these correctly.
const keyOf = (i) => `${i.dateKey}|${i.createdAt}|${i.id}`;

/** Pure: turn the three sources into one list of evidence items. */
export const toItems = ({ moments = [], studies = [], reviews = [] }) => [
  ...moments.map((m) => ({ id: `m_${m._id}`, entryId: String(m._id), type: "moment", kind: m.kind, text: m.text, dateKey: m.dateKey, createdAt: iso(m.createdAt) })),
  ...studies.map((s) => ({ id: `s_${s._id}`, entryId: String(s._id), type: "study", kind: "study", text: s.learned || "", topic: s.topic || "", minutes: s.minutes, dateKey: s.dateKey, createdAt: iso(s.createdAt) })),
  ...reviews.map((r) => ({ id: `r_${r._id}`, type: "review", kind: "review", text: r.valuesMoment, dateKey: r.dateKey, createdAt: iso(r.createdAt) })),
];

/** Pure: newest first, strictly after the cursor, `limit` items plus the cursor for the next page. */
export const page = (items, cursor, limit) => {
  const sorted = items.map((i) => ({ ...i, _k: keyOf(i) })).sort((a, b) => (a._k < b._k ? 1 : a._k > b._k ? -1 : 0));
  const rest = cursor ? sorted.filter((i) => i._k < cursor) : sorted;
  const slice = rest.slice(0, limit);
  const nextCursor = rest.length > limit ? slice[slice.length - 1]._k : null;
  return { items: slice.map(({ _k, ...i }) => i), nextCursor };
};

const parseCursor = (c) => {
  if (c == null || c === "") return { cursor: null, cursorDate: null };
  const m = /^(\d{4}-\d{2}-\d{2})\|/.exec(String(c));
  if (!m || String(c).length > 80) throw new AppError(400, "Invalid cursor");
  return { cursor: String(c), cursorDate: m[1] };
};

const LIMIT = 20;
export const list = async (user, { kind, cursor }) => {
  if (kind && !repo.KINDS.includes(kind)) throw new AppError(400, "Unknown filter");
  const { cursor: c, cursorDate } = parseCursor(cursor);
  const data = await repo.load(user._id, { kind, cursorDate, take: LIMIT + 40 });
  return page(toItems(data), c, LIMIT);
};
export const stats = (user) => repo.stats(user._id);

/** Something to read on a hard day: a random moment (or values reflection) from the recent past. */
export const random = async (user, rng = Math.random) => {
  const { moments, reviews } = await repo.load(user._id, { take: 100 });
  const pool = toItems({ moments, reviews });
  return pool.length ? pool[Math.floor(rng() * pool.length)] : null;
};
