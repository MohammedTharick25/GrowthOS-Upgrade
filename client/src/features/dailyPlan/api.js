import { api } from "@/lib/axios";
export const planApi = {
  today: () => api.get("/api/dailyPlan/v1/today").then((r) => r.data.data),
  save: (b) => api.put("/api/dailyPlan/v1/today", b).then((r) => r.data.data),
  toggle: (i) => api.put(`/api/dailyPlan/v1/priority/${i}/toggle`).then((r) => r.data.data),
};
