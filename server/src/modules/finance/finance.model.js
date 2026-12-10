import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dateKey: { type: String, required: true },
  type: { type: String, enum: ["income", "essential", "optional", "saved"], required: true },
  amount: { type: Number, required: true, min: 0.01, max: 1e9 },
  category: { type: String, maxlength: 40, default: "" },
}, { timestamps: true });
schema.index({ userId: 1, dateKey: 1 });
export default mongoose.model("FinanceEntry", schema);
