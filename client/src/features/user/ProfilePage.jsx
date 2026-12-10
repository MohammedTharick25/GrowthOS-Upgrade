import { useState } from "react";
import { Link } from "react-router-dom";
import { download } from "@/lib/download";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setTheme } from "@/store/uiSlice";
import { useSummary } from "@/features/gamification/hooks";
import InstallCard from "@/components/ui/InstallCard";
import Icon from "@/components/ui/Icon";
import { useLogout, useMe, useUpdateSettings } from "@/features/auth/hooks";

export default function ProfilePage() {
  const theme = useSelector((s) => s.ui.theme);
  const dispatch = useDispatch();
  const { data: me } = useMe();
  const save = useUpdateSettings();
  const { data: g } = useSummary();
  const logout = useLogout();
  const nav = useNavigate();
  const [csvType, setCsvType] = useState("checkins");
  const [exportError, setExportError] = useState("");
  const run = (path, name) => { setExportError(""); download(path, name).catch((e) => setExportError(e.message)); };
  const times = me?.reminderTimes || { morning: "07:00", evening: "21:00" };
  const setTime = (k) => (e) => e.target.value && save.mutate({ reminderTimes: { ...times, [k]: e.target.value } });
  const pick = (t) => { dispatch(setTheme(t)); save.mutate({ theme: t }); };
  return (
    <div className="page">
      <section className="profile-head" aria-label="Your profile">
        <div className="who"><div className="avatar" aria-hidden>{me?.name?.[0]?.toUpperCase()}</div><div><h1>{me?.name}</h1><p>{me?.email}</p></div></div>
        {g && <div className="xp-block"><div className="xp-row"><span>Level {g.level.number} · <b>{g.level.name}</b></span><span><b>{g.xp}</b> XP · best streak <b>{g.streak.best}</b></span></div>
          <div className="xp-track"><div className="xp-fill" style={{ width: `${g.level.next ? Math.min(100, ((g.xp - g.level.from) / (g.level.next - g.level.from)) * 100) : 100}%` }} /></div></div>}
      </section>
      <InstallCard />
      <section className="card stack" aria-label="Theme">
        <h2>Appearance</h2>
        <div className="seg">
          {["system", "light", "dark"].map((t) => (
            <button key={t} aria-pressed={theme === t} onClick={() => pick(t)}>{t[0].toUpperCase() + t.slice(1)}</button>
          ))}
        </div>
      </section>
      <section className="card stack" aria-label="Streak rule">
        <h2>A day counts when I finish</h2>
        <div className="seg">{[1, 2, 3].map((n) => <button key={n} aria-pressed={(me?.minPriorities ?? 1) === n} onClick={() => save.mutate({ minPriorities: n })}>{n} {n === 1 ? "priority" : "priorities"}</button>)}</div>
        <small className="note">You get one free recovery day each week, so a single missed day will not break your streak.</small>
      </section>
      <section className="card stack" aria-label="Reminders">
        <h2>Reminders</h2>
        <div className="two">
          <label>Morning plan<input type="time" defaultValue={times.morning} onBlur={setTime("morning")} /></label>
          <label>Evening review<input type="time" defaultValue={times.evening} onBlur={setTime("evening")} /></label>
        </div>
        <small className="note">A reminder appears at the top of Today when you open the app after these times.</small>
      </section>
      <section className="card stack" aria-label="Your data">
        <h2>Your data</h2>
        <button className="btn" onClick={() => run("/api/export/v1/xlsx", "growthos.xlsx")}><Icon name="download" size={20} />Download everything (Excel)</button>
        <div className="two">
          <select aria-label="CSV type" value={csvType} onChange={(e) => setCsvType(e.target.value)}>
            {[["checkins", "Habit check-ins"], ["plans", "Daily plans"], ["reviews", "Reviews"], ["study", "Study"], ["moments", "Moments"], ["money", "Money"]].map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
          <button className="btn" onClick={() => run(`/api/export/v1/csv?type=${csvType}`, `growthos-${csvType}.csv`)}>Download CSV</button>
        </div>
        <Link className="btn" to="/notebook"><Icon name="print" size={20} />Printable notebook sheet</Link>
        {exportError && <p className="error" role="alert">{exportError}</p>}
      </section>
      <section className="card stack" aria-label="Badges">
        <h2>Badges</h2>
        <ul className="badges">{g?.badges.map((b) => <li key={b.id} className={b.earned ? "on" : ""}><span className="ic"><Icon name="trophy" size={18} /></span><strong>{b.name}</strong><small>{b.text}</small></li>)}</ul>
      </section>
      <button className="btn" onClick={() => logout.mutate(undefined, { onSettled: () => nav("/welcome", { replace: true }) })}><Icon name="logout" size={20} />Log out</button>
    </div>
  );
}
