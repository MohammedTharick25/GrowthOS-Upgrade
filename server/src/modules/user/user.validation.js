import { z } from "zod";
export const settingsSchema = z.object({
  theme: z.enum(["light", "dark", "system"]).optional(),
  timezone: z.string().max(60).optional(),
  dailyTimeMinutes: z.number().int().min(10).max(600).optional(),
  minPriorities: z.number().int().min(1).max(3).optional(),
  reminderTimes: z.object({ morning: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/), evening: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/) }).strict().optional(),
  name: z.string().trim().min(2).max(60).optional(),
  onboardingDone: z.boolean().optional(),
}).strict();
