import * as repo from "./analytics.repository.js";
import { dateKeyFor, addDays } from "../../utils/dateHelpers.js";
const NAMES = { career: "Career", health: "Health", confidence: "Confidence", finance: "Finance", family: "Family", discipline: "Discipline" };
export const overview = async (user) => {
  const today = dateKeyFor(user.timezone);
  const keys = Array.from({ length: 112 }, (_, i) => addDays(today, i - 111));
  const { plans, checkins, habits, reviews, study } = await repo.load(user._id, keys[0]);
  const score = Object.fromEntries(keys.map((k) => [k, 0]));
  plans.forEach((p) => { score[p.dateKey] += p.priorities.filter((x) => x.done).length; });
  checkins.forEach((c) => { score[c.dateKey] += 1; });
  const last14 = keys.slice(-14), last7 = new Set(keys.slice(-7));
  const live = habits.filter((h) => !h.isDeleted);
  const idOf = Object.fromEntries(habits.map((h) => [String(h._id), h.identityKey]));
  const radar = Object.keys(NAMES).map((key) => {
    const count = live.filter((h) => h.identityKey === key).length;
    const done = checkins.filter((c) => last7.has(c.dateKey) && idOf[String(c.habitId)] === key).length;
    return { key, label: NAMES[key], value: count ? Math.min(100, Math.round((done / (count * 7)) * 100)) : 0, habits: count };
  });
  const minutes = {}; study.forEach((s) => { minutes[s.dateKey] = (minutes[s.dateKey] || 0) + s.minutes; });
  const rv = Object.fromEntries(reviews.map((r) => [r.dateKey, r]));
  const anyCheckin = checkins.some((c) => last7.has(c.dateKey));
  const withHabits = radar.filter((r) => r.habits > 0);
  const weakest = anyCheckin && withHabits.length > 1 ? withHabits.reduce((a, b) => (b.value < a.value ? b : a)) : null;
  return {
    heatmap: keys.map((d) => ({ d, level: Math.min(4, Math.ceil(score[d] / 2)) })),
    radar,
    actions: last14.map((d) => ({ d, value: score[d] })),
    study: last14.map((d) => ({ d, value: minutes[d] || 0 })),
    mood: last14.map((d) => ({ d, mood: rv[d]?.mood ?? null, energy: rv[d]?.energy ?? null })),
    studyWeek: keys.slice(-7).reduce((n, d) => n + (minutes[d] || 0), 0),
    activeDays: keys.slice(-30).filter((d) => score[d] > 0).length,
    insight: weakest ? `${weakest.label} had the fewest check-ins this week. A small action there would balance things out.` : null,
  };
};
