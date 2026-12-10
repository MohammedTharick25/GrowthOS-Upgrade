import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { planApi } from "./api";
import { qk } from "@/lib/queryKeys";
export const usePlan = () => useQuery({ queryKey: qk.plan, queryFn: planApi.today });
export const useSavePlan = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: planApi.save, onSuccess: (p) => { qc.setQueryData(qk.plan, p); qc.invalidateQueries({ queryKey: qk.summary }); qc.invalidateQueries({ queryKey: qk.week }); qc.invalidateQueries({ queryKey: qk.weekly }); } });
};
export const useTogglePriority = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: planApi.toggle,
    onMutate: async (i) => {
      await qc.cancelQueries({ queryKey: qk.plan });
      const prev = qc.getQueryData(qk.plan);
      qc.setQueryData(qk.plan, (p) => p && ({ ...p, priorities: p.priorities.map((x, j) => (j === i ? { ...x, done: !x.done } : x)) }));
      return { prev };
    },
    onError: (_e, _i, ctx) => qc.setQueryData(qk.plan, ctx.prev),
    onSettled: () => { qc.invalidateQueries({ queryKey: qk.plan }); qc.invalidateQueries({ queryKey: qk.summary }); qc.invalidateQueries({ queryKey: qk.week }); qc.invalidateQueries({ queryKey: qk.weekly }); },
  });
};
