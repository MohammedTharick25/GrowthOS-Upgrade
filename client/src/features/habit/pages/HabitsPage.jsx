import { useState } from "react";
import { useAddHabit, useHabits, useRemoveHabit } from "../hooks";
import { IDENTITIES } from "@/lib/identities";
import Icon from "@/components/ui/Icon";

export default function HabitsPage() {
  const { data: habits = [], isPending } = useHabits();
  const add = useAddHabit();
  const remove = useRemoveHabit();
  const [title, setTitle] = useState("");
  const [identityKey, setKey] = useState("career");
  const submit = (e) => { e.preventDefault(); add.mutate({ title, identityKey }, { onSuccess: () => setTitle("") }); };
  return (
    <div className="page">
      <header className="page-head"><h1>Habits</h1><p>Small daily actions that prove who you are becoming.</p></header>
      <form className="card stack" onSubmit={submit}>
        <label>New habit<input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="e.g. Read one page of docs" /></label>
        <div className="chips" role="radiogroup" aria-label="Area">
          {IDENTITIES.map((i) => (
            <button type="button" key={i.key} role="radio" aria-checked={identityKey === i.key} className="chip pick" style={{ "--c": i.color }} onClick={() => setKey(i.key)}>{i.name}</button>
          ))}
        </div>
        {add.isError && <p className="error" role="alert">{add.error.message}</p>}
        <button className="btn primary" disabled={add.isPending}><Icon name="plus" size={20} strokeWidth={2.5} />Add habit</button>
      </form>
      {isPending ? <div className="skeleton" /> : (
        <ul className="list">
          {habits.length === 0 && <li className="empty"><span className="ic"><Icon name="habits" /></span><strong>No habits yet</strong><span>Add one above. Start with something you can do in two minutes.</span></li>}
          {habits.map((h) => (
            <li key={h._id} className="card row habit-row" style={{ "--c": IDENTITIES.find((i) => i.key === h.identityKey)?.color }}>
              <span className="row-main"><strong>{h.title}</strong><small className="tag">{IDENTITIES.find((i) => i.key === h.identityKey)?.name}</small></span>
              <button className="btn ghost danger-ghost" onClick={() => remove.mutate(h._id)} aria-label={`Remove ${h.title}`}><Icon name="trash" size={18} /></button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
