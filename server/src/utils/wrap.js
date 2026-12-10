import { handleError } from "./errorHandler.js";
export const wrap = (fn, status = 200) => async (req, res) => {
  try { res.status(status).json({ success: true, data: await fn(req) }); } catch (e) { handleError(res, e); }
};
