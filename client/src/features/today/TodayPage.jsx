import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useMe } from "@/features/auth/hooks";
import { usePlan, useTogglePriority } from "@/features/dailyPlan/hooks";
import { useHabits } from "@/features/habit/hooks";
import { useTodayCheckins, useToggleCheckin } from "@/features/checkin/hooks";
import { useSummary } from "@/features/gamification/hooks";
import { useReview } from "@/features/review/hooks";
import QuickLog from "@/features/log/QuickLog";
import { IDENTITIES } from "@/lib/identities";
import Icon, { Flame } from "@/components/ui/Icon";
import Ring from "@/components/ui/Ring";
import InstallCard from "@/components/ui/InstallCard";
import WeekStrip from "@/features/day/WeekStrip";
import { useFocus } from "@/features/weekly/hooks";
import { useEvidenceStats } from "@/features/evidence/hooks";
import CountUp from "@/components/ui/CountUp";

const greet = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; };

export default function TodayPage() {
  const { data: me } = useMe();
  const { data: plan, isPending: planLoading } = usePlan();
  const { data: habits = [] } = useHabits();
  const { data: ck } = useTodayCheckins();
  const { data: review, isPending: reviewLoading } = useReview();
  const { data: g } = useSummary();
  const { data: focus } = useFocus();
  const { data: ev } = useEvidenceStats();
  const st = g?.streak;
  const note = !st ? "Loading" : st.activeToday ? `Today counts. Best: ${st.best}` : st.current > 0 ? "Finish one priority to keep it going" : "Finish one priority to begin";
  const lvl = g?.level;
  const togglePriority = useTogglePriority();
  const toggleHabit = useToggleCheckin();
  const rt = me?.reminderTimes;
  const n = new Date();
  const hm = `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`;
  const nudge = !rt || planLoading || reviewLoading ? null : !plan && hm >= rt.morning && hm < rt.evening ? ["/plan", "It is time to plan your day", "sun"] : plan && !review && hm >= rt.evening ? ["/review", "It is time for your evening review", "moon"] : null;
  const done = plan?.priorities.filter((p) => p.done).length || 0;
  const doneIds = ck?.habitIds || [];
  const xpPct = lvl ? (lvl.next ? Math.min(100, ((g.xp - lvl.from) / (lvl.next - lvl.from)) * 100) : 100) : 0;
  return (
    <div className="page wide">
      <header className="page-head">
        <h1>{greet()}, {me?.name?.split(" ")[0]}</h1>
        <p>{!plan ? "Start with a three-priority plan. One finished priority counts as a good day." : done === 3 ? "All three done. Rest counts too." : `${done} of 3 priorities done. Keep it small and steady.`}</p>
      </header>
      {focus?.text && <p className="nudge"><Icon name="target" /><span><b>This week’s focus:</b> {focus.text}</span></p>}
      {nudge && <Link to={nudge[0]} className="nudge"><Icon name={nudge[2]} />{nudge[1]}<Icon name="chevron" className="chev" /></Link>}

      <section className="hero-card" aria-label="Progress">
        <div className="hero-top">
          <div className="hero-streak">
            <Flame size={64} lit={st?.current > 0} />
            <div className="streak-meta">
              <div className="streak-num"><CountUp value={st?.current || 0} /></div>
              <strong>day streak</strong>
            </div>
          </div>
          <Ring value={done / 3} size={88} label={`${done}/3`} sub="today" />
        </div>
        <p className="streak-meta" style={{ margin: 0 }}><span>{note}{st?.tokensLeft ? " · Recovery day ready" : ""}</span></p>
        {lvl && (
          <div className="xp-block">
            <div className="xp-row"><span>Level {lvl.number} · <b>{lvl.name}</b></span><span><b>{g.xp}</b>{lvl.next ? ` / ${lvl.next}` : ""} XP</span></div>
            <div className="xp-track" role="progressbar" aria-label="Progress to next level" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(xpPct)}><div className="xp-fill" style={{ width: `${xpPct}%` }} /></div>
          </div>
        )}
      </section>

      <WeekStrip />

      <div className="today-grid">
        <section className="stack" aria-label="Today’s priorities">
          <div className="sec-head"><h2>Today’s priorities</h2>{plan && <Link to="/plan" className="link">Edit plan</Link>}</div>
          {!plan && !planLoading && <Link to="/plan" className="banner"><span className="ic"><Icon name="sun" /></span><span>Plan your day<small>Pick three small, specific priorities</small></span><Icon name="chevron" className="chev" /></Link>}
          {plan?.priorities.map((p, i) => {
            const id = IDENTITIES.find((x) => x.key === p.identityKey);
            return (
              <motion.button key={i} whileTap={{ scale: 0.98 }} style={{ "--c": id?.color }} className={`card priority ${p.done ? "is-done" : ""}`} aria-pressed={p.done} onClick={() => togglePriority.mutate(i)}>
                <span className="check" aria-hidden><Icon name="check" size={18} strokeWidth={3} /></span>
                <span><strong>{p.text}</strong><small className="tag">{id?.name}</small></span>
              </motion.button>
            );
          })}
        </section>
        <section className="stack" aria-label="Daily habits">
          <div className="sec-head"><h2>Daily habits</h2><Link to="/habits" className="link">Manage</Link></div>
          {habits.length === 0 && <Link to="/habits" className="banner"><span className="ic ink"><Icon name="plus" /></span><span>Add your first habit<small>Small actions that prove who you are becoming</small></span><Icon name="chevron" className="chev" /></Link>}
          <div className="habit-grid">
            {habits.map((h) => {
              const id = IDENTITIES.find((x) => x.key === h.identityKey), on = doneIds.includes(h._id);
              return (
                <motion.button key={h._id} whileTap={{ scale: 0.97 }} style={{ "--c": id?.color }} className={`card tile ${on ? "is-done" : ""}`} aria-pressed={on} onClick={() => toggleHabit.mutate(h._id)}>
                  <span className="check" aria-hidden><Icon name="check" size={16} strokeWidth={3} /></span>
                  <span><strong>{h.title}</strong>{id && <small className="tag" style={{ display: "flex", marginTop: ".2rem" }}>{id.name}</small>}</span>
                </motion.button>
              );
            })}
          </div>
        </section>
      </div>
      <InstallCard compact />
      <QuickLog />
      <Link to="/evidence" className="banner"><span className="ic ink"><Icon name="trophy" /></span><span>Your evidence<small>{ev && (ev.moments || ev.studySessions) ? (st && st.current === 0 ? "Hard start? Read what you have already done." : `${ev.moments} moments, ${ev.studySessions} study sessions. Proof you can rely on.`) : "Moments you act on your values will collect here."}</small></span><Icon name="chevron" className="chev" /></Link>
      {[0, 1].includes(new Date().getDay()) && <Link to="/week" className="banner"><span className="ic"><Icon name="calendar" /></span><span>Your week in review<small>See what worked and set a focus for the week ahead.</small></span><Icon name="chevron" className="chev" /></Link>}
      <Link to="/review" className="banner"><span className="ic ink"><Icon name="moon" /></span><span>{review ? "Evening review done" : "Evening review"}<small>{review ? "Tap to edit your answers" : "Five minutes. Be honest, not harsh."}</small></span><Icon name="chevron" className="chev" /></Link>
    </div>
  );
}
