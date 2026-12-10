import * as repo from "./weekly.repository.js";
import { dateKeyFor, addDays, weekKey, daysBetween, isDateKey } from "../../utils/dateHelpers.js";
import { AppError } from "../../utils/errorHandler.js";

const NAMES = { career: "Career", health: "Health", confidence: "Confidence", finance: "Finance", family: "Family", discipline: "Discipline" };
const MAX_WEEKS_BACK = 26;
const avg = (xs) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);

/** Pure: numbers for one Monday-to-Sunday week. `days` is how many of its 7 days have happened. */
export const weekStats = ({ from, days = 7, plans = [], checkins = [], reviews = [], studies = [], moments = [], habits = [], min = 1 }) => {
  const last = addDays(from, days - 1), inWeek = (r) => r.dateKey >= from && r.dateKey <= last;
  const P = plans.filter(inWeek), C = checkins.filter(inWeek), R = reviews.filter(inWeek), S = studies.filter(inWeek), M = moments.filter(inWeek);
  const perDay = Array.from({ length: 7 }, (_, i) => {
    const dateKey = addDays(from, i);
    if (i >= days) return { dateKey, future: true, done: 0, planned: 0, habits: 0, active: false };
    const plan = P.find((p) => p.dateKey === dateKey), done = plan ? plan.priorities.filter((x) => x.done).length : 0;
    return { dateKey, future: false, done, planned: plan ? plan.priorities.length : 0, habits: C.filter((c) => c.dateKey === dateKey).length, active: done >= min };
  });
  const idOf = Object.fromEntries(habits.map((h) => [String(h._id), h.identityKey]));
  const areas = Object.keys(NAMES).map((key) => {
    const count = habits.filter((h) => h.identityKey === key).length;
    const done = C.filter((c) => idOf[String(c.habitId)] === key).length;
    return { key, label: NAMES[key], habits: count, value: count ? Math.min(100, Math.round((done / (count * days)) * 100)) : 0 };
  });
  return {
    from, to: last, days, perDay, areas,
    activeDays: perDay.filter((d) => d.active).length,
    prioritiesDone: perDay.reduce((n, d) => n + d.done, 0), prioritiesPlanned: perDay.reduce((n, d) => n + d.planned, 0),
    habitCheckins: C.length, habitPossible: habits.length * days,
    studyMinutes: S.reduce((n, s) => n + s.minutes, 0), studySessions: S.length,
    moments: M.length, reviews: R.length,
    mood: avg(R.filter((r) => r.mood != null).map((r) => r.mood)), energy: avg(R.filter((r) => r.energy != null).map((r) => r.energy)),
  };
};

export const headline = (s) => {
  if (s.days === 0) return "Your week has not started yet.";
  const r = s.activeDays / s.days, partial = s.days < 7;
  if (partial) {
    if (r === 1) return s.days === 1 ? "Day one counted. A good start." : "Every day so far has counted.";
    if (r >= 0.7) return "A strong start to the week.";
    if (r >= 0.4) return "A steady start, with plenty of week left.";
    return s.activeDays > 0 ? "A quiet start. There is plenty of week left." : "The week is open. Begin today.";
  }
  if (r === 1) return "Every day counted. You showed up all week.";
  if (r >= 0.7) return "A strong week. Consistency is building.";
  if (r >= 0.4) return "A steady week with room to grow.";
  if (s.activeDays > 0) return "A quiet week. That is information, not failure.";
  return "A rest week. You can begin again today.";
};

