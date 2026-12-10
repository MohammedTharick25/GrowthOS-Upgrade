const S = 14, G = 3;
export default function Heatmap({ days }) {
  const off = (new Date(`${days[0].d}T00:00:00Z`).getUTCDay() + 6) % 7;
  const cells = [...Array(off).fill(null), ...days];
  const cols = Math.ceil(cells.length / 7);
  return (
    <svg viewBox={`0 0 ${cols * (S + G)} ${7 * (S + G)}`} role="img" aria-label="Activity over the last 16 weeks, darker means more done" className="chart heat" preserveAspectRatio="xMinYMid meet">
      {cells.map((c, i) => c && <rect key={c.d} x={Math.floor(i / 7) * (S + G)} y={(i % 7) * (S + G)} width={S} height={S} rx="3" className={`h h${c.level}`}><title>{c.d}</title></rect>)}
    </svg>
  );
}
