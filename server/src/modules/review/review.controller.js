import * as s from "./review.service.js";
import { handleError } from "../../utils/errorHandler.js";
export const today = async (req, res) => { try { res.json({ success: true, data: await s.today(req.user) }); } catch (e) { handleError(res, e); } };
export const saveDaily = async (req, res) => { try { res.json({ success: true, data: await s.saveDaily(req.user, req.body) }); } catch (e) { handleError(res, e); } };
