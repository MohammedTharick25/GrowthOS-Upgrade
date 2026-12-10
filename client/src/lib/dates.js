// dateKeys are "YYYY-MM-DD" strings from the server, already in the user's timezone. Format them as UTC so the day never shifts.
const f = (opts) => new Intl.DateTimeFormat(undefined, { timeZone: "UTC", ...opts });
const at = (k) => new Date(`${k}T00:00:00Z`);
export const longDay = (k) => f({ weekday: "long", day: "numeric", month: "long" }).format(at(k));
export const shortDay = (k) => f({ weekday: "short", day: "numeric", month: "short" }).format(at(k));
export const dayMonth = (k) => f({ day: "numeric", month: "short" }).format(at(k));
export const weekdayName = (k) => f({ weekday: "long" }).format(at(k));
export const dayNum = (k) => Number(k.slice(8));
const add = (k, n) => { const d = at(k); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const dayLabel = (k, today) => (!today ? shortDay(k) : k === today ? "Today" : k === add(today, -1) ? "Yesterday" : shortDay(k));
export const minutesText = (m) => (m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? ` ${m % 60}m` : ""}` : `${m}m`);
