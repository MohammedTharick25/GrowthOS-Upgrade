import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { useDay, useToggleDayCheckin, useToggleDayPriority } from "./hooks";
import { useHabits } from "@/features/habit/hooks";
import { IDENTITIES } from "@/lib/identities";
import { longDay, dayLabel } from "@/lib/dates";
import Icon from "@/components/ui/Icon";

// Bottom sheet on phones, centred dialog on desktop. Lets you fix any of the last 7 days.
export default function DaySheet({ date, today, onClose }) {
  const { data: day, isPending, isError } = useDay(date);
  const { data: habits = [] } = useHabits();
  const tp = useToggleDayPriority(date), tc = useToggleDayCheckin(date);
  const ref = useRef(null), reduce = useReducedMotion();
  const isToday = date === today, q = isToday ? "" : `?date=${date}`;

  useEffect(() => {
    const opener = document.activeElement, overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector("[data-autofocus]")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const f = [...ref.current.querySelectorAll("button:not([disabled]),a[href]")];
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; opener?.focus?.(); };
  }, [onClose]);

  const done = day?.plan?.priorities.filter((p) => p.done).length || 0;
  const t = reduce ? { duration: 0 } : { type: "spring", damping: 32, stiffness: 340 };
  return (
    <motion.div className="sheet-backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }}>
      <motion.div ref={ref} role="dialog" aria-modal="true" aria-labelledby="sheet-title" className="sheet" onClick={(e) => e.stopPropagation()}
        initial={{ y: reduce ? 0 : "100%" }} animate={{ y: 0 }} exit={{ y: reduce ? 0 : "100%" }} transition={t}>
        <header className="sheet-head">
          <div><h2 id="sheet-title">{longDay(date)}</h2><p className="note">{dayLabel(date, today) === "Today" ? "Today" : dayLabel(date, today) === "Yesterday" ? "Yesterday" : "Fix this day"}{day?.plan ? ` · ${done} of ${day.plan.priorities.length} priorities` : ""}</p></div>
          <button className="btn ghost" onClick={onClose} data-autofocus aria-label="Close"><Icon name="x" size={22} /></button>
        </header>
        {isPending && <div className="skeleton" style={{ height: 160 }} />}
        {isError && <p className="error" role="alert">Could not load this day.</p>}
        {day && (
          <div className="stack" style={{ gap: "1.1rem" }}>
            <section className="stack" aria-label="Priorities">
              <h3 className="sheet-h">Priorities</h3>
              {day.plan ? day.plan.priorities.map((p, i) => {
                const id = IDENTITIES.find((x) => x.key === p.identityKey);
                return (
                  <button key={i} style={{ "--c": id?.color }} className={`card priority ${p.done ? "is-done" : ""}`} aria-pressed={p.done} onClick={() => tp.mutate({ index: i })}>
                    <span className="check" aria-hidden><Icon name="check" size={18} strokeWidth={3} /></span>
                    <span><strong>{p.text}</strong><small className="tag">{id?.name}</small></span>
                  </button>
                );
              }) : (
                <Link to={`/plan${q}`} onClick={onClose} className="banner"><span className="ic ink"><Icon name="sun" /></span><span>No plan for this day<small>Add what you planned to do</small></span><Icon name="chevron" className="chev" /></Link>
              )}
            </section>
            {habits.length > 0 && (
              <section className="stack" aria-label="Habits">
                <h3 className="sheet-h">Habits</h3>
                <div className="habit-grid">
                  {habits.map((h) => {
                    const id = IDENTITIES.find((x) => x.key === h.identityKey), on = day.habitIds.includes(h._id);
                    return (
                      <button key={h._id} style={{ "--c": id?.color }} className={`card tile ${on ? "is-done" : ""}`} aria-pressed={on} onClick={() => tc.mutate({ habitId: h._id })}>
                        <span className="check" aria-hidden><Icon name="check" size={16} strokeWidth={3} /></span>
                        <span><strong>{h.title}</strong></span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}
            <Link to={`/review${q}`} onClick={onClose} className="banner"><span className="ic ink"><Icon name="moon" /></span><span>{day.review ? "Evening review done" : "No evening review"}<small>{day.review ? "Tap to edit it" : "Add one for this day"}</small></span><Icon name="chevron" className="chev" /></Link>
            {(tp.isError || tc.isError) && <p className="error" role="alert">Could not save that change. Check your connection and try again.</p>}
            <p className="note">You can edit the last 7 days. Changes update your streak and XP.</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
