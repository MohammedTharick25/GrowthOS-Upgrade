import * as s from "./dailyPlan.service.js";
import { handleError } from "../../utils/errorHandler.js";
const wrap = (fn) => async (req, res) => { try { res.json({ success: true, data: await fn(req) }); } catch (e) { handleError(res, e); } };
export const today = wrap((req) => s.today(req.user));
export const save = wrap((req) => s.save(req.user, req.body));
export const toggle = wrap((req) => s.toggle(req.user, Number(req.params.index)));
