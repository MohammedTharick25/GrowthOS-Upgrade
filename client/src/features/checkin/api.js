import { api } from "@/lib/axios";
export const checkinApi = {
  today: () => api.get("/api/checkin/v1/today").then((r) => r.data.data),
  toggle: (habitId) => api.post("/api/checkin/v1/toggle", { habitId }).then((r) => r.data.data),
};
