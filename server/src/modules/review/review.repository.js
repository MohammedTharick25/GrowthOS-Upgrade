import Review from "./review.model.js";
export const get = (userId, dateKey) => Review.findOne({ userId, dateKey }).lean();
export const upsert = (userId, dateKey, data) => Review.findOneAndUpdate({ userId, dateKey }, { $set: data }, { upsert: true, new: true, setDefaultsOnInsert: true }).lean();
