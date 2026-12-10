import User from "./auth.model.js";
export const findByEmailWithPassword = (email) => User.findOne({ email }).select("+passwordHash");
export const findByIdWithTokens = (id) => User.findById(id).select("+refreshTokens");
export const createUser = (data) => User.create(data);
export const saveTokens = (id, tokens) => User.updateOne({ _id: id }, { refreshTokens: tokens.slice(-5) });
