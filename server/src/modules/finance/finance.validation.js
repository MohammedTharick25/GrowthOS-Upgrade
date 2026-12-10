import { z } from "zod";
export const financeSchema = z.object({
  type: z.enum(["income", "essential", "optional", "saved"]),
  amount: z.number({ invalid_type_error: "Enter an amount" }).positive("Amount must be more than 0").max(1e9),
  category: z.string().trim().max(40).optional().default(""),
}).strict();
