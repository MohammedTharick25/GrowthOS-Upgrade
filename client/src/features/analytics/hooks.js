import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { qk } from "@/lib/queryKeys";
export const useOverview = () => useQuery({ queryKey: qk.analytics, queryFn: () => api.get("/api/analytics/v1/overview").then((r) => r.data.data), staleTime: 60_000 });
