import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  habitId: { type: mongoose.Schema.Types.ObjectId, ref: "Habit", required: true },
  dateKey: { type: String, required: true },
}, { timestamps: true });
schema.index({ userId: 1, habitId: 1, dateKey: 1 }, { unique: true });
schema.index({ userId: 1, dateKey: 1 });
export default mongoose.model("Checkin", schema);
