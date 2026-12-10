import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  startDate: { type: String, required: true },
  cycle: { type: Number, default: 1 },
}, { timestamps: true });
export default mongoose.model("Journey", schema);
