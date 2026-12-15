import { useReportScreen } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { queryApi } from "../api/queryApi";
import { defaultFilters } from "../constants/queryConstants";
import type { QueryFilters, QueryRow } from "../types/query.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function useQuery() {
  const report = useReportScreen<QueryFilters, QueryRow>({ module: CARGO_API_MODULE, defaultFilters, request: queryApi.list });
  return { report };
}
