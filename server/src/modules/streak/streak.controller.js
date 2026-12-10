import * as s from "./streak.service.js";
import { handleError } from "../../utils/errorHandler.js";
export const get = async (req, res) => { try { res.json({ success: true, data: await s.forUser(req.user) }); } catch (e) { handleError(res, e); } };
