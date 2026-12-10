import { z } from "zod";
export const toggleSchema = z.object({ habitId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid habit") }).strict();
