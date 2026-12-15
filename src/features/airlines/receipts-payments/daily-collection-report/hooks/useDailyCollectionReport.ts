import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { dailyCollectionReportApi } from "../api/dailyCollectionReportApi";
import { defaultFilters } from "../constants/dailyCollectionReportConstants";
import type { DailyCollectionReportFilters, DailyCollectionReportRow } from "../types/dailyCollectionReport.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function useDailyCollectionReport() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const report = useReportScreen<DailyCollectionReportFilters, DailyCollectionReportRow>({ module: AIRLINES_API_MODULE, defaultFilters, request: dailyCollectionReportApi.list });
  return { report, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading }, employees: { options: employees.data ?? [], loading: employees.isLoading } } };
}
