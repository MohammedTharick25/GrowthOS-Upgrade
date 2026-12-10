import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dayApi } from "./api";
import { qk } from "@/lib/queryKeys";

export const useWeek = () => useQuery({ queryKey: qk.week, queryFn: dayApi.week, staleTime: 30_000 });
export const useDay = (date) => useQuery({ queryKey: qk.day(date), queryFn: () => dayApi.day(date), enabled: !!date });

// Anything that depends on past days must refresh after an edit.
const refresh = (qc, date) => {
  [qk.day(date), qk.week, qk.summary, qk.analytics, qk.plan, qk.checkins, qk.review, qk.weekly].forEach((queryKey) => qc.invalidateQueries({ queryKey }));
};
const optimistic = (qc, date, update) => ({
  onMutate: async (vars) => {
    await qc.cancelQueries({ queryKey: qk.day(date) });
    const prev = qc.getQueryData(qk.day(date));
    qc.setQueryData(qk.day(date), (d) => d && update(d, vars));
    return { prev };
  },
  onError: (_e, _v, ctx) => ctx?.prev && qc.setQueryData(qk.day(date), ctx.prev),
  onSettled: () => refresh(qc, date),
});

export const useToggleDayPriority = (date) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ index }) => dayApi.togglePriority({ date, index }),
    ...optimistic(qc, date, (d, { index }) => d.plan && ({ ...d, plan: { ...d.plan, priorities: d.plan.priorities.map((p, i) => (i === index ? { ...p, done: !p.done } : p)) } })),
  });
};
export const useToggleDayCheckin = (date) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ habitId }) => dayApi.toggleCheckin({ date, habitId }),
    ...optimistic(qc, date, (d, { habitId }) => ({ ...d, habitIds: d.habitIds.includes(habitId) ? d.habitIds.filter((x) => x !== habitId) : [...d.habitIds, habitId] })),
  });
};
export const useSaveDayPlan = (date) => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (body) => dayApi.savePlan({ date, body }), onSuccess: () => refresh(qc, date) });
};
export const useSaveDayReview = (date) => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (body) => dayApi.saveReview({ date, body }), onSuccess: () => refresh(qc, date) });
};
