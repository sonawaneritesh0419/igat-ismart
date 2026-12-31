import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { psrReportApi } from "../api/psrReportApi";
import { preparePsrReportPayload } from "../api/psrReportMappers";
import { defaultFilters } from "../constants/psrReportConstants";
import type { PsrReportFilters, PsrReportRow } from "../types/psrReport.types";
import { logPsrReportEvent, logPsrReportPayload } from "../utils/psrReportEvents";

// Report hook: on Show the server returns the result page by page.
export function usePsrReport() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const report = useReportScreen<PsrReportFilters, PsrReportRow>({
    module: AIRLINES_API_MODULE,
    defaultFilters,
    request: (params) => {
      const payload = preparePsrReportPayload(params);
      logPsrReportPayload(payload);
      return logPsrReportEvent("Show", psrReportApi.list(payload.data as typeof params));
    },
  });
  return { report, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
