import { z } from "zod";
const email = z.string().email("Enter a valid email").max(120);
export const signupSchema = z.object({
  name: z.string().trim().min(2, "Name needs at least 2 characters").max(60),
  email,
  password: z.string().min(8, "Password needs at least 8 characters").max(72)
    .regex(/[A-Za-z]/, "Password needs a letter").regex(/\d/, "Password needs a number"),
});
export const loginSchema = z.object({ email, password: z.string().min(1, "Enter your password").max(72) });
