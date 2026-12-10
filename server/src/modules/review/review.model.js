import mongoose from "mongoose";
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  dateKey: { type: String, required: true },
  answers: { career: String, health: String, selfRespect: String, relationships: String, discipline: String, tomorrow: String },
  valuesMoment: String,
  mood: { type: Number, min: 1, max: 5 },
  energy: { type: Number, min: 1, max: 5 },
}, { timestamps: true });
schema.index({ userId: 1, dateKey: 1 }, { unique: true });
export default mongoose.model("Review", schema);
