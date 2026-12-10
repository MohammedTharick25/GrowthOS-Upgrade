import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { RouterProvider } from "react-router-dom";
import { store } from "@/app/store";
import { queryClient, persistOptions } from "@/app/queryClient";
import { router } from "@/app/router";
import "@/hooks/useInstall";
import "@/styles/tokens.css";
import "@/styles/base.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PersistQueryClientProvider client={queryClient} persistOptions={persistOptions}>
        <RouterProvider router={router} />
      </PersistQueryClientProvider>
    </Provider>
  </StrictMode>
);
