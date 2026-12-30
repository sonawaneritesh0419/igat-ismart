import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { dailyCollectionReportApi } from "../api/dailyCollectionReportApi";
import { prepareDailyCollectionReportPayload } from "../api/dailyCollectionReportMappers";
import { defaultFilters } from "../constants/dailyCollectionReportConstants";
import type { DailyCollectionReportFilters, DailyCollectionReportRow } from "../types/dailyCollectionReport.types";
import { logDailyCollectionReportEvent, logDailyCollectionReportPayload } from "../utils/dailyCollectionReportEvents";

// Report hook: on Show the server returns the result page by page.
export function useDailyCollectionReport() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const report = useReportScreen<DailyCollectionReportFilters, DailyCollectionReportRow>({
    module: AIRLINES_API_MODULE,
    defaultFilters,
    request: (params) => {
      const payload = prepareDailyCollectionReportPayload(params);
      logDailyCollectionReportPayload(payload);
      return logDailyCollectionReportEvent("Show", dailyCollectionReportApi.list(payload.data as typeof params));
    },
  });
  return {
    report,
    lookups: {
      locations: { options: locations.data ?? [], loading: locations.isLoading },
      employees: { options: employees.data ?? [], loading: employees.isLoading },
    },
  };
}
