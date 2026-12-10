import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dateKey: { type: String, required: true },
  priorities: [{ _id: false, identityKey: String, text: { type: String, maxlength: 200 }, done: { type: Boolean, default: false } }],
  qualities: [String],
}, { timestamps: true });
schema.index({ userId: 1, dateKey: 1 }, { unique: true });
export default mongoose.model("DailyPlan", schema);
