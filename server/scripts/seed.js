import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../src/modules/auth/auth.model.js";
import Habit from "../src/modules/habit/habit.model.js";
import Checkin from "../src/modules/checkin/checkin.model.js";
import Plan from "../src/modules/dailyPlan/dailyPlan.model.js";
import Review from "../src/modules/review/review.model.js";
import Study from "../src/modules/studySession/studySession.model.js";
import Moment from "../src/modules/courageMoment/courageMoment.model.js";
import Finance from "../src/modules/finance/finance.model.js";
import Focus from "../src/modules/weekly/weekly.model.js";
import Journey from "../src/modules/journey/journey.model.js";
import { getAll } from "../src/modules/habit/habit.service.js";
import { addDays, dateKeyFor, weekKey } from "../src/utils/dateHelpers.js";

if (process.env.NODE_ENV === "production") { console.error("Refusing to seed in production."); process.exit(1); }
await mongoose.connect(process.env.MONGO_URI);
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const email = "demo@growthos.dev";
const old = await User.findOne({ email });
if (old) await Promise.all([Habit, Checkin, Plan, Review, Study, Moment, Finance, Journey, Focus].map((M) => M.deleteMany({ userId: old._id })).concat(User.deleteOne({ _id: old._id })));
const user = await User.create({ name: "Demo User", email, passwordHash: await bcrypt.hash("Demo12345", 12), onboardingDone: true });
const habits = await getAll(user._id);
const today = dateKeyFor(user.timezone);
const KEYS = ["career", "health", "confidence"];
const MOMENTS = [["Asked a question when I was unsure", "courage"], ["Said I disagreed, calmly", "assertive"], ["Declined an extra task I did not have time for", "boundary"], ["Fixed a bug without asking for help", "win"], ["Shared my screen in the team call", "courage"], ["Asked for feedback on my pull request", "courage"]];
const VALUES = ["I spoke up in the meeting even though I was nervous", "I took a walk instead of scrolling", "I stayed calm when someone criticised my code"];
for (let i = 44; i >= 0; i--) {
  const dateKey = addDays(today, -i);
  if (rnd() < 0.18 && i > 0) continue;
  const done = Math.floor(rnd() * 4);
  await Plan.create({ userId: user._id, dateKey, qualities: ["Consistency", "Patience"], priorities: KEYS.map((k, j) => ({ identityKey: k, text: ["Practise array methods", "20 minute walk", "Share my opinion in a discussion"][j], done: j < done })) });
  for (const h of habits) if (rnd() < 0.55) await Checkin.create({ userId: user._id, habitId: h._id, dateKey });
  if (rnd() < 0.7) await Review.create({ userId: user._id, dateKey, mood: 2 + Math.floor(rnd() * 4), energy: 2 + Math.floor(rnd() * 4), answers: { career: "Built a small feature", tomorrow: ["Start earlier", "Plan the night before", "Take a real lunch break"][Math.floor(rnd() * 3)] }, valuesMoment: rnd() < 0.3 ? VALUES[Math.floor(rnd() * VALUES.length)] : "" });
  if (rnd() < 0.8) await Study.create({ userId: user._id, dateKey, minutes: 20 + Math.floor(rnd() * 70), topic: "JavaScript", learned: "Practised map and filter" });
  if (rnd() < 0.35) { const [text, kind] = MOMENTS[Math.floor(rnd() * MOMENTS.length)]; await Moment.create({ userId: user._id, dateKey, text, kind }); }
  if (rnd() < 0.5) await Finance.create({ userId: user._id, dateKey, type: rnd() < 0.7 ? "essential" : "optional", amount: 50 + Math.floor(rnd() * 400), category: "Food" });
}
await Focus.create({ userId: user._id, weekKey: weekKey(today), text: "Finish one thing before checking messages" });
await Journey.create({ userId: user._id, startDate: addDays(today, -12) });
console.log(`Seeded ${email} / Demo12345`);
await mongoose.disconnect();
