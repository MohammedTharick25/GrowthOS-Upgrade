import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { qk } from "@/lib/queryKeys";

const TYPES = [["income", "Received"], ["essential", "Essential"], ["optional", "Optional"], ["saved", "Saved"]];
const TCOL = { income: "var(--go)", essential: "var(--c-discipline)", optional: "var(--c-finance)", saved: "var(--c-confidence)" };
const money = (n) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);

export default function FinancePage() {
  const qc = useQueryClient();
  const { data, isPending } = useQuery({ queryKey: qk.finance, queryFn: () => api.get("/api/finance/v1/summary").then((r) => r.data.data) });
  const [type, setType] = useState("essential");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const refresh = () => qc.invalidateQueries({ queryKey: qk.finance });
  const add = useMutation({ mutationFn: (b) => api.post("/api/finance/v1/add", b), onSuccess: () => { setAmount(""); setCategory(""); refresh(); } });
  const del = useMutation({ mutationFn: (id) => api.delete(`/api/finance/v1/${id}`), onSuccess: refresh });
  const submit = (e) => { e.preventDefault(); add.mutate({ type, amount: Number(amount), category }); };
  return (
    <div className="page">
      <header className="page-head"><h1>Money log</h1><p>Before an optional purchase, ask: does this support my priorities?</p></header>
      <form className="card stack" onSubmit={submit}>
        <div className="seg" role="radiogroup" aria-label="Type">{TYPES.map(([k, l]) => <button type="button" key={k} role="radio" aria-checked={type === k} aria-pressed={type === k} onClick={() => setType(k)}>{l}</button>)}</div>
        <label>Amount (₹)<input type="number" inputMode="decimal" min="0" step="any" value={amount} onChange={(e) => setAmount(e.target.value)} required /></label>
        <label>Category <small>optional</small><input value={category} maxLength={40} onChange={(e) => setCategory(e.target.value)} /></label>
        {add.isError && <p className="error" role="alert">{add.error.response?.data?.error || "Could not save. Try again."}</p>}
        <button className="btn primary" disabled={add.isPending}>Add entry</button>
      </form>
      {isPending ? <div className="skeleton" /> : (<>
        <section className="totals" aria-label="Last 30 days">{TYPES.map(([k, l]) => <div key={k} className="card" style={{ "--c": TCOL[k] }}><small>{l}</small><strong>₹{money(data.totals[k])}</strong></div>)}</section>
        {data.entries.length === 0 ? <p className="note">No entries in the last 30 days. Add your first one above.</p> : (
          <ul className="list">{data.entries.map((e) => (
            <li key={e._id} className="card row"><span className="dot" style={{ "--c": TCOL[e.type] }} /><span>{e.category || TYPES.find((t) => t[0] === e.type)[1]} <small className="note">{e.dateKey}</small></span><strong>₹{money(e.amount)}</strong>
              <button className="btn ghost" onClick={() => del.mutate(e._id)} aria-label="Delete entry" style={{ minWidth: 40 }}>×</button></li>))}</ul>)}
      </>)}
    </div>
  );
}
