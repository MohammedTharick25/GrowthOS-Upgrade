import Habit from "./habit.model.js";
export const list = (userId) => Habit.find({ userId, isDeleted: false }).sort({ order: 1, createdAt: 1 }).lean();
export const countAny = (userId) => Habit.countDocuments({ userId });
export const createMany = (docs) => Habit.insertMany(docs);
export const create = (data) => Habit.create(data);
export const update = (userId, id, data) => Habit.findOneAndUpdate({ _id: id, userId, isDeleted: false }, data, { new: true }).lean();
export const softDelete = (userId, id) => Habit.findOneAndUpdate({ _id: id, userId, isDeleted: false }, { isDeleted: true, deletedAt: new Date() });
