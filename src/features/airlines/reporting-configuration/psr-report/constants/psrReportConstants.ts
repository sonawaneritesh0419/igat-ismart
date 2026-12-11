import { pageMetaFromRoute } from "@/shared/components/common";
import type { PsrReportFilters } from "../types/psrReport.types";

export const ROUTE_ID = "airlines.psr-report";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Dropdown options (Proposed: backend kadun khari list yeil)
export const PSR_TYPE_OPTIONS = [
  { value: "MANUAL", label: "Manual" },
  { value: "AUTOMATED", label: "Automated" },
  { value: "E_TICKET", label: "E-ticket" },
];

export const defaultFilters: PsrReportFilters = {
  airline: "",
  dateFrom: "",
  dateTo: "",
  station: "",
  psrType: "",
};
