import { api } from "@/lib/axios";
const d = (r) => r.data.data;
export const evidenceApi = {
  list: ({ kind, cursor }) => api.get("/api/evidence/v1/list", { params: { ...(kind ? { kind } : {}), ...(cursor ? { cursor } : {}) } }).then(d),
  stats: () => api.get("/api/evidence/v1/stats").then(d),
  random: () => api.get("/api/evidence/v1/random").then(d),
  removeMoment: (id) => api.delete(`/api/courageMoment/v1/${id}`).then(d),
  removeStudy: (id) => api.delete(`/api/studySession/v1/${id}`).then(d),
};
