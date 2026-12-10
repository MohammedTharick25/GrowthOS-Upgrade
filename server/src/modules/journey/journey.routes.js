import express from "express";
import protect from "../../utils/authMiddleware.js";
import { wrap } from "../../utils/wrap.js";
import * as s from "./journey.service.js";
const r = express.Router();
r.use(protect);
r.get("/current", wrap((req) => s.current(req.user)));
r.post("/start", wrap((req) => s.start(req.user)));
export default r;
