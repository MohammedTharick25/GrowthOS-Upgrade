import * as s from "./export.service.js";
import { AppError, handleError } from "../../utils/errorHandler.js";
export const csv = async (req, res) => {
  try {
    const all = await s.sheets(req.user);
    const type = String(req.query.type || "");
    if (!Object.hasOwn(all, type)) throw new AppError(400, "Unknown export type");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="growthos-${type}.csv"`);
    res.send("\uFEFF" + s.toCsv(all[type]));
  } catch (e) { handleError(res, e); }
};
export const xlsx = async (req, res) => {
  try {
    const all = await s.sheets(req.user);
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=\"growthos.xlsx\"");
    await s.writeXlsx(all, res);
    res.end();
  } catch (e) { handleError(res, e); }
};
