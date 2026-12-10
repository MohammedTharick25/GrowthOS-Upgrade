import Plan from "./dailyPlan.model.js";
export const get = (userId, dateKey) => Plan.findOne({ userId, dateKey }).lean();
export const upsert = (userId, dateKey, priorities, qualities) =>
  Plan.findOneAndUpdate({ userId, dateKey }, { $set: { priorities, qualities } }, { upsert: true, new: true, setDefaultsOnInsert: true }).lean();
export const toggle = async (userId, dateKey, index) => {
  const plan = await Plan.findOne({ userId, dateKey });
  if (!plan || !plan.priorities[index]) return null;
  plan.priorities[index].done = !plan.priorities[index].done;
  await plan.save();
  return plan.toObject();
};
