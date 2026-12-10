import jwt from "jsonwebtoken";
import crypto from "crypto";
const prod = process.env.NODE_ENV === "production";
const base = { httpOnly: true, secure: prod, sameSite: prod ? "none" : "lax" };
export const hashToken = (t) => crypto.createHash("sha256").update(t).digest("hex");
export const signAccess = (id) => jwt.sign({ uuid: id }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "15m" });
export const signRefresh = (id) => jwt.sign({ uuid: id, jti: crypto.randomUUID() }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: "7d" });
export const setAuthCookies = (res, access, refresh) => {
  res.cookie("auth_token", access, { ...base, maxAge: 15 * 60 * 1000 });
  res.cookie("refreshToken", refresh, { ...base, path: "/api/auth/v1", maxAge: 7 * 864e5 });
};
export const clearAuthCookies = (res) => {
  res.clearCookie("auth_token", base);
  res.clearCookie("refreshToken", { ...base, path: "/api/auth/v1" });
};
