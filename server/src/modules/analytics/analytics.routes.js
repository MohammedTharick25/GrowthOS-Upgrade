import express from "express";
import protect from "../../utils/authMiddleware.js";
import { wrap } from "../../utils/wrap.js";
import { overview } from "./analytics.service.js";
const r = express.Router();
r.get("/overview", protect, wrap((req) => overview(req.user)));
export default r;
