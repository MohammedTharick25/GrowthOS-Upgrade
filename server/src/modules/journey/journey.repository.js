import Journey from "./journey.model.js";
export const get = (userId) => Journey.findOne({ userId }).lean();
export const start = (userId, startDate, cycle) => Journey.findOneAndUpdate({ userId }, { $set: { startDate, cycle } }, { upsert: true, new: true }).lean();
