import { QueryClient } from "@tanstack/react-query";
import { createSyncStoragePersister } from "@tanstack/query-sync-storage-persister";
const DAY = 24 * 60 * 60 * 1000;
export const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, gcTime: DAY, retry: 1, refetchOnWindowFocus: false } },
});
export const CACHE_KEY = "gos-cache";
export const persister = createSyncStoragePersister({ storage: window.localStorage, key: CACHE_KEY });
export const persistOptions = { persister, maxAge: DAY, buster: "v1", dehydrateOptions: { shouldDehydrateQuery: (q) => q.state.status === "success" } };
