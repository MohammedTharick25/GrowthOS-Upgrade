import User from "../auth/auth.model.js";
export const updateById = (id, data) => User.findByIdAndUpdate(id, data, { new: true });
