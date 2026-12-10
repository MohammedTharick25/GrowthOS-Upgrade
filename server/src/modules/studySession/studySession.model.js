import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dateKey: { type: String, required: true },
  minutes: { type: Number, required: true, min: 1, max: 600 },
  topic: { type: String, maxlength: 80, default: "" },
  learned: { type: String, maxlength: 300, default: "" },
}, { timestamps: true });
schema.index({ userId: 1, dateKey: 1 });
export default mongoose.model("StudySession", schema);
