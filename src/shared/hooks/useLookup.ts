import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiClient } from "@/shared/api";
import type { LookupOption, QueryParams } from "@/shared/types";
import { cleanParams } from "@/shared/utils";

// Dropdown / lookup list (airlines, debtors, cost centres...): TanStack Query cache karto,
// mhanun anek pages var dropdown lagech ughadto (doc section 9).
//   const airlines = useLookup("airlines", ENDPOINTS.airlines);
//   <FormField type="select" options={airlines.data ?? []} loading={airlines.isLoading} />
export function useLookup<T = LookupOption>(
  key: string,
  url: string,
  params?: QueryParams,
  options?: { enabled?: boolean },
) {
  return useQuery({
    queryKey: ["lookups", key, cleanParams(params) ?? {}],
    queryFn: async ({ signal }) => {
      const response = await apiClient.get<T[]>(url, { params: cleanParams(params), silent: true, signal });
      return response.data ?? [];
    },
    enabled: options?.enabled ?? true,
    // Search badalta juna list dakhavto (pandhra dropdown nahi)
    placeholderData: keepPreviousData,
  });
}
