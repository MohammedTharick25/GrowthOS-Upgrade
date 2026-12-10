import * as service from "./auth.service.js";
import { handleError } from "../../utils/errorHandler.js";
import { setAuthCookies, clearAuthCookies } from "../../utils/generateToken.js";

const respond = (res, status, { access, refresh, user }) => {
  setAuthCookies(res, access, refresh);
  res.status(status).json({ success: true, data: { user } });
};
export const signup = async (req, res) => { try { respond(res, 201, await service.signup(req.body)); } catch (e) { handleError(res, e); } };
export const login = async (req, res) => { try { respond(res, 200, await service.login(req.body)); } catch (e) { handleError(res, e); } };
export const refresh = async (req, res) => {
  try { respond(res, 200, await service.refresh(req.cookies.refreshToken)); }
  catch (e) { clearAuthCookies(res); handleError(res, e); }
};
export const logout = async (req, res) => {
  await service.logout(req.cookies.refreshToken);
  clearAuthCookies(res);
  res.json({ success: true });
};
