import * as repo from "./habit.repository.js";
import { AppError } from "../../utils/errorHandler.js";
const DEFAULTS = [
  ["career", "Learn, practise and explain one thing"], ["health", "One thing to look after my body"],
  ["confidence", "Express a real thought or face a small fear"], ["finance", "One small money or career step"],
  ["family", "One thoughtful thing for someone I care about"], ["discipline", "Complete my three priorities"],
];
export const getAll = async (userId) => {
  if ((await repo.countAny(userId)) === 0)
    await repo.createMany(DEFAULTS.map(([identityKey, title], order) => ({ userId, identityKey, title, order, isDefault: true })));
  return repo.list(userId);
};
export const add = (userId, data) => repo.create({ ...data, userId });
export const edit = async (userId, id, data) => (await repo.update(userId, id, data)) || (() => { throw new AppError(404, "Habit not found"); })();
export const remove = async (userId, id) => { if (!(await repo.softDelete(userId, id))) throw new AppError(404, "Habit not found"); };
