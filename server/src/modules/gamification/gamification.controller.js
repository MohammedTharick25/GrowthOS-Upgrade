import * as s from "./gamification.service.js";
import { handleError } from "../../utils/errorHandler.js";
export const summary = async (req, res) => { try { res.json({ success: true, data: await s.summary(req.user) }); } catch (e) { handleError(res, e); } };
