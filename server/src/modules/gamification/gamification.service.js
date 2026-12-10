import * as repo from "./gamification.repository.js";
import { forUser } from "../streak/streak.service.js";
const LEVELS = [["Beginner", 0], ["Builder", 100], ["Steady", 300], ["Resilient", 600], ["Self-trusting", 1000], ["Anchor", 1600]];
const BADGES = [
  ["first-step", "First step", "Completed your first action", (s) => s.actions >= 1],
  ["streak-3", "3-day streak", "Three active days in a row", (s) => s.best >= 3],
  ["streak-7", "7-day streak", "A full week of showing up", (s) => s.best >= 7],
  ["streak-14", "14-day streak", "Two weeks of consistency", (s) => s.best >= 14],
  ["streak-30", "30-day streak", "A month of evidence", (s) => s.best >= 30],
  ["perfect-day", "Perfect day", "All three priorities plus a review", (s) => s.perfect >= 1],
  ["reviews-7", "Reflective", "Seven evening reviews", (s) => s.reviews >= 7],
];
// XP is derived from real data, so toggling a task on and off can never farm points.
export const summary = async (user) => {
  const { plans, checkins, reviewKeys } = await repo.loadStats(user._id);
  const streak = await forUser(user, plans);
  const priorities = plans.reduce((n, p) => n + p.priorities.filter((x) => x.done).length, 0);
  const perfect = plans.filter((p) => p.priorities.length === 3 && p.priorities.every((x) => x.done) && reviewKeys.has(p.dateKey)).length;
  const xp = priorities * 10 + checkins * 5 + reviewKeys.size * 15;
  let i = LEVELS.length - 1; while (LEVELS[i][1] > xp) i--;
  const next = LEVELS[i + 1]?.[1] ?? null;
  const stats = { actions: priorities + checkins, best: streak.best, perfect, reviews: reviewKeys.size };
  return {
    streak, xp,
    level: { number: i + 1, name: LEVELS[i][0], from: LEVELS[i][1], next },
    badges: BADGES.map(([id, name, text, test]) => ({ id, name, text, earned: test(stats) })),
  };
};
