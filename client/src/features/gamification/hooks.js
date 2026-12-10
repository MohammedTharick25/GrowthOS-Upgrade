import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { gameApi } from "./api";
import { qk } from "@/lib/queryKeys";
import { celebrate } from "@/store/uiSlice";
export const useSummary = () => useQuery({ queryKey: qk.summary, queryFn: gameApi.summary, staleTime: 30_000 });

// Celebrates new badges and level-ups once per device. The first load only records the baseline.
export const useCelebrations = () => {
  const { data } = useSummary();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!data) return;
    try {
      const earned = data.badges.filter((b) => b.earned).map((b) => b.id);
      const seen = JSON.parse(localStorage.getItem("gos-seen") || "null");
      if (seen) {
        const fresh = data.badges.find((b) => b.earned && !seen.badges.includes(b.id));
        if (data.level.number > seen.level) dispatch(celebrate({ title: `Level ${data.level.number}: ${data.level.name}`, text: "Your daily actions are adding up." }));
        else if (fresh) dispatch(celebrate({ title: fresh.name, text: fresh.text }));
      }
      localStorage.setItem("gos-seen", JSON.stringify({ badges: earned, level: data.level.number }));
    } catch { /* storage unavailable */ }
  }, [data, dispatch]);
};
