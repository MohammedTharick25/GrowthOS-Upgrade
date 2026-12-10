import * as repo from "./finance.repository.js";
import { dateKeyFor, addDays } from "../../utils/dateHelpers.js";
export const add = (user, data) => repo.add({ ...data, userId: user._id, dateKey: dateKeyFor(user.timezone) });
export const summary = async (user) => {
  const entries = await repo.since(user._id, addDays(dateKeyFor(user.timezone), -29));
  const totals = { income: 0, essential: 0, optional: 0, saved: 0 };
  for (const e of entries) totals[e.type] += e.amount;
  return { totals, entries: entries.slice(0, 20) };
};
export const remove = async (user, id) => { await repo.remove(user._id, id); return null; };
