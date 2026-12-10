import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as repo from "./auth.repository.js";
import { AppError } from "../../utils/errorHandler.js";
import { signAccess, signRefresh, hashToken } from "../../utils/generateToken.js";

const DUMMY = bcrypt.hashSync("timing-equaliser", 12);
const publicUser = (u) => ({ id: u._id, name: u.name, email: u.email, theme: u.theme, timezone: u.timezone, onboardingDone: u.onboardingDone, xp: u.xp, level: u.level });

const issue = async (user, existing = []) => {
  const access = signAccess(user._id);
  const refresh = signRefresh(user._id);
  const now = Date.now();
  const live = existing.filter((t) => t.expiresAt > now);
  await repo.saveTokens(user._id, [...live, { hash: hashToken(refresh), expiresAt: new Date(now + 7 * 864e5) }]);
  return { access, refresh, user: publicUser(user) };
};

export const signup = async ({ name, email, password }) => {
  if (await repo.findByEmailWithPassword(email)) throw new AppError(409, "An account with this email already exists");
  const user = await repo.createUser({ name, email, passwordHash: await bcrypt.hash(password, 12) });
  return issue(user);
};

export const login = async ({ email, password }) => {
  const user = await repo.findByEmailWithPassword(email);
  const ok = await bcrypt.compare(password, user?.passwordHash || DUMMY);
  if (!user || !ok) throw new AppError(401, "Email or password is incorrect");
  const full = await repo.findByIdWithTokens(user._id);
  return issue(full, full.refreshTokens);
};

export const refresh = async (token) => {
  if (!token) throw new AppError(401, "Session expired");
  let payload;
  try { payload = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET); } catch { throw new AppError(401, "Session expired"); }
  const user = await repo.findByIdWithTokens(payload.uuid);
  const h = hashToken(token);
  if (!user || !user.refreshTokens.some((t) => t.hash === h)) {
    if (user) await repo.saveTokens(user._id, []); // reuse detected: revoke every session
    throw new AppError(401, "Session expired");
  }
  return issue(user, user.refreshTokens.filter((t) => t.hash !== h));
};

export const logout = async (token) => {
  try {
    const { uuid } = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    const user = await repo.findByIdWithTokens(uuid);
    if (user) await repo.saveTokens(uuid, user.refreshTokens.filter((t) => t.hash !== hashToken(token)));
  } catch { /* already invalid */ }
};