/** Pure: up to three plain, kind suggestions based on the numbers. */
export const tips = (s, prev) => {
  const out = [];
  const withHabits = s.areas.filter((a) => a.habits > 0), anyCheckin = s.habitCheckins > 0;
  const weakest = anyCheckin && withHabits.length > 1 ? withHabits.reduce((a, b) => (b.value < a.value ? b : a)) : null;
  if (weakest && weakest.value < 50) out.push(`${weakest.label} had the fewest check-ins (${weakest.value}%). Choose one small ${weakest.label.toLowerCase()} action for next week.`);
  if (s.days >= 3 && s.activeDays >= 2 && s.reviews < s.activeDays / 2) out.push(`You reviewed on ${s.reviews} of ${s.days} days. Five minutes at night makes tomorrow easier to plan.`);
  if (s.mood != null && s.energy != null && s.mood <= 2.5 && s.energy <= 2.5) out.push("Mood and energy ran low. Next week, one priority a day is enough.");
  else if (s.energy != null && s.energy >= 4) out.push("Your energy was high. It is a good week to stretch one priority.");
  if (prev && s.studyMinutes > prev.studyMinutes && prev.studyMinutes > 0) out.push(`You studied ${s.studyMinutes - prev.studyMinutes} more minutes than the week before.`);
  if (s.days >= 5 && s.moments === 0) out.push("You logged no moments of acting on your values. Small ones count. Try logging one.");
  return out.slice(0, 3);
};

const pickText = (rows, f, n = 3) => rows.map(f).filter(Boolean).slice(0, n);
const hasData = (s) => s.activeDays + s.prioritiesDone + s.habitCheckins + s.studyMinutes + s.moments + s.reviews > 0;

/** Pure: everything the weekly screen shows. */
export const buildSummary = ({ from, today, data, min, focus = {} }) => {
  const thisMon = weekKey(today), isCurrent = from === thisMon;
  const days = isCurrent ? daysBetween(today, from) + 1 : 7;
  const stats = weekStats({ from, days, min, ...data });
  const prevStats = weekStats({ from: addDays(from, -7), days, min, ...data }); // same number of days, so a partial week compares like with like
  const prev = hasData(prevStats) ? prevStats : null;
  const inWeek = (r) => r.dateKey >= from && r.dateKey <= addDays(from, days - 1);
  return {
    week: { from, to: addDays(from, 6), days, isCurrent, prev: from > addDays(thisMon, -7 * MAX_WEEKS_BACK) ? addDays(from, -7) : null, next: isCurrent ? null : addDays(from, 7) },
    stats, empty: !hasData(stats),
    deltas: prev ? { activeDays: stats.activeDays - prev.activeDays, prioritiesDone: stats.prioritiesDone - prev.prioritiesDone, studyMinutes: stats.studyMinutes - prev.studyMinutes } : null,
    headline: headline(stats), tips: tips(stats, prev),
    highlights: {
      moments: data.moments.filter(inWeek).slice(0, 3).map((m) => ({ id: String(m._id), kind: m.kind, text: m.text, dateKey: m.dateKey })),
      learned: pickText(data.studies.filter(inWeek), (s) => (s.learned ? { text: s.learned, minutes: s.minutes, dateKey: s.dateKey } : null)),
      tomorrow: pickText([...data.reviews.filter(inWeek)].sort((a, b) => (a.dateKey < b.dateKey ? 1 : -1)), (r) => (r.answers?.tomorrow ? { text: r.answers.tomorrow, dateKey: r.dateKey } : null)),
    },
    focus: focus[from] || "", nextFocus: focus[addDays(from, 7)] || "",
  };
};

export const summary = async (user, week) => {
  const today = dateKeyFor(user.timezone), thisMon = weekKey(today);
  let from = thisMon;
  if (week) {
    if (!isDateKey(week)) throw new AppError(400, "Invalid week");
    from = weekKey(week);
    if (from > thisMon) throw new AppError(400, "That week has not started yet");
    if (from < addDays(thisMon, -7 * MAX_WEEKS_BACK)) throw new AppError(400, "That week is too far back");
  }
  const data = await repo.loadRange(user._id, addDays(from, -7), addDays(from, 6));
  const focus = await repo.focusFor(user._id, [from, addDays(from, 7)]);
  return buildSummary({ from, today, data, min: user.minPriorities || 1, focus });
};

export const currentFocus = async (user) => {
  const wk = weekKey(dateKeyFor(user.timezone));
  return { week: wk, text: (await repo.focusFor(user._id, [wk]))[wk] || "" };
};
export const saveFocus = async (user, { week, text }) => {
  const wk = weekKey(dateKeyFor(user.timezone)), key = week === "next" ? addDays(wk, 7) : wk;
  if (!text) { await repo.clearFocus(user._id, key); return { week: key, text: "" }; }
  await repo.setFocus(user._id, key, text);
  return { week: key, text };
};
