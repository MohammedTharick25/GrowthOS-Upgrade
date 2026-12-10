import * as repo from "./user.repository.js";
export const toPublic = (u) => ({ id: u._id, name: u.name, email: u.email, theme: u.theme, timezone: u.timezone, dailyTimeMinutes: u.dailyTimeMinutes, minPriorities: u.minPriorities ?? 1, reminderTimes: u.reminderTimes, onboardingDone: u.onboardingDone, xp: u.xp, level: u.level });
export const updateSettings = async (id, data) => toPublic(await repo.updateById(id, data));
