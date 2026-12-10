import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { weeklyApi } from "./api";
import { qk } from "@/lib/queryKeys";
export const useWeeklySummary = (week) => useQuery({ queryKey: [...qk.weekly, week || "current"], queryFn: () => weeklyApi.summary(week), placeholderData: (p) => p });
export const useFocus = () => useQuery({ queryKey: qk.focus, queryFn: weeklyApi.focus, staleTime: 60_000 });
export const useSaveFocus = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: weeklyApi.saveFocus, onSuccess: () => { qc.invalidateQueries({ queryKey: qk.weekly }); qc.invalidateQueries({ queryKey: qk.focus }); } });
};
