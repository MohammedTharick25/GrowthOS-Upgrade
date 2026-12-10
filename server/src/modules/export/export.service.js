import ExcelJS from "exceljs";
import * as repo from "./export.repository.js";
export const sheets = async (user) => {
  const d = await repo.loadAll(user._id);
  const habit = Object.fromEntries(d.habits.map((h) => [String(h._id), h]));
  return {
    plans: { name: "Daily plans", columns: ["Date", "Priority 1", "Done", "Priority 2", "Done", "Priority 3", "Done", "Qualities"],
      rows: d.plans.map((p) => [p.dateKey, ...[0, 1, 2].flatMap((i) => [p.priorities[i]?.text || "", p.priorities[i]?.done ? "yes" : "no"]), p.qualities.join("; ")]) },
    checkins: { name: "Habit check-ins", columns: ["Date", "Habit", "Area"], rows: d.checkins.map((c) => [c.dateKey, habit[String(c.habitId)]?.title || "(removed habit)", habit[String(c.habitId)]?.identityKey || ""]) },
    reviews: { name: "Evening reviews", columns: ["Date", "Career", "Health", "Self-respect", "Relationships", "Discipline", "Tomorrow", "Values moment", "Mood", "Energy"],
      rows: d.reviews.map((r) => [r.dateKey, r.answers?.career, r.answers?.health, r.answers?.selfRespect, r.answers?.relationships, r.answers?.discipline, r.answers?.tomorrow, r.valuesMoment, r.mood, r.energy]) },
    study: { name: "Study sessions", columns: ["Date", "Minutes", "Topic", "Learned"], rows: d.study.map((s) => [s.dateKey, s.minutes, s.topic, s.learned]) },
    moments: { name: "Moments", columns: ["Date", "Kind", "What happened"], rows: d.moments.map((m) => [m.dateKey, m.kind, m.text]) },
    money: { name: "Money", columns: ["Date", "Type", "Amount", "Category"], rows: d.money.map((m) => [m.dateKey, m.type, m.amount, m.category]) },
  };
};
// Cells that start with = + - @ could run as formulas when opened in a spreadsheet, so they are prefixed.
const cell = (v) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "\u0027" + s;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, "\"\"")}"` : s;
};
export const toCsv = ({ columns, rows }) => [columns, ...rows].map((r) => r.map(cell).join(",")).join("\r\n");
export const writeXlsx = async (all, stream) => {
  const wb = new ExcelJS.Workbook();
  for (const { name, columns, rows } of Object.values(all)) {
    const ws = wb.addWorksheet(name);
    ws.addRow(columns).font = { bold: true };
    rows.forEach((r) => ws.addRow(r.map((v) => v ?? "")));
    ws.columns.forEach((c) => { c.width = 20; });
  }
  await wb.xlsx.write(stream);
};
