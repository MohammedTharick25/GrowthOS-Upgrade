const R = 78, C = 120, pt = (i, n, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; return [C + Math.cos(a) * R * v, C + Math.sin(a) * R * v]; };
export default function Radar({ data }) {
  const n = data.length, poly = (f) => data.map((d, i) => pt(i, n, f(d)).join(",")).join(" ");
  return (
    <svg viewBox="0 0 240 240" role="img" aria-label={data.map((d) => `${d.label} ${d.value} percent`).join(", ")} className="chart radar">
      {[0.25, 0.5, 0.75, 1].map((r) => <polygon key={r} points={poly(() => r)} className="grid-ring" />)}
      <polygon points={poly((d) => d.value / 100)} className="area" />
      {data.map((d, i) => { const [x, y] = pt(i, n, 1.32); return <text key={d.key} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="tick">{d.label}</text>; })}
    </svg>
  );
}
