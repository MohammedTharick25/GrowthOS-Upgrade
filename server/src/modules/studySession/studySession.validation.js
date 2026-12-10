import { z } from "zod";
export const studySchema = z.object({
  minutes: z.number().int().min(1, "Enter at least 1 minute").max(600),
  topic: z.string().trim().max(80).optional().default(""),
  learned: z.string().trim().max(300).optional().default(""),
}).strict();
