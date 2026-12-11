import { pageMetaFromRoute } from "@/shared/components/common";
import type { PisSummaryFilters } from "../types/pisSummary.types";

export const ROUTE_ID = "airlines.pis-summary";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Dropdown options (Proposed: backend kadun khari list yeil)
export const REPORT_TYPE_OPTIONS = [
  { value: "SUMMARY", label: "Summary" },
  { value: "DETAIL", label: "Detail" },
];

export const defaultFilters: PisSummaryFilters = {
  dateFrom: "",
  dateTo: "",
  location: "",
  reportType: "",
};
