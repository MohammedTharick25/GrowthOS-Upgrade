import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "./api";
export const keys = { me: ["me"] };
export const useMe = () => useQuery({ queryKey: keys.me, queryFn: authApi.me, retry: false, staleTime: 5 * 60_000 });
export const useAuth = (mode) => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: mode === "login" ? authApi.login : authApi.signup, onSuccess: (u) => qc.setQueryData(keys.me, u) });
};
export const useLogout = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: authApi.logout, onSettled: () => { qc.clear(); try { localStorage.removeItem("gos-cache"); localStorage.removeItem("gos-seen"); } catch { /* storage unavailable */ } } });
};
export const useUpdateSettings = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: authApi.updateSettings, onSuccess: (u) => qc.setQueryData(keys.me, u) });
};
