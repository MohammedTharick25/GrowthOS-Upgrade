import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useWeeklySummary, useSaveFocus } from "./hooks";
import { KIND_META } from "@/features/evidence/meta";
import { dayMonth, shortDay, minutesText } from "@/lib/dates";
import { IDENTITIES } from "@/lib/identities";
import Icon from "@/components/ui/Icon";
import Ring from "@/components/ui/Ring";

const L = ["M", "T", "W", "T", "F", "S", "S"];
const Delta = ({ v, unit = "" }) => v == null ? null : <small className={`delta ${v > 0 ? "up" : v < 0 ? "down" : ""}`}>{v === 0 ? "Same as last week" : `${v > 0 ? "+" : "−"}${Math.abs(v)}${unit} vs last week`}</small>;

function FocusCard({ s }) {
  const save = useSaveFocus();
  const [text, setText] = useState(s.nextFocus || "");
  useEffect(() => { setText(s.nextFocus || ""); }, [s.nextFocus, s.week.from]);
  if (!s.week.isCurrent) return s.focus ? <section className="card stack"><h2>Your focus that week</h2><p className="wk-focus">{s.focus}</p></section> : null;
  return (
    <form className="card stack" onSubmit={(e) => { e.preventDefault(); save.mutate({ week: "next", text }); }}>
      {s.focus && <><h2>Your focus this week</h2><p className="wk-focus">{s.focus}</p></>}
      <label>{s.focus ? "Next week’s focus" : "Focus for next week"}<small>One sentence. It shows on Today all week.</small>
        <input value={text} maxLength={200} onChange={(e) => setText(e.target.value)} placeholder="e.g. Finish one thing before checking messages" /></label>
      {save.isError && <p className="error" role="alert">{save.error.response?.data?.error || "Could not save."}</p>}
      <div className="row"><button className="btn primary" disabled={save.isPending || text === (s.nextFocus || "")}>{s.nextFocus && !text ? "Clear focus" : "Save focus"}</button>
        {save.isSuccess && text === (s.nextFocus || "") && <span className="note" role="status">Saved.</span>}</div>
    </form>
  );
}

