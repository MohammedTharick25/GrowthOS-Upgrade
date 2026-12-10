import Plan from "../dailyPlan/dailyPlan.model.js";
import Checkin from "../checkin/checkin.model.js";
import Habit from "../habit/habit.model.js";
import Review from "../review/review.model.js";
import Study from "../studySession/studySession.model.js";
import Moment from "../courageMoment/courageMoment.model.js";
import Finance from "../finance/finance.model.js";
export const loadAll = async (userId) => {
  const q = { userId };
  const rows = (M) => M.find(q).sort({ dateKey: 1 }).limit(5000).lean();
  const [plans, checkins, habits, reviews, study, moments, money] = await Promise.all([rows(Plan), rows(Checkin), Habit.find(q).lean(), rows(Review), rows(Study), rows(Moment), rows(Finance)]);
  return { plans, checkins, habits, reviews, study, moments, money };
};
