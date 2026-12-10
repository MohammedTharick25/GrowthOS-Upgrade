import Checkin from "./checkin.model.js";
import Habit from "../habit/habit.model.js";
export const habitExists = (userId, id) => Habit.exists({ _id: id, userId, isDeleted: false });
export const find = (userId, habitId, dateKey) => Checkin.findOne({ userId, habitId, dateKey });
export const add = (userId, habitId, dateKey) => Checkin.updateOne({ userId, habitId, dateKey }, { $setOnInsert: { userId, habitId, dateKey } }, { upsert: true });
export const removeOne = (userId, habitId, dateKey) => Checkin.deleteOne({ userId, habitId, dateKey });
export const forDay = (userId, dateKey) => Checkin.find({ userId, dateKey }).select("habitId").lean();
