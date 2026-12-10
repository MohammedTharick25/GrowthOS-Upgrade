import { usePlan } from "@/features/dailyPlan/hooks";
import { PRIORITY_SLOTS, QUALITIES } from "@/lib/identities";

const Lines = ({ n = 2 }) => Array.from({ length: n }, (_, i) => <div key={i} className="rule" />);
export default function NotebookPage() {
  const { data: plan } = usePlan();
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="page notebook">
      <div className="no-print row"><div><h1>Notebook sheet</h1><p className="note">Print it, or save it as a PDF, and fill it in by hand.</p></div><button className="btn primary" onClick={() => window.print()}>Print</button></div>
      <h1 className="print-only">My daily identity practice</h1>
      <p><strong>Date:</strong> {today}</p>
      <p>I am becoming a skilled developer, a healthy person, a confident individual, a financially responsible person, a caring family member and a disciplined learner. I do not need to be perfect today. I need to take meaningful action.</p>
      <h2>My three priorities today</h2>
      {PRIORITY_SLOTS.map((s, i) => <div key={s.key}><strong>{s.label}</strong> <small>{s.prompt}</small><p className="filled">{plan?.priorities[i]?.text}</p>{!plan && <Lines />}</div>)}
      <h2>Qualities I will practise</h2>
      <p>{QUALITIES.map((q) => `☐ ${q}`).join("   ")}</p>
      <h2>If–then plan</h2>
      <p>If I feel unmotivated, I start with a small task. If I make a mistake, I learn from it. If I am afraid to speak, I take one manageable step. If I miss a commitment, I adjust the plan and begin again.</p>
      <h2>Evening reflection</h2>
      {["What did I do well today?", "What did I learn?", "When did I respect myself today?", "What challenged me?", "What is one thing I can improve tomorrow?"].map((q) => <div key={q}><strong>{q}</strong><Lines n={2} /></div>)}
      <p className="note">I am responsible for my actions, not for controlling every outcome. I can be a beginner and still be making progress.</p>
    </div>
  );
}
