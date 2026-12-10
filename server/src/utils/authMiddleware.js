import jwt from "jsonwebtoken";
import User from "../modules/auth/auth.model.js";
const protect = async (req, res, next) => {
  try {
    const token = req.cookies.auth_token;
    if (!token) return res.status(401).json({ success: false, error: "Not authorized", canRefresh: Boolean(req.cookies.refreshToken) });
    const { uuid } = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findById(uuid);
    if (!user) return res.status(401).json({ success: false, error: "Not authorized" });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ success: false, error: "Session expired", canRefresh: Boolean(req.cookies.refreshToken) });
  }
};
export default protect;
