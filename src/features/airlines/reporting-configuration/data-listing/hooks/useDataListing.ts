import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { dataListingApi } from "../api/dataListingApi";
import { defaultFilters } from "../constants/dataListingConstants";
import type { DataListingFilters, DataListingRow } from "../types/dataListing.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function useDataListing() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const report = useReportScreen<DataListingFilters, DataListingRow>({ module: AIRLINES_API_MODULE, defaultFilters, request: dataListingApi.list });
  return { report, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading }, airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
