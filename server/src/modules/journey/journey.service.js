import * as repo from "./journey.repository.js";
import { dateKeyFor } from "../../utils/dateHelpers.js";
const PHASES = [
  { key: "awareness", name: "Awareness", from: 1, to: 7, focus: "Write your goals, observe your thoughts and set up a simple routine." },
  { key: "consistency", name: "Consistency", from: 8, to: 14, focus: "Follow your learning and fitness routines at a manageable level." },
  { key: "confidence", name: "Confidence", from: 15, to: 21, focus: "Share your opinions, make decisions yourself and take on difficult problems." },
  { key: "integration", name: "Integration", from: 22, to: 30, focus: "Keep your habits, review your progress and adjust what is not working." },
];
const diff = (a, b) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 864e5);
export const current = async (user) => {
  const j = await repo.get(user._id);
  if (!j) return { started: false, phases: PHASES };
  const day = diff(dateKeyFor(user.timezone), j.startDate) + 1;
  return { started: true, cycle: j.cycle, day: Math.min(day, 30), complete: day > 30, phases: PHASES, phase: PHASES.find((p) => day >= p.from && day <= p.to)?.key || "integration" };
};
export const start = async (user) => {
  const prev = await repo.get(user._id);
  await repo.start(user._id, dateKeyFor(user.timezone), prev ? prev.cycle + 1 : 1);
  return current(user);
};
