import Plan from "../dailyPlan/dailyPlan.model.js";
export const plansFor = (userId) => Plan.find({ userId }).select("dateKey priorities.done").sort({ dateKey: -1 }).limit(800).lean();
