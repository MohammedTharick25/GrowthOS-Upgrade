import express from "express";
import protect from "../../utils/authMiddleware.js";
import { csv, xlsx } from "./export.controller.js";
const r = express.Router();
r.use(protect);
r.get("/csv", csv);
r.get("/xlsx", xlsx);
export default r;
