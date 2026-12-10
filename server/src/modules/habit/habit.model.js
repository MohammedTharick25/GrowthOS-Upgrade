import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  identityKey: { type: String, enum: ["career", "health", "confidence", "finance", "family", "discipline"], required: true },
  title: { type: String, required: true, trim: true, maxlength: 120 },
  order: { type: Number, default: 0 },
  isDefault: { type: Boolean, default: false },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null },
}, { timestamps: true });
export default mongoose.model("Habit", schema);
