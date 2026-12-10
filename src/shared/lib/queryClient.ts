import { QueryClient } from "@tanstack/react-query";
import { toApiError } from "@/shared/api";

// TanStack Query client.
// Caches shared data like airlines, agents, and banks.
// Errors are already handled in apiClient, so no extra global error message is shown here.

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,  // Lookup data stays fresh for 5 minutes before being fetched again.
      refetchOnWindowFocus: false, // Do not automatically refetch data when the user returns to a money-related form.
      retry: (failureCount, error) => {
        const status = toApiError(error).status;
        if (status === 401 || status === 403 || status === 404) return false;
        return failureCount < 2;
      },
    },
    mutations: {
      retry: false,
    },
  },
});
