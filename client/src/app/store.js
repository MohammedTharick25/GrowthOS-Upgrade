import { configureStore } from "@reduxjs/toolkit";
import ui from "@/store/uiSlice";
export const store = configureStore({ reducer: { ui } });
