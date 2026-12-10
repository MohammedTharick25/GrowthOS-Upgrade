import Moment from "./courageMoment.model.js";
export const add = (data) => Moment.create(data);
export const remove = (userId, id) => Moment.deleteOne({ _id: id, userId });
export const since = (userId, from) => Moment.find({ userId, dateKey: { $gte: from } }).sort({ dateKey: -1, createdAt: -1 }).limit(50).lean();
