import { ENDPOINTS } from "@/shared/api";
import { useLookup, useReportScreen } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { awbReportApi } from "../api/awbReportApi";
import { defaultFilters } from "../constants/awbReportConstants";
import type { AwbReportFilters, AwbReportRow } from "../types/awbReport.types";

// Report hook (doc section 9): Show dabla ki server kadun page-wise result.
export function useAwbReport() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const report = useReportScreen<AwbReportFilters, AwbReportRow>({ module: CARGO_API_MODULE, defaultFilters, request: awbReportApi.list });
  return { report, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
