import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { NavLink, Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useMe } from "@/features/auth/hooks";
import { useCelebrations, useSummary } from "@/features/gamification/hooks";
import Icon, { Flame, Logo } from "@/components/ui/Icon";
import { useOnline } from "@/hooks/useOnline";
import Celebration from "@/components/feedback/Celebration";

const TABS = [["/", "Today", "target"], ["/habits", "Habits", "habits"], ["/journey", "Journey", "journey"], ["/insights", "Insights", "insights"], ["/profile", "Profile", "user"]];

export function ThemeSync() {
  const theme = useSelector((s) => s.ui.theme);
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => { document.documentElement.dataset.theme = theme === "dark" || (theme === "system" && mq.matches) ? "dark" : "light"; };
    try { localStorage.setItem("gos-theme", theme); } catch { /* private mode */ }
    apply(); mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
  return null;
}

export default function AppLayout() {
  const { pathname } = useLocation();
  const calm = useReducedMotion();
  const { data: me, isPending } = useMe();
  useCelebrations();
  const { data: g } = useSummary();
  const online = useOnline();
  if (isPending) return <div className="splash" aria-busy="true"><div className="skeleton" /></div>;
  if (!me) return <Navigate to="/welcome" replace />;
  return (
    <div className="shell">
      <ThemeSync /><Celebration />
      {!online && <p className="offline" role="status">You are offline. Changes will sync when you reconnect.</p>}
      <nav className="tabs" aria-label="Main">
        <NavLink to="/" className="brand" aria-label="GrowthOS home"><Logo size={34} /><span className="logo-word">GrowthOS</span></NavLink>
        {TABS.map(([to, label, icon]) => (
          <NavLink key={to} to={to} end={to === "/"} className="tab"><span className="tab-ic"><Icon name={icon} size={20} /></span><span className="tab-label">{label}</span></NavLink>
        ))}
        <div className="side-streak" aria-hidden="true">
          <div className="ss-top"><Flame size={30} lit={(g?.streak?.current || 0) > 0} /><b>{g?.streak?.current || 0}</b></div>
          <span>day streak{g?.level ? ` · ${g.level.name}` : ""}</span>
        </div>
      </nav>
      <main><motion.div key={pathname} initial={calm ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: "easeOut" }}><Outlet /></motion.div></main>
    </div>
  );
}
