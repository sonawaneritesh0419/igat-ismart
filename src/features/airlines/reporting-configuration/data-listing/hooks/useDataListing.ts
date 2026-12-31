import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { dataListingApi } from "../api/dataListingApi";
import { prepareDataListingPayload } from "../api/dataListingMappers";
import { defaultFilters } from "../constants/dataListingConstants";
import type { DataListingFilters, DataListingRow } from "../types/dataListing.types";
import { logDataListingEvent, logDataListingPayload } from "../utils/dataListingEvents";

// Report hook: on Show the server returns the result page by page.
export function useDataListing() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const debtors = useLookup("debtors", ENDPOINTS.debtors);
  const agents = useLookup("agents", ENDPOINTS.agents);
  const report = useReportScreen<DataListingFilters, DataListingRow>({
    module: AIRLINES_API_MODULE,
    defaultFilters,
    request: (params) => {
      const payload = prepareDataListingPayload(params);
      logDataListingPayload(payload);
      return logDataListingEvent("Show", dataListingApi.list(payload.data as typeof params));
    },
  });
  return {
    report,
    lookups: {
      locations: { options: locations.data ?? [], loading: locations.isLoading },
      airlines: { options: airlines.data ?? [], loading: airlines.isLoading },
      debtors: { options: debtors.data ?? [], loading: debtors.isLoading },
      agents: { options: agents.data ?? [], loading: agents.isLoading },
    },
  };
}
