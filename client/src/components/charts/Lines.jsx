const path = (vals, w) => vals.map((v, i) => (v == null ? null : `${i * w + w / 2},${70 - (v - 1) * 15}`)).reduce((acc, p) => { if (p == null) acc.push(null); else if (acc.at(-1) == null) acc.push(`M${p}`); else acc.push(`L${p}`); return acc; }, []).filter(Boolean).join(" ");
export default function Lines({ data }) {
  const w = 22;
  return (
    <svg viewBox={`0 0 ${data.length * w} 92`} role="img" aria-label="Mood and energy from 1 to 5 over 14 days" className="chart">
      <path d={path(data.map((d) => d.mood), w)} className="line" fill="none" />
      <path d={path(data.map((d) => d.energy), w)} className="line alt" fill="none" />
      {data.map((d, i) => <text key={d.d} x={i * w + w / 2} y="86" textAnchor="middle" className="tick">{d.d.slice(8)}</text>)}
    </svg>
  );
}
