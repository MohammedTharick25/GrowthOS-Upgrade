import * as repo from "./day.repository.js";
import * as planS from "../dailyPlan/dailyPlan.service.js";
import * as checkinS from "../checkin/checkin.service.js";
import * as reviewS from "../review/review.service.js";
import { dateKeyFor, addDays, isDateKey } from "../../utils/dateHelpers.js";
import { AppError } from "../../utils/errorHandler.js";

export const EDIT_DAYS = 7; // today and the six days before it

/** Throws unless dateKey is a real date inside the editable window. */
export const assertEditable = (dateKey, today) => {
  if (!isDateKey(dateKey)) throw new AppError(400, "Invalid date");
  if (dateKey > today) throw new AppError(400, "You cannot edit a day that has not happened yet");
  if (dateKey < addDays(today, -(EDIT_DAYS - 1))) throw new AppError(400, `You can only edit the last ${EDIT_DAYS} days`);
};

/** Pure: one entry per day, oldest first, ending today. */
export const buildWeek = ({ today, plans, checkins, reviews, habitCount, min = 1 }) =>
  Array.from({ length: EDIT_DAYS }, (_, i) => {
    const dateKey = addDays(today, i - (EDIT_DAYS - 1));
    const plan = plans.find((p) => p.dateKey === dateKey);
    const total = plan ? plan.priorities.length : 0;
    const done = plan ? plan.priorities.filter((x) => x.done).length : 0;
    const habitsDone = checkins.filter((c) => c.dateKey === dateKey).length;
    const active = done >= min;
    const status = active ? (total === 3 && done === 3 ? "perfect" : "active") : done > 0 || habitsDone > 0 ? "partial" : "empty";
    return {
      dateKey, dow: (new Date(`${dateKey}T00:00:00Z`).getUTCDay() + 6) % 7, isToday: dateKey === today,
      planned: total > 0, total, done, habitsDone, habitCount, hasReview: reviews.some((r) => r.dateKey === dateKey), active, status,
    };
  });

export const week = async (user) => {
  const today = dateKeyFor(user.timezone), min = user.minPriorities || 1;
  const data = await repo.loadWeek(user._id, addDays(today, -(EDIT_DAYS - 1)));
  return { today, min, editDays: EDIT_DAYS, days: buildWeek({ today, min, ...data }) };
};

const guard = (user, dateKey) => { const today = dateKeyFor(user.timezone); assertEditable(dateKey, today); return today; };

export const day = async (user, dateKey) => {
  const today = guard(user, dateKey);
  return { dateKey, isToday: dateKey === today, ...(await repo.loadDay(user._id, dateKey)) };
};
export const savePlan = (user, dateKey, body) => { guard(user, dateKey); return planS.save(user, body, dateKey); };
export const togglePriority = (user, dateKey, index) => { guard(user, dateKey); return planS.toggle(user, index, dateKey); };
export const toggleCheckin = (user, dateKey, habitId) => { guard(user, dateKey); return checkinS.toggle(user, habitId, dateKey); };
export const saveReview = (user, dateKey, body) => { guard(user, dateKey); return reviewS.saveDaily(user, body, dateKey); };
