import Checkin from "../checkin/checkin.model.js";
import Review from "../review/review.model.js";
import { plansFor } from "../streak/streak.repository.js";
export const loadStats = async (userId) => {
  const [plans, checkins, reviews] = await Promise.all([plansFor(userId), Checkin.countDocuments({ userId }), Review.find({ userId }).select("dateKey").lean()]);
  return { plans, checkins, reviewKeys: new Set(reviews.map((r) => r.dateKey)) };
};
