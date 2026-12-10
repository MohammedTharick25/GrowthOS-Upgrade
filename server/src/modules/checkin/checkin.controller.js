import * as s from "./checkin.service.js";
import { handleError } from "../../utils/errorHandler.js";
export const today = async (req, res) => { try { res.json({ success: true, data: await s.today(req.user) }); } catch (e) { handleError(res, e); } };
export const toggle = async (req, res) => { try { res.json({ success: true, data: await s.toggle(req.user, req.body.habitId) }); } catch (e) { handleError(res, e); } };
