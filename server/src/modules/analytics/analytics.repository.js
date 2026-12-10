import Plan from "../dailyPlan/dailyPlan.model.js";
import Checkin from "../checkin/checkin.model.js";
import Habit from "../habit/habit.model.js";
import Review from "../review/review.model.js";
import Study from "../studySession/studySession.model.js";
export const load = async (userId, from) => {
  const q = { userId, dateKey: { $gte: from } };
  const [plans, checkins, habits, reviews, study] = await Promise.all([
    Plan.find(q).select("dateKey priorities.done").lean(), Checkin.find(q).select("dateKey habitId").lean(),
    Habit.find({ userId }).select("identityKey isDeleted").lean(), Review.find(q).select("dateKey mood energy").lean(),
    Study.find(q).select("dateKey minutes").lean(),
  ]);
  return { plans, checkins, habits, reviews, study };
};
