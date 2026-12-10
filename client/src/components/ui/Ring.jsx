let n = 0;
// Circular progress with a gradient stroke. value is 0..1.
export default function Ring({ value = 0, size = 84, stroke = 8, label, sub }) {
  const id = `rg${(n = (n + 1) % 1e6)}`;
  const r = (size - stroke) / 2, C = 2 * Math.PI * r;
  return (
    <div className="pring" style={{ width: size, height: size }} role="img" aria-label={`${Math.round(value * 100)} percent done`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb03d" /><stop offset=".55" stopColor="#ff6a3d" /><stop offset="1" stopColor="#ff3d77" /></linearGradient></defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth={stroke} />
        <circle className="pring-arc" cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`url(#${id})`} strokeWidth={stroke} strokeLinecap="round"
          strokeDasharray={C} strokeDashoffset={C * (1 - Math.min(1, Math.max(0, value)))} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <span className="pring-label"><b>{label}</b>{sub && <small>{sub}</small>}</span>
    </div>
  );
}
