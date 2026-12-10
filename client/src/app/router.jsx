import { createBrowserRouter } from "react-router-dom";
import AppLayout, { ThemeSync } from "@/layouts/AppLayout";
import AuthPage from "@/features/auth/pages/AuthPage";
import TodayPage from "@/features/today/TodayPage";
import HabitsPage from "@/features/habit/pages/HabitsPage";
import PlanPage from "@/features/dailyPlan/pages/PlanPage";
import ReviewPage from "@/features/review/pages/ReviewPage";
import ProfilePage from "@/features/user/ProfilePage";

const Soon = ({ title, phase }) => (
  <div className="page"><header className="page-head"><h1>{title}</h1><p>Arrives in {phase}.</p></header></div>
);
const lazyPage = (load) => async () => ({ Component: (await load()).default });
export const router = createBrowserRouter([
  { path: "/welcome", lazy: lazyPage(() => import("@/features/landing/LandingPage")) },
  { path: "/login", element: <><ThemeSync /><AuthPage /></> },
  {
    path: "/", element: <AppLayout />,
    children: [
      { index: true, element: <TodayPage /> },
      { path: "habits", element: <HabitsPage /> },
      { path: "plan", element: <PlanPage /> },
      { path: "review", element: <ReviewPage /> },
      { path: "journey", lazy: lazyPage(() => import("@/features/journey/pages/JourneyPage")) },
      { path: "finance", lazy: lazyPage(() => import("@/features/finance/pages/FinancePage")) },
      { path: "insights", lazy: lazyPage(() => import("@/features/analytics/pages/InsightsPage")) },
      { path: "notebook", lazy: lazyPage(() => import("@/features/notebook/NotebookPage")) },
      { path: "evidence", lazy: lazyPage(() => import("@/features/evidence/EvidencePage")) },
      { path: "week", lazy: lazyPage(() => import("@/features/weekly/WeeklyPage")) },
      { path: "profile", element: <ProfilePage /> },
    ],
  },
]);
