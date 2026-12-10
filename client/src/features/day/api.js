import { api } from "@/lib/axios";
const d = (r) => r.data.data;
export const dayApi = {
  week: () => api.get("/api/day/v1/week").then(d),
  day: (date) => api.get(`/api/day/v1/${date}`).then(d),
  savePlan: ({ date, body }) => api.put(`/api/day/v1/${date}/plan`, body).then(d),
  togglePriority: ({ date, index }) => api.put(`/api/day/v1/${date}/priority/${index}/toggle`).then(d),
  toggleCheckin: ({ date, habitId }) => api.post(`/api/day/v1/${date}/checkin`, { habitId }).then(d),
  saveReview: ({ date, body }) => api.put(`/api/day/v1/${date}/review`, body).then(d),
};
