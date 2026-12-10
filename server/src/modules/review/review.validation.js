import { z } from "zod";
const t = z.string().trim().max(500).optional().default("");
export const reviewSchema = z.object({
  answers: z.object({ career: t, health: t, selfRespect: t, relationships: t, discipline: t, tomorrow: t }).strict(),
  valuesMoment: t,
  mood: z.number().int().min(1).max(5),
  energy: z.number().int().min(1).max(5),
}).strict();
