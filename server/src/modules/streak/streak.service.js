import * as repo from "./streak.repository.js";
import { addDays, weekKey, dateKeyFor } from "../../utils/dateHelpers.js";

/** Active day = at least `min` priorities done. One free recovery day per week bridges a single missed day. */
export const compute = (active, today) => {
  const days = [...active].sort();
  if (!days.length) return { current: 0, best: 0, tokensLeft: 1, activeToday: false };
  let cur = 0, best = 0, prevBridged = false;
  const used = new Set();
  for (let d = days[0]; d <= today; d = addDays(d, 1)) {
    if (active.has(d)) { cur++; prevBridged = false; best = Math.max(best, cur); }
    else if (d === today) { /* today is still open */ }
    else if (cur > 0 && !prevBridged && !used.has(weekKey(d))) { used.add(weekKey(d)); prevBridged = true; }
    else { cur = 0; prevBridged = false; }
  }
  return { current: cur, best, tokensLeft: used.has(weekKey(today)) ? 0 : 1, activeToday: active.has(today) };
};
export const forUser = async (user, plans) => {
  plans ||= await repo.plansFor(user._id);
  const min = user.minPriorities || 1;
  const active = new Set(plans.filter((p) => p.priorities.filter((x) => x.done).length >= min).map((p) => p.dateKey));
  return compute(active, dateKeyFor(user.timezone));
};
