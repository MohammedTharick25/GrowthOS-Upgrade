import Study from "./studySession.model.js";
export const add = (data) => Study.create(data);
export const since = (userId, from) => Study.find({ userId, dateKey: { $gte: from } }).sort({ dateKey: -1, createdAt: -1 }).lean();
export const remove = (userId, id) => Study.deleteOne({ _id: id, userId });
