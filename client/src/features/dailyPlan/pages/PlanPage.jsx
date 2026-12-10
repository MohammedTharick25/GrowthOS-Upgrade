import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDay, useSaveDayPlan } from "@/features/day/hooks";
import { longDay } from "@/lib/dates";
import { usePlan, useSavePlan } from "../hooks";
import { PRIORITY_SLOTS, QUALITIES, IDENTITIES } from "@/lib/identities";
import Icon, { IDENTITY_ICON } from "@/components/ui/Icon";

export default function PlanPage() {
  const date = useSearchParams()[0].get("date");
  const { data: todayPlan } = usePlan();
  const day = useDay(date);
  const saveToday = useSavePlan(), saveDay = useSaveDayPlan(date);
  const plan = date ? day.data?.plan : todayPlan;
  const save = date ? saveDay : saveToday;
  const nav = useNavigate();
  const [texts, setTexts] = useState(["", "", ""]);
  const [quals, setQuals] = useState([]);
  useEffect(() => { setTexts(["", "", ""]); setQuals([]); }, [date]);
  useEffect(() => { if (plan) { setTexts(plan.priorities.map((p) => p.text)); setQuals(plan.qualities); } }, [plan]);
  const toggleQ = (q) => setQuals((c) => (c.includes(q) ? c.filter((x) => x !== q) : [...c, q]));
  const submit = (e) => {
    e.preventDefault();
    save.mutate({ priorities: PRIORITY_SLOTS.map((s, i) => ({ identityKey: s.key, text: texts[i] })), qualities: quals }, { onSuccess: () => nav("/") });
  };
  return (
    <form className="page" onSubmit={submit}>
      <header className="page-head"><h1>{date ? `Plan ${longDay(date)}` : "Plan your day"}</h1><p>{date ? "You are filling in a past day. Write what you planned, then tick what you did from Today." : "Three priorities are enough. Keep each one specific and small."}</p></header>
      {date && day.isError && <p className="error" role="alert">{day.error?.response?.data?.error || "That day cannot be edited."}</p>}
      {PRIORITY_SLOTS.map((s, i) => (
        <label key={s.key} className="card slot" style={{ "--c": IDENTITIES.find((x) => x.key === s.key)?.color }}>
          <span className="slot-title"><span className="ic"><Icon name={IDENTITY_ICON[s.key]} size={18} /></span>{s.label}</span>
          <small>{s.prompt}</small>
          <input value={texts[i]} maxLength={200} onChange={(e) => setTexts(texts.map((t, j) => (j === i ? e.target.value : t)))} />
        </label>
      ))}
      <section className="card stack"><h2>{date ? "Qualities I practised" : "Qualities I will practise today"}</h2>
        <div className="chips">{QUALITIES.map((q) => (
          <button type="button" key={q} aria-pressed={quals.includes(q)} className="chip pick" onClick={() => toggleQ(q)}>{q}</button>
        ))}</div>
      </section>
      <p className="note">If I feel unmotivated, I start with one small task. If I make a mistake, I learn from it instead of insulting myself.</p>
      {save.isError && <p className="error" role="alert">{save.error.response?.data?.error || save.error.message}</p>}
      <button className="btn primary lg" disabled={save.isPending}>{plan ? "Update plan" : date ? "Save plan" : "Start my day"}</button>
    </form>
  );
}
