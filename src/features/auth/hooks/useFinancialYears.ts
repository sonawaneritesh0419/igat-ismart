import { useQuery } from "@tanstack/react-query";
import { apiClient, ENDPOINTS } from "@/shared/api";
import type { FinancialYear } from "@/shared/types";

// Financial Year dropdown for the Login page. Data is cached using TanStack Query.

export function useFinancialYears() {
  return useQuery({
    queryKey: ["lookups", "financial-years"],
    queryFn: async () => {
      const response = await apiClient.get<FinancialYear[]>(ENDPOINTS.financialYears, {
        silent: true,
      });
      return response.data ?? [];
    },
  });
}