export default function WeeklyPage() {
  const [sp, setSp] = useSearchParams();
  const week = sp.get("week") || undefined;
  const { data: s, isPending, isError, error } = useWeeklySummary(week);
  const go = (w) => setSp(w ? { week: w } : {});
  if (isPending) return <div className="page"><div className="skeleton" style={{ height: 260 }} /></div>;
  if (isError || !s) return <div className="page"><p className="error" role="alert">{error?.response?.data?.error || "Could not load your week."}</p><Link to="/week" className="btn">Back to this week</Link></div>;
  const { stats: st, week: w, deltas } = s, partial = w.days < 7;
  const habitPct = st.habitPossible ? Math.round((st.habitCheckins / st.habitPossible) * 100) : null;
  const areas = st.areas.filter((a) => a.habits > 0);
  return (
    <div className="page">
      <header className="page-head"><h1>Week in review</h1></header>
      <nav className="wk-nav" aria-label="Choose a week">
        <button className="btn" onClick={() => go(w.prev)} disabled={!w.prev} aria-label="Previous week"><Icon name="chevL" /></button>
        <div><strong>{dayMonth(w.from)} – {dayMonth(w.to)}</strong><small>{w.isCurrent ? `This week · day ${w.days} of 7` : "Full week"}</small></div>
        <button className="btn" onClick={() => go(w.next)} disabled={!w.next} aria-label="Next week"><Icon name="chevron" /></button>
      </nav>

      {s.empty ? (
        <div className="empty"><span className="ic"><Icon name="calendar" /></span><strong>Nothing logged this week</strong><span>Plan a day or tick a habit and your summary will appear here.</span><Link to="/plan" className="btn primary">Plan today</Link></div>
      ) : (
        <>
          <section className="hero-card" aria-label="Summary">
            <div className="hero-top">
              <div className="streak-meta"><h2 className="wk-headline">{s.headline}</h2><Delta v={deltas?.activeDays} unit=" day" /></div>
              <Ring value={st.activeDays / Math.max(1, st.days)} size={92} label={`${st.activeDays}/${st.days}`} sub="days counted" />
            </div>
            <div className="wk-trio">
              <div><b className="num">{st.prioritiesDone}<span>/{st.prioritiesPlanned}</span></b><small>priorities done</small><Delta v={deltas?.prioritiesDone} /></div>
              <div><b className="num">{habitPct == null ? "–" : `${habitPct}%`}</b><small>habit check-ins</small></div>
              <div><b className="num">{minutesText(st.studyMinutes)}</b><small>studied</small><Delta v={deltas?.studyMinutes} unit="m" /></div>
            </div>
          </section>

          {partial && deltas && <p className="note" style={{ marginTop: "-.5rem" }}>Compared with the same days last week.</p>}
          <section className="card stack" aria-label="Priorities by day">
            <h2>Day by day</h2>
            <ol className="wk-days">
              {st.perDay.map((d, i) => (
                <li key={d.dateKey} className={d.future ? "future" : ""} aria-label={d.future ? `${shortDay(d.dateKey)}: not yet` : `${shortDay(d.dateKey)}: ${d.done} of ${d.planned} priorities${d.active ? ", counted" : ""}`}>
                  <span className="wk-slots" aria-hidden>{[2, 1, 0].map((n) => <i key={n} className={d.done > n ? "on" : d.planned > n ? "plan" : ""} />)}</span>
                  <span className={`wk-dot ${d.active ? "on" : ""}`} aria-hidden />
                  <span className="wk-l">{L[i]}</span>
                </li>
              ))}
            </ol>
          </section>

          {areas.length > 0 && (
            <section className="card stack" aria-label="Balance by area">
              <h2>Balance by area</h2>
              {areas.map((a) => (
                <div key={a.key} className="wk-area" style={{ "--c": IDENTITIES.find((x) => x.key === a.key)?.color }}>
                  <span>{a.label}</span><div className="wk-bar" role="img" aria-label={`${a.label} ${a.value} percent`}><i style={{ width: `${Math.max(a.value, 2)}%` }} /></div><b className="num">{a.value}%</b>
                </div>
              ))}
              <p className="note">Share of habit check-ins done in each area this week.</p>
            </section>
          )}

          {s.tips.length > 0 && (
            <section className="stack" aria-label="Suggestions">
              <div className="sec-head"><h2>For next week</h2></div>
              {s.tips.map((t) => <p key={t} className="finding"><Icon name="spark" />{t}</p>)}
            </section>
          )}

          {s.highlights.moments.length > 0 && (
            <section className="card stack"><div className="sec-head"><h2>Moments you acted on your values</h2><Link to="/evidence" className="link">All evidence</Link></div>
              <ul className="list">{s.highlights.moments.map((m) => { const k = KIND_META[m.kind] || KIND_META.courage; return <li key={m.id} className="wk-quote" style={{ "--c": k.color }}><Icon name={k.icon} size={18} /><span>{m.text}<small>{shortDay(m.dateKey)}</small></span></li>; })}</ul></section>
          )}
          {s.highlights.learned.length > 0 && (
            <section className="card stack"><h2>What you learned</h2>
              <ul className="list">{s.highlights.learned.map((l, i) => <li key={i} className="wk-quote" style={{ "--c": KIND_META.study.color }}><Icon name="book" size={18} /><span>{l.text}<small>{shortDay(l.dateKey)} · {minutesText(l.minutes)}</small></span></li>)}</ul></section>
          )}
          {s.highlights.tomorrow.length > 0 && (
            <section className="card stack"><h2>What you told yourself for tomorrow</h2>
              <ul className="list">{s.highlights.tomorrow.map((l, i) => <li key={i} className="wk-quote" style={{ "--c": KIND_META.review.color }}><Icon name="moon" size={18} /><span>{l.text}<small>{shortDay(l.dateKey)}</small></span></li>)}</ul></section>
          )}
        </>
      )}
      <FocusCard s={s} />
    </div>
  );
}
