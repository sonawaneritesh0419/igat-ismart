import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiClient } from "@/shared/api";
import type { LookupOption, QueryParams } from "@/shared/types";
import { cleanParams } from "@/shared/utils";
import { useDebounce } from "./useDebounce";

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

// Server search lookup (Agent, Debtor, Account): type kelyavar 300 ms thambun search.
//   const agents = useSearchLookup("agents", ENDPOINTS.agents);
//   <FormField type="lookup" options={agents.options} onSearch={agents.onSearch} loading={agents.loading} />
export function useSearchLookup(key: string, url: string, params?: QueryParams) {
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search, 300);
  const query = useLookup(key, url, { ...params, search: debounced });
  return { options: query.data ?? [], loading: query.isFetching, onSearch: setSearch };
}
