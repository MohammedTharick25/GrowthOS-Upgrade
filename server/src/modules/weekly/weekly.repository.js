import Plan from "../dailyPlan/dailyPlan.model.js";
import Checkin from "../checkin/checkin.model.js";
import Review from "../review/review.model.js";
import Study from "../studySession/studySession.model.js";
import Moment from "../courageMoment/courageMoment.model.js";
import Habit from "../habit/habit.model.js";
import Focus from "./weekly.model.js";

export const loadRange = async (userId, from, to) => {
  const q = { userId, dateKey: { $gte: from, $lte: to } };
  const [plans, checkins, reviews, studies, moments, habits] = await Promise.all([
    Plan.find(q).select("dateKey priorities").lean(),
    Checkin.find(q).select("dateKey habitId").lean(),
    Review.find(q).select("dateKey mood energy answers.tomorrow").lean(),
    Study.find(q).sort({ dateKey: -1, createdAt: -1 }).lean(),
    Moment.find(q).sort({ dateKey: -1, createdAt: -1 }).lean(),
    Habit.find({ userId, isDeleted: false }).select("identityKey").lean(),
  ]);
  return { plans, checkins, reviews, studies, moments, habits };
};
export const focusFor = async (userId, weekKeys) => {
  const rows = await Focus.find({ userId, weekKey: { $in: weekKeys } }).lean();
  return Object.fromEntries(rows.map((r) => [r.weekKey, r.text]));
};
export const setFocus = (userId, weekKey, text) => Focus.findOneAndUpdate({ userId, weekKey }, { $set: { text } }, { upsert: true, new: true, setDefaultsOnInsert: true }).lean();
export const clearFocus = (userId, weekKey) => Focus.deleteOne({ userId, weekKey });
