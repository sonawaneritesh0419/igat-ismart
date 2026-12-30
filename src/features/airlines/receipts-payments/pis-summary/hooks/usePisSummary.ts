import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { pisSummaryApi } from "../api/pisSummaryApi";
import { preparePisSummaryPayload } from "../api/pisSummaryMappers";
import { defaultFilters } from "../constants/pisSummaryConstants";
import type { PisSummaryFilters, PisSummaryRow } from "../types/pisSummary.types";
import { logPisSummaryEvent, logPisSummaryPayload } from "../utils/pisSummaryEvents";

// Report hook: on Show the server returns the result page by page.
export function usePisSummary() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const report = useReportScreen<PisSummaryFilters, PisSummaryRow>({
    module: AIRLINES_API_MODULE,
    defaultFilters,
    request: (params) => {
      const payload = preparePisSummaryPayload(params);
      logPisSummaryPayload(payload);
      return logPisSummaryEvent("Show", pisSummaryApi.list(payload.data as typeof params));
    },
  });
  return { report, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
