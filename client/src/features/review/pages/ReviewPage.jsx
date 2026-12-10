import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDay, useSaveDayReview } from "@/features/day/hooks";
import { longDay } from "@/lib/dates";
import { useReview, useSaveReview } from "../hooks";

const QUESTIONS = [
  ["career", "Career: what did I learn or build today?"], ["health", "Health: what did I do to take care of my body?"],
  ["selfRespect", "Self-respect: did I consider my needs and express myself honestly?"], ["relationships", "Relationships: did I treat others with care while keeping my boundaries?"],
  ["discipline", "Discipline: did I follow through on my most important commitment?"], ["tomorrow", "What will I do differently tomorrow?"],
];
const Scale = ({ label, value, onChange }) => (
  <div className="stack" role="radiogroup" aria-label={label}><h2>{label}</h2>
    <div className="scale">{[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} role="radio" aria-checked={value === n} onClick={() => onChange(n)}>{n}</button>)}</div>
    <div className="scale-ends"><span>Low</span><span>High</span></div>
  </div>
);
export default function ReviewPage() {
  const date = useSearchParams()[0].get("date");
  const { data: todayReview } = useReview();
  const day = useDay(date);
  const saveToday = useSaveReview(), saveDay = useSaveDayReview(date);
  const review = date ? day.data?.review : todayReview;
  const save = date ? saveDay : saveToday;
  const nav = useNavigate();
  const [a, setA] = useState({});
  const [moment, setMoment] = useState("");
  const [mood, setMood] = useState(3);
  const [energy, setEnergy] = useState(3);
  useEffect(() => { setA({}); setMoment(""); setMood(3); setEnergy(3); }, [date]);
  useEffect(() => { if (review) { setA(review.answers || {}); setMoment(review.valuesMoment || ""); setMood(review.mood); setEnergy(review.energy); } }, [review]);
  const submit = (e) => { e.preventDefault(); save.mutate({ answers: a, valuesMoment: moment, mood, energy }, { onSuccess: () => nav("/") }); };
  return (
    <form className="page" onSubmit={submit}>
      <header className="page-head"><h1>{date ? `Review ${longDay(date)}` : "Evening review"}</h1><p>{date ? "Looking back on a past day. Be honest, not harsh." : "Five minutes. Be honest, not harsh."}</p></header>
      {date && day.isError && <p className="error" role="alert">{day.error?.response?.data?.error || "That day cannot be edited."}</p>}
      {QUESTIONS.map(([k, q]) => (
        <label key={k} className="card">{q}<textarea rows={2} maxLength={500} value={a[k] || ""} onChange={(e) => setA({ ...a, [k]: e.target.value })} /></label>
      ))}
      <label className="card">One moment I acted on my values instead of fear<textarea rows={2} maxLength={500} value={moment} onChange={(e) => setMoment(e.target.value)} /></label>
      <section className="card stack"><Scale label="Mood" value={mood} onChange={setMood} /><Scale label="Energy" value={energy} onChange={setEnergy} /></section>
      <p className="note">I can be a beginner and still be making progress.</p>
      {save.isError && <p className="error" role="alert">{save.error.response?.data?.error || save.error.message}</p>}
      <button className="btn primary lg" disabled={save.isPending}>{review ? "Update review" : "Save review"}</button>
    </form>
  );
}
