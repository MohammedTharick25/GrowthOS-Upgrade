import { createSlice } from "@reduxjs/toolkit";
const saved = (() => { try { return localStorage.getItem("gos-theme") || "system"; } catch { return "system"; } })();
const slice = createSlice({
  name: "ui",
  initialState: { theme: saved, celebration: null },
  reducers: {
    setTheme: (s, a) => { s.theme = a.payload; },
    celebrate: (s, a) => { s.celebration = a.payload; },
    dismissCelebration: (s) => { s.celebration = null; },
  },
});
export const { setTheme, celebrate, dismissCelebration } = slice.actions;
export default slice.reducer;
