import { api } from "@/lib/axios";
const d = (r) => r.data.data;
export const weeklyApi = {
  summary: (week) => api.get("/api/weekly/v1/summary", { params: week ? { week } : {} }).then(d),
  focus: () => api.get("/api/weekly/v1/focus").then(d),
  saveFocus: (body) => api.put("/api/weekly/v1/focus", body).then(d),
};
