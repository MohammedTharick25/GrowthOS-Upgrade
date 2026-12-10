import { ZodError } from "zod";
export class AppError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export const handleError = (res, err) => {
  if (err instanceof ZodError) return res.status(400).json({ success: false, error: err.issues[0].message });
  if (err instanceof AppError) return res.status(err.status).json({ success: false, error: err.message });
  console.error(err);
  res.status(500).json({ success: false, error: "Something went wrong. Please try again." });
};
