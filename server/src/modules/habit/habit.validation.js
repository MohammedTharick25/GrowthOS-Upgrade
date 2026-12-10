import { z } from "zod";
export const habitSchema = z.object({
  identityKey: z.enum(["career", "health", "confidence", "finance", "family", "discipline"]),
  title: z.string().trim().min(2, "Give the habit a short name").max(120),
}).strict();
