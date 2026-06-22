import { QueryClient } from '@tanstack/react-query';

/**
 * Single shared React Query client. Tuned for a mobile network: cache for a minute,
 * retry once, and don't refetch aggressively on focus.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 1,
    },
  },
});
