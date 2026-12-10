import express from "express";
import protect from "../../utils/authMiddleware.js";
import { summary } from "./gamification.controller.js";
const r = express.Router();
r.get("/summary", protect, summary);
export default r;
