import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { evidenceApi } from "./api";
import { qk } from "@/lib/queryKeys";
export const useEvidenceStats = () => useQuery({ queryKey: [...qk.evidence, "stats"], queryFn: evidenceApi.stats, refetchOnMount: "always" });
export const useEvidence = (kind) => useInfiniteQuery({
  queryKey: [...qk.evidence, "list", kind || "all"], initialPageParam: null,
  queryFn: ({ pageParam }) => evidenceApi.list({ kind, cursor: pageParam }),
  getNextPageParam: (last) => last.nextCursor || undefined,
  refetchOnMount: "always", // always show the newest entries when the page opens
});
export const useRandomEvidence = () => useMutation({ mutationFn: evidenceApi.random });
export const useRemoveEvidence = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ type, entryId }) => (type === "study" ? evidenceApi.removeStudy(entryId) : evidenceApi.removeMoment(entryId)),
    onSuccess: () => { qc.invalidateQueries({ queryKey: qk.evidence }); qc.invalidateQueries({ queryKey: qk.analytics }); qc.invalidateQueries({ queryKey: qk.weekly }); },
  });
};
