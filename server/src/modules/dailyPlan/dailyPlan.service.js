import * as repo from "./dailyPlan.repository.js";
import { dateKeyFor } from "../../utils/dateHelpers.js";
import { AppError } from "../../utils/errorHandler.js";
export const today = (user) => repo.get(user._id, dateKeyFor(user.timezone));
export const save = async (user, { priorities, qualities }, dateKey = dateKeyFor(user.timezone)) => {
  const prev = await repo.get(user._id, dateKey);
  const merged = priorities.map((p, i) => ({ ...p, done: prev?.priorities?.[i]?.text === p.text ? !!prev.priorities[i].done : false }));
  return repo.upsert(user._id, dateKey, merged, qualities);
};
export const toggle = async (user, index, dateKey = dateKeyFor(user.timezone)) => {
  if (!Number.isInteger(index) || index < 0 || index > 2) throw new AppError(400, "Invalid priority");
  return (await repo.toggle(user._id, dateKey, index)) || (() => { throw new AppError(404, dateKey === dateKeyFor(user.timezone) ? "Plan your day first" : "There is no plan for that day yet"); })();
};
