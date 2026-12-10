import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { qk } from "@/lib/queryKeys";

export default function JourneyPage() {
  const qc = useQueryClient();
  const { data: j, isPending } = useQuery({ queryKey: qk.journey, queryFn: () => api.get("/api/journey/v1/current").then((r) => r.data.data) });
  const start = useMutation({ mutationFn: () => api.post("/api/journey/v1/start").then((r) => r.data.data), onSuccess: (d) => qc.setQueryData(qk.journey, d) });
  if (isPending) return <div className="page"><div className="skeleton" /></div>;
  const active = j.phases.find((p) => p.key === j.phase);
  return (
    <div className="page">
      <header className="page-head"><h1>30-day journey</h1><p>Build a base first. You do not need to feel like a new person on day 30, just to know yourself better.</p></header>
      {!j.started && <button className="btn primary lg" onClick={() => start.mutate()} disabled={start.isPending}>Start day 1 today</button>}
      {j.started && (
        <section className="j-hero" aria-label="Progress">
          <div className="j-day">{j.complete ? <b>30</b> : <b>{j.day}</b>}<span>{j.complete ? "days complete" : "of 30 days"}{j.cycle > 1 ? ` · round ${j.cycle}` : ""}</span></div>
          <div className="j-track" role="progressbar" aria-label="Journey progress" aria-valuemin={0} aria-valuemax={30} aria-valuenow={j.day}>
            {Array.from({ length: 30 }, (_, i) => <i key={i} className={j.complete || i + 1 < j.day ? "on" : i + 1 === j.day ? "now" : ""} />)}
          </div>
          {j.complete
            ? <p>Review the month: what did you learn, which habits got easier, where are you still struggling, and what is next month’s focus?</p>
            : <p><b>{active.name}.</b> <span className="j-focus">{active.focus}</span></p>}
          {j.complete && <button className="btn primary lg" onClick={() => start.mutate()}>Start the next 30 days</button>}
        </section>
      )}
      <ol className="phases">
        {j.phases.map((p) => {
          const state = !j.started ? "" : j.complete || j.day > p.to ? "past" : j.day >= p.from ? "now" : "";
          return <li key={p.key} className={state} aria-current={state === "now" ? "step" : undefined}><strong>{p.name}</strong><small>Days {p.from}–{p.to}</small><span>{p.focus}</span></li>;
        })}
      </ol>
    </div>
  );
}
