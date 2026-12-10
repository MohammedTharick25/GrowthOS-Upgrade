import { z } from "zod";
export const momentSchema = z.object({
  text: z.string().trim().min(2, "Write a few words about it").max(200),
  kind: z.enum(["courage", "assertive", "boundary", "win"]).default("courage"),
}).strict();
