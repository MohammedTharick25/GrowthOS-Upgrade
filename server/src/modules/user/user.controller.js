import * as service from "./user.service.js";
import { handleError } from "../../utils/errorHandler.js";
export const me = (req, res) => res.json({ success: true, data: service.toPublic(req.user) });
export const updateSettings = async (req, res) => {
  try { res.json({ success: true, data: await service.updateSettings(req.user._id, req.body) }); } catch (e) { handleError(res, e); }
};
