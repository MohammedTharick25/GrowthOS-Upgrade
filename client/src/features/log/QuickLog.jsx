import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { qk } from "@/lib/queryKeys";
import Icon from "@/components/ui/Icon";

const KINDS = [["courage", "Courage"], ["assertive", "Spoke up"], ["boundary", "Boundary"], ["win", "Win"]];
export default function QuickLog() {
  const qc = useQueryClient();
  const [mins, setMins] = useState(""); const [learned, setLearned] = useState("");
  const [text, setText] = useState(""); const [kind, setKind] = useState("courage");
  const done = () => { qc.invalidateQueries({ queryKey: qk.analytics }); qc.invalidateQueries({ queryKey: qk.evidence }); qc.invalidateQueries({ queryKey: qk.weekly }); };
  const study = useMutation({ mutationFn: (b) => api.post("/api/studySession/v1/add", b), onSuccess: () => { setMins(""); setLearned(""); done(); } });
  const moment = useMutation({ mutationFn: (b) => api.post("/api/courageMoment/v1/add", b), onSuccess: () => { setText(""); done(); } });
  return (
    <details className="card quick">
      <summary><span className="ic"><Icon name="plus" /></span><span>Quick log<small>Study time or a moment you acted on your values</small></span></summary>
      <div className="quick-body">
      <form className="stack" onSubmit={(e) => { e.preventDefault(); study.mutate({ minutes: Number(mins), learned }); }}>
        <h2>Study session</h2>
        <label>Minutes<input type="number" inputMode="numeric" min="1" max="600" value={mins} onChange={(e) => setMins(e.target.value)} required /></label>
        <label>What I learned, in my own words<input maxLength={300} value={learned} onChange={(e) => setLearned(e.target.value)} /></label>
        {study.isSuccess && <p className="note" role="status">Logged. Nice work.</p>}
        {study.isError && <p className="error" role="alert">{study.error.response?.data?.error || "Could not save."}</p>}
        <button className="btn" disabled={study.isPending}>Log study</button>
      </form>
      <form className="stack" onSubmit={(e) => { e.preventDefault(); moment.mutate({ text, kind }); }}>
        <h2>Moment I acted on my values</h2>
        <div className="chips">{KINDS.map(([k, l]) => <button type="button" key={k} aria-pressed={kind === k} className="chip pick" onClick={() => setKind(k)}>{l}</button>)}</div>
        <label>What happened<input maxLength={200} value={text} onChange={(e) => setText(e.target.value)} required /></label>
        {moment.isSuccess && <p className="note" role="status">Saved as evidence.</p>}
        {moment.isError && <p className="error" role="alert">{moment.error.response?.data?.error || "Could not save."}</p>}
        <button className="btn" disabled={moment.isPending}>Save moment</button>
      </form>
      </div>
    </details>
  );
}
