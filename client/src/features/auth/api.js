import { api } from "@/lib/axios";
export const authApi = {
  login: (b) => api.post("/api/auth/v1/login", b).then((r) => r.data.data.user),
  signup: (b) => api.post("/api/auth/v1/signup", b).then((r) => r.data.data.user),
  logout: () => api.post("/api/auth/v1/logout"),
  me: () => api.get("/api/user/v1/me").then((r) => r.data.data),
  updateSettings: (b) => api.put("/api/user/v1/settings", b).then((r) => r.data.data),
};
