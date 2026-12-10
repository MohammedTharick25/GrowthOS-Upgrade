import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { useWeek } from "./hooks";
import DaySheet from "./DaySheet";
import { longDay, dayNum } from "@/lib/dates";
import Icon, { Flame } from "@/components/ui/Icon";

const LETTERS = ["M", "T", "W", "T", "F", "S", "S"];
const STATUS = { perfect: "all priorities done", active: "counted", partial: "partly done", empty: "nothing logged" };
export default function WeekStrip() {
  const { data, isPending } = useWeek();
  const [open, setOpen] = useState(null);
  if (isPending) return <div className="skeleton" style={{ height: 150 }} />;
  if (!data) return null;
  const counted = data.days.filter((d) => d.active).length;
  return (
    <section className="card weekstrip" aria-label="Your last seven days">
      <div className="sec-head"><h2>Last 7 days</h2><Link to="/week" className="link">Week in review<Icon name="chevron" size={16} /></Link></div>
      <ol className="wd-row">
        {data.days.map((d) => (
          <li key={d.dateKey}>
            <button className="wd" data-status={d.status} data-today={d.isToday} onClick={() => setOpen(d.dateKey)}
              aria-label={`${longDay(d.dateKey)}${d.isToday ? ", today" : ""}: ${d.planned ? `${d.done} of ${d.total} priorities, ` : ""}${STATUS[d.status]}. Edit this day.`}>
              <span className="wd-l">{LETTERS[d.dow]}</span>
              <span className="wd-c" aria-hidden>{d.status === "perfect" ? <Flame size={22} /> : d.status === "active" ? <Icon name="check" size={18} strokeWidth={3} /> : null}</span>
              <span className="wd-n">{dayNum(d.dateKey)}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="note">{counted} of 7 days counted. Missed a tick? Tap the day to fix it.</p>
      <AnimatePresence>{open && <DaySheet key={open} date={open} today={data.today} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}
