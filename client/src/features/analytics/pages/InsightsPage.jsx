import Icon from "@/components/ui/Icon";
import { Link } from "react-router-dom";
import { useOverview } from "../hooks";
import Heatmap from "@/components/charts/Heatmap";
import Radar from "@/components/charts/Radar";
import Bars from "@/components/charts/Bars";
import Lines from "@/components/charts/Lines";

const Panel = ({ title, note, children, wide }) => <section className={`card stack ${wide ? "span-2" : ""}`}><h2>{title}</h2>{children}{note && <p className="note">{note}</p>}</section>;

export default function InsightsPage() {
  const { data, isPending, isError } = useOverview();
  if (isPending) return <div className="page"><div className="skeleton" /></div>;
  if (isError) return <div className="page"><p className="error" role="alert">Could not load your insights. Pull to refresh or try again.</p></div>;
  const empty = data.activeDays === 0;
  const hasMood = data.mood.some((m) => m.mood != null);
  return (
    <div className="page wide">
      <header className="page-head">
        <h1>Insights</h1>
        <p>{empty ? "Finish a priority or habit today and your charts will start to fill in." : `${data.activeDays} active days in the last 30. ${data.studyWeek} study minutes this week.`}</p>
      </header>
      {!empty && <div className="stat-strip"><div className="stat"><b>{data.activeDays}</b><small>active days, last 30</small></div><div className="stat"><b>{data.studyWeek}</b><small>study minutes this week</small></div><div className="stat"><b>{data.actions.reduce((n, a) => n + a.value, 0)}</b><small>actions, last 14 days</small></div></div>}
      {data.insight && <p className="finding"><Icon name="spark" />{data.insight}</p>}
      <div className="insight-grid">
      <Panel wide title="Last 16 weeks" note="Each square is a day. Darker means more actions done."><Heatmap days={data.heatmap} /></Panel>
      <Panel title="Balance this week" note="Share of your habit check-ins done for each area."><Radar data={data.radar} /></Panel>
      <Panel title="Actions per day"><Bars data={data.actions} label="Priorities and habits completed per day, last 14 days" /></Panel>
      <Panel title="Study minutes per day"><Bars data={data.study} label="Study minutes per day, last 14 days" /></Panel>
      <Panel wide title="Mood and energy" note={hasMood ? "Rated 1 to 5 in your evening review." : "Save an evening review to see this chart."}>{hasMood && <><div className="legend"><span><i />Mood</span><span><i className="alt" />Energy</span></div><Lines data={data.mood} /></>}</Panel>
      </div>
      <Link to="/week" className="banner"><span className="ic"><Icon name="calendar" /></span><span>Week in review<small>A summary of your week and a focus for the next</small></span><Icon name="chevron" className="chev" /></Link>
      <Link to="/evidence" className="banner"><span className="ic"><Icon name="trophy" /></span><span>Your evidence<small>Everything you have done, in one place</small></span><Icon name="chevron" className="chev" /></Link>
      <Link to="/finance" className="banner"><span className="ic ink"><Icon name="coin" /></span><span>Money log<small>Track what you earn, spend and save</small></span><Icon name="chevron" className="chev" /></Link>
    </div>
  );
}
