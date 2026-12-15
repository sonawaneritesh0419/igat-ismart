import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { pisSummaryApi } from "../api/pisSummaryApi";
import { defaultFilters } from "../constants/pisSummaryConstants";
import type { PisSummaryFilters, PisSummaryRow } from "../types/pisSummary.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function usePisSummary() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const report = useReportScreen<PisSummaryFilters, PisSummaryRow>({ module: AIRLINES_API_MODULE, defaultFilters, request: pisSummaryApi.list });
  return { report, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
