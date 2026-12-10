import express from "express";
import protect from "../../utils/authMiddleware.js";
import { get } from "./streak.controller.js";
const r = express.Router();
r.get("/", protect, get);
export default r;
