import mongoose from "mongoose";
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  refreshTokens: { type: [{ hash: String, expiresAt: Date }], select: false, default: [] },
  timezone: { type: String, default: "Asia/Kolkata" },
  theme: { type: String, enum: ["light", "dark", "system"], default: "system" },
  dailyTimeMinutes: { type: Number, default: 60 },
  minPriorities: { type: Number, min: 1, max: 3, default: 1 },
  reminderTimes: { morning: { type: String, default: "07:00" }, evening: { type: String, default: "21:00" } },
  onboardingDone: { type: Boolean, default: false },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
}, { timestamps: true });
export default mongoose.model("User", schema);
