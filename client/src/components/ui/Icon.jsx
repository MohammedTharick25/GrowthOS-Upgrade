const P = {
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" /></>,
  habits: <><path d="m9 11 3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>,
  journey: <><path d="M4 22V4" /><path d="M4 4h13l-2.2 4L17 12H4" /></>,
  insights: <><path d="M3 3v18h18" /><path d="M18 17V9M13 17V5M8 17v-3" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  check: <path d="M20 6 9 17l-5-5" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" /></>,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9z" />,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />,
  code: <><path d="m16 18 6-6-6-6" /><path d="m8 6-6 6 6 6" /></>,
  spark: <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z" />,
  coin: <><circle cx="12" cy="12" r="9" /><path d="M14.7 9.2A3 3 0 0 0 12 8c-1.7 0-3 .9-3 2s1.3 2 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-2.7-1.2M12 6v2m0 8v2" /></>,
  home: <><path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /></>,
  trash: <><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></>,
  download: <><path d="M12 3v12m0 0-4-4m4 4 4-4" /><path d="M4 21h16" /></>,
  print: <><path d="M6 9V3h12v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M6 14h12v7H6z" /></>,
  logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></>,
  shield: <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />,
  chevL: <path d="m15 18-6-6 6-6" />,
  shuffle: <><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" /></>,
  edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" /></>,
  calendar: <><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  x: <path d="M18 6 6 18M6 6l12 12" />,
  trophy: <><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" /></>,
  book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z" /><path d="M20 17v4H6.5A2.5 2.5 0 0 1 4 18.5" /></>,
};
export const IDENTITY_ICON = { career: "code", health: "heart", confidence: "spark", finance: "coin", family: "home", discipline: "target" };

export default function Icon({ name, size = 22, className = "", strokeWidth = 2 }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{P[name]}</svg>
  );
}

const FLAME = "M12 2.2c.7 3.4 3.7 5.1 4.9 8.2 1.2 3.1-.1 6.5-2.6 8.1A5.6 5.6 0 0 1 12 21.5c-3.4 0-6.2-2.6-6.2-6 0-2.3 1.2-4 2.7-5.4.2 1.2.9 2.1 1.8 2.5C10.2 9.9 10.8 5.6 12 2.2z";
let uid = 0;
export function Flame({ size = 40, lit = true, className = "" }) {
  const id = `fl${(uid = (uid + 1) % 1e6)}`;
  return (
    <svg className={`flame-svg ${lit ? "lit" : ""} ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="0.4" y2="0">
          <stop offset="0" stopColor={lit ? "#ff3d77" : "#6b7099"} /><stop offset=".55" stopColor={lit ? "#ff6a3d" : "#7d82a8"} /><stop offset="1" stopColor={lit ? "#ffd23d" : "#9096b8"} />
        </linearGradient>
      </defs>
      <path d={FLAME} fill={`url(#${id})`} />
      {lit && <path d="M12 12.4c.4 1.5 1.9 2.2 1.9 3.9a1.9 1.9 0 0 1-3.8 0c0-1.2.8-1.9 1.2-2.8.3-.4.6-.7.7-1.1z" fill="#fff6d6" opacity=".92" />}
    </svg>
  );
}

let lid = 0;
export function Logo({ size = 32 }) {
  const id = `lg${(lid = (lid + 1) % 1e6)}`;
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb03d" /><stop offset=".5" stopColor="#ff6a3d" /><stop offset="1" stopColor="#ff3d77" /></linearGradient></defs>
      <rect width="32" height="32" rx="10" fill={`url(#${id})`} />
      <g transform="translate(4.5 4) scale(1.0)"><path d={FLAME} fill="#1b0b04" transform="scale(1.04)" /></g>
    </svg>
  );
}
