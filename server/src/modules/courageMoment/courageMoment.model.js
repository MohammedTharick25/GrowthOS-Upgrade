import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dateKey: { type: String, required: true },
  text: { type: String, required: true, maxlength: 200 },
  kind: { type: String, enum: ["courage", "assertive", "boundary", "win"], default: "courage" },
}, { timestamps: true });
schema.index({ userId: 1, dateKey: 1 });
export default mongoose.model("CourageMoment", schema);
