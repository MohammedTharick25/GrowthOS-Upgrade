import * as repo from "./courageMoment.repository.js";
import { dateKeyFor, addDays } from "../../utils/dateHelpers.js";
import { AppError } from "../../utils/errorHandler.js";
export const add = (user, data) => repo.add({ ...data, userId: user._id, dateKey: dateKeyFor(user.timezone) });
export const remove = async (user, id) => {
  if (!/^[a-f\d]{24}$/i.test(id)) throw new AppError(400, "Invalid entry");
  await repo.remove(user._id, id); return null;
};
export const recent = (user) => repo.since(user._id, addDays(dateKeyFor(user.timezone), -29));
