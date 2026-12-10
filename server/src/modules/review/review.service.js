import * as repo from "./review.repository.js";
import { dateKeyFor } from "../../utils/dateHelpers.js";
export const today = (user) => repo.get(user._id, dateKeyFor(user.timezone));
export const saveDaily = (user, data, dateKey = dateKeyFor(user.timezone)) => repo.upsert(user._id, dateKey, data);
export const forDay = (user, dateKey) => repo.get(user._id, dateKey);
