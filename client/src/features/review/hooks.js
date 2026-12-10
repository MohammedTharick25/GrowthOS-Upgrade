import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { reviewApi } from "./api";
import { qk } from "@/lib/queryKeys";
export const useReview = () => useQuery({ queryKey: qk.review, queryFn: reviewApi.today });
export const useSaveReview = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: reviewApi.save, onSuccess: (r) => { qc.setQueryData(qk.review, r); qc.invalidateQueries({ queryKey: qk.summary }); qc.invalidateQueries({ queryKey: qk.week }); qc.invalidateQueries({ queryKey: qk.weekly }); } });
};
