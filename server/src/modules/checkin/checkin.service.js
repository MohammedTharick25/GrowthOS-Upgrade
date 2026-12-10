import * as repo from "./checkin.repository.js";
import { dateKeyFor } from "../../utils/dateHelpers.js";
import { AppError } from "../../utils/errorHandler.js";
export const today = async (user) => {
  const dateKey = dateKeyFor(user.timezone);
  return { dateKey, habitIds: (await repo.forDay(user._id, dateKey)).map((c) => String(c.habitId)) };
};
export const toggle = async (user, habitId, dateKey = dateKeyFor(user.timezone)) => {
  if (!(await repo.habitExists(user._id, habitId))) throw new AppError(404, "Habit not found");
  const done = await repo.find(user._id, habitId, dateKey);
  if (done) await repo.removeOne(user._id, habitId, dateKey); else await repo.add(user._id, habitId, dateKey);
  return { habitId, done: !done };
};
