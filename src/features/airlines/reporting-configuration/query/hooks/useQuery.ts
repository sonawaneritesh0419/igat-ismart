import { useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { queryApi } from "../api/queryApi";
import { defaultFilters } from "../constants/queryConstants";
import type { QueryFilters, QueryRow } from "../types/query.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function useQuery() {
  const report = useReportScreen<QueryFilters, QueryRow>({ module: AIRLINES_API_MODULE, defaultFilters, request: queryApi.list });
  return { report };
}
