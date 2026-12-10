import Entry from "./finance.model.js";
export const add = (data) => Entry.create(data);
export const since = (userId, from) => Entry.find({ userId, dateKey: { $gte: from } }).sort({ dateKey: -1, createdAt: -1 }).limit(300).lean();
export const remove = (userId, id) => Entry.deleteOne({ _id: id, userId });
