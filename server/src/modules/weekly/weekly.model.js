import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  weekKey: { type: String, required: true }, // the Monday the focus applies to
  text: { type: String, required: true, maxlength: 200 },
}, { timestamps: true });
schema.index({ userId: 1, weekKey: 1 }, { unique: true });
export default mongoose.model("WeeklyFocus", schema);
