import { api } from "@/lib/axios";
export const reviewApi = {
  today: () => api.get("/api/review/v1/today").then((r) => r.data.data),
  save: (b) => api.post("/api/review/v1/daily", b).then((r) => r.data.data),
};
