import * as s from "./habit.service.js";
import { handleError } from "../../utils/errorHandler.js";
const wrap = (fn, status = 200) => async (req, res) => {
  try { res.status(status).json({ success: true, data: await fn(req) }); } catch (e) { handleError(res, e); }
};
export const getAll = wrap((req) => s.getAll(req.user._id));
export const add = wrap((req) => s.add(req.user._id, req.body), 201);
export const edit = wrap((req) => s.edit(req.user._id, req.params.id, req.body));
export const remove = wrap((req) => s.remove(req.user._id, req.params.id).then(() => null));
