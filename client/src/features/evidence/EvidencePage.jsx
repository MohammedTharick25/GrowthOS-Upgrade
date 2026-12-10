import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvidence, useEvidenceStats, useRandomEvidence, useRemoveEvidence } from "./hooks";
import { useWeek } from "@/features/day/hooks";
import { KIND_META, FILTERS } from "./meta";
import { dayLabel, shortDay, minutesText } from "@/lib/dates";
import Icon from "@/components/ui/Icon";

function Item({ item, onRemove, removing }) {
  const m = KIND_META[item.kind] || KIND_META.courage;
  const [sure, setSure] = useState(false);
  const canRemove = item.type !== "review";
  const body = item.type === "study" ? (item.text || item.topic || "Study session") : item.text;
  return (
    <li className="card ev" style={{ "--c": m.color }}>
      <span className="ev-ic" aria-hidden><Icon name={m.icon} size={20} /></span>
      <div className="ev-body">
        <span className="ev-kind">{m.label}{item.type === "study" && ` · ${minutesText(item.minutes)}${item.topic ? ` · ${item.topic}` : ""}`}</span>
        <p>{body}</p>
      </div>
      {canRemove && (sure
        ? <button className="btn ghost danger-ghost ev-del" disabled={removing} onClick={() => onRemove(item)} onBlur={() => setSure(false)} autoFocus>Delete?</button>
        : <button className="btn ghost ev-del" onClick={() => setSure(true)} aria-label="Delete this entry"><Icon name="trash" size={18} /></button>)}
    </li>
  );
}

export default function EvidencePage() {
  const [kind, setKind] = useState("");
  const { data: stats } = useEvidenceStats();
  const { data: week } = useWeek();
  const q = useEvidence(kind || undefined);
  const rand = useRandomEvidence();
  const remove = useRemoveEvidence();
  const items = q.data?.pages.flatMap((p) => p.items) || [];
  const groups = [];
  for (const it of items) { const g = groups[groups.length - 1]; if (g && g.dateKey === it.dateKey) g.items.push(it); else groups.push({ dateKey: it.dateKey, items: [it] }); }
  const r = rand.data, rm = r && (KIND_META[r.kind] || KIND_META.courage);
  const none = stats && !stats.moments && !stats.studySessions && !stats.reflections;
  return (
    <div className="page">
      <header className="page-head"><h1>Your evidence</h1><p>Proof of who you are becoming. Read it on a day you doubt yourself.</p></header>

      {stats && !none && (
        <div className="stat-strip">
          <div className="stat"><b>{stats.moments}</b><small>moments of courage and wins</small></div>
          <div className="stat"><b>{minutesText(stats.studyMinutes)}</b><small>spent learning</small></div>
          <div className="stat"><b>{stats.reflections}</b><small>reflections</small></div>
        </div>
      )}

      {!none && (
        <section className="hero-card memory" aria-label="A reminder">
          <h2>On a hard day</h2>
          {r ? (
            <blockquote className="memory-q"><p>{r.text}</p><footer><span style={{ color: rm.color }}><Icon name={rm.icon} size={16} /> {rm.label}</span> · {shortDay(r.dateKey)}</footer></blockquote>
          ) : <p className="memory-p">{rand.isSuccess ? "Nothing to show yet. Log a moment and it will live here." : "Pull one real thing you did. You have already done more than you remember."}</p>}
          <button className="btn primary" onClick={() => rand.mutate()} disabled={rand.isPending}><Icon name="shuffle" size={18} />{r ? "Show me another" : "Show me one"}</button>
        </section>
      )}

      <div className="chips" role="group" aria-label="Filter evidence">
        {FILTERS.map(([k, l]) => <button key={k || "all"} className="chip pick" aria-pressed={kind === k} onClick={() => setKind(k)}>{l}</button>)}
      </div>

      {q.isPending && <div className="stack"><div className="skeleton" style={{ height: 84 }} /><div className="skeleton" style={{ height: 84 }} /></div>}
      {q.isError && <p className="error" role="alert">Could not load your evidence. Pull down to try again.</p>}
      {q.isSuccess && items.length === 0 && (
        <div className="empty"><span className="ic"><Icon name="trophy" /></span><strong>{kind ? "Nothing here yet" : "Your wall is empty"}</strong>
          <span>{kind ? "Try another filter." : "Use Quick log on Today to save a study session or a moment you acted on your values."}</span>
          {!kind && <Link to="/" className="btn primary">Go to Today</Link>}
        </div>
      )}
      {groups.map((g) => (
        <section key={g.dateKey} className="stack" aria-label={dayLabel(g.dateKey, week?.today)}>
          <div className="sec-head"><h2>{dayLabel(g.dateKey, week?.today)}</h2></div>
          <ul className="list">{g.items.map((it) => <Item key={it.id} item={it} removing={remove.isPending} onRemove={(x) => remove.mutate({ type: x.type, entryId: x.entryId })} />)}</ul>
        </section>
      ))}
      {q.hasNextPage && <button className="btn" onClick={() => q.fetchNextPage()} disabled={q.isFetchingNextPage}>{q.isFetchingNextPage ? "Loading" : "Load older evidence"}</button>}
    </div>
  );
}
