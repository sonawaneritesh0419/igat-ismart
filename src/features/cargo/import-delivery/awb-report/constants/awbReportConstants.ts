import { pageMetaFromRoute } from "@/shared/components/common";
import type { AwbReportFilters } from "../types/awbReport.types";

export const ROUTE_ID = "cargo.awb-report";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Dropdown options (Proposed: backend kadun khari list yeil)
export const SEARCH_OPTION_OPTIONS = [
  { value: "AWB_NUMBER", label: "AWB number" },
  { value: "AGENT", label: "Agent" },
  { value: "AIRLINE", label: "Airline" },
];
export const DATE_BASIS_OPTIONS = [
  { value: "ISSUE_DATE", label: "Issue date" },
  { value: "MANIFEST_DATE", label: "Manifest date" },
];

export const defaultFilters: AwbReportFilters = {
  searchOption: "",
  dateFrom: "",
  dateTo: "",
  location: "",
  dateBasis: "",
};
