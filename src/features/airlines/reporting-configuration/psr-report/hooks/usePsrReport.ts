import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { psrReportApi } from "../api/psrReportApi";
import { defaultFilters } from "../constants/psrReportConstants";
import type { PsrReportFilters, PsrReportRow } from "../types/psrReport.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function usePsrReport() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const report = useReportScreen<PsrReportFilters, PsrReportRow>({ defaultFilters, request: psrReportApi.list });
  return { report, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
