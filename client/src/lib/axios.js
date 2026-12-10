import axios from "axios";
export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000", withCredentials: true });
let refreshing = null;
api.interceptors.response.use((r) => r, async (err) => {
  const { config, response } = err;
  const isAuthCall = config?.url?.includes("/api/auth/v1/");
  if (response?.status === 401 && !config._retried && !isAuthCall) {
    config._retried = true;
    refreshing ||= api.post("/api/auth/v1/refresh").finally(() => { refreshing = null; });
    try { await refreshing; return api(config); } catch { /* fall through */ }
  }
  err.message = response?.data?.error || "Cannot reach the server. Check your connection.";
  throw err;
});
