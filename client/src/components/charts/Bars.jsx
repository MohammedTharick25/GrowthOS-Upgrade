export default function Bars({ data, label }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <svg viewBox={`0 0 ${data.length * 22} 92`} role="img" aria-label={label} className="chart">
      <defs><linearGradient id="barg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff3d77" /><stop offset=".55" stopColor="#ff6a3d" /><stop offset="1" stopColor="#ffb03d" /></linearGradient></defs>
      {data.map((d, i) => { const h = (62 * d.value) / max; return (
        <g key={d.d}><rect x={i * 22 + 3} y={70 - h} width="16" height={Math.max(h, 1.5)} rx="4" className={d.value ? "bar" : "bar-zero"}><title>{`${d.d}: ${d.value}`}</title></rect>
        <text x={i * 22 + 11} y="86" textAnchor="middle" className="tick">{d.d.slice(8)}</text></g>); })}
    </svg>
  );
}
