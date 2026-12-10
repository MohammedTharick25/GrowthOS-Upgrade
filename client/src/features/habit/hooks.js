import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { habitApi } from "./api";
import { qk } from "@/lib/queryKeys";
export const useHabits = () => useQuery({ queryKey: qk.habits, queryFn: habitApi.all });
export const useAddHabit = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: habitApi.add, onSuccess: () => qc.invalidateQueries({ queryKey: qk.habits }) });
};
export const useRemoveHabit = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: habitApi.remove,
    onMutate: async (id) => {
      await qc.cancelQueries({ queryKey: qk.habits });
      const prev = qc.getQueryData(qk.habits);
      qc.setQueryData(qk.habits, (h = []) => h.filter((x) => x._id !== id));
      return { prev };
    },
    onError: (_e, _id, ctx) => qc.setQueryData(qk.habits, ctx.prev),
    onSettled: () => qc.invalidateQueries({ queryKey: qk.habits }),
  });
};
