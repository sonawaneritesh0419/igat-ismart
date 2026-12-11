import { useQuery } from "@tanstack/react-query";
import { apiClient, ENDPOINTS } from "@/shared/api";
import { fillPathParams } from "@/shared/utils";

export type DashboardScope = { financialYear?: string | null; location?: string | null };


// A single Home card / chart : Each widget has a separate API call, so
// each has its own skeleton, Retry, and "no data" state. Refetches when the financial year / location changes.
export function useDashboardWidget<T>(key: string, scope: DashboardScope) {
  return useQuery({
    queryKey: ["dashboard", key, scope.financialYear ?? "", scope.location ?? ""],
    queryFn: async ({ signal }) => {
      const response = await apiClient.get<T | null>(fillPathParams(ENDPOINTS.dashboardWidget, { key }), {
        params: { financialYear: scope.financialYear ?? undefined, location: scope.location ?? undefined },
        silent: true,
        signal,
      });
      return response.data ?? null;
    },
  });
}
