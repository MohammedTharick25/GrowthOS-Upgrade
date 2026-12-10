import { api } from "@/lib/axios";
export const gameApi = { summary: () => api.get("/api/gamification/v1/summary").then((r) => r.data.data) };
