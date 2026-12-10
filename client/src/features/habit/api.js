import { api } from "@/lib/axios";
export const habitApi = {
  all: () => api.get("/api/habit/v1/all").then((r) => r.data.data),
  add: (b) => api.post("/api/habit/v1/add", b).then((r) => r.data.data),
  remove: (id) => api.delete(`/api/habit/v1/delete/${id}`),
};
