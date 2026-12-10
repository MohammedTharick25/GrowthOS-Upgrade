import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { checkinApi } from "./api";
import { qk } from "@/lib/queryKeys";
export const useTodayCheckins = () => useQuery({ queryKey: qk.checkins, queryFn: checkinApi.today, staleTime: 30_000 });
export const useToggleCheckin = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: checkinApi.toggle,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: qk.checkins });
      const prev = qc.getQueryData(qk.checkins);
      qc.setQueryData(qk.checkins, (d) => d && ({ ...d, habitIds: d.habitIds.includes(id) ? d.habitIds.filter((x) => x !== id) : [...d.habitIds, id] }));
      return { prev };
    },
    onError: (_e, _id, ctx) => qc.setQueryData(qk.checkins, ctx.prev),
    onSettled: () => { qc.invalidateQueries({ queryKey: qk.checkins }); qc.invalidateQueries({ queryKey: qk.summary }); qc.invalidateQueries({ queryKey: qk.week }); qc.invalidateQueries({ queryKey: qk.weekly }); },
  });
};
