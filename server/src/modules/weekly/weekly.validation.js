import { z } from "zod";
export const focusSchema = z.object({
  week: z.enum(["this", "next"]),
  text: z.string().trim().max(200, "Keep it under 200 characters"),
}).strict();
