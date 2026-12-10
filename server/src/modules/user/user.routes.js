import express from "express";
import protect from "../../utils/authMiddleware.js";
import { validate } from "../../utils/validate.js";
import { me, updateSettings } from "./user.controller.js";
import { settingsSchema } from "./user.validation.js";
const r = express.Router();
r.get("/me", protect, me);
r.put("/settings", protect, validate(settingsSchema), updateSettings);
export default r;
