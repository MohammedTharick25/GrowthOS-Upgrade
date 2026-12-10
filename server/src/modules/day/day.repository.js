import Plan from "../dailyPlan/dailyPlan.model.js";
import Checkin from "../checkin/checkin.model.js";
import Review from "../review/review.model.js";
import Habit from "../habit/habit.model.js";
export const loadWeek = async (userId, from) => {
  const [plans, checkins, reviews, habitCount] = await Promise.all([
    Plan.find({ userId, dateKey: { $gte: from } }).select("dateKey priorities").lean(),
    Checkin.find({ userId, dateKey: { $gte: from } }).select("dateKey habitId").lean(),
    Review.find({ userId, dateKey: { $gte: from } }).select("dateKey").lean(),
    Habit.countDocuments({ userId, isDeleted: false }),
  ]);
  return { plans, checkins, reviews, habitCount };
};
export const loadDay = async (userId, dateKey) => {
  const [plan, checkins, review] = await Promise.all([
    Plan.findOne({ userId, dateKey }).lean(),
    Checkin.find({ userId, dateKey }).select("habitId").lean(),
    Review.findOne({ userId, dateKey }).lean(),
  ]);
  return { plan, habitIds: checkins.map((c) => String(c.habitId)), review };
};
