import { z } from "zod";
const KEYS = ["career", "health", "confidence"];
export const planSchema = z.object({
  priorities: z.array(z.object({ identityKey: z.enum(KEYS), text: z.string().trim().min(2, "Write one specific action for each priority").max(200) })).length(3),
  qualities: z.array(z.enum(["Patience", "Consistency", "Curiosity", "Self-respect", "Courage", "Responsibility"])).max(6),
}).strict();
