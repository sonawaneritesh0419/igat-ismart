import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { PisSummaryFilters } from "../types/pisSummary.types";

export const ROUTE_ID = "airlines.pis-summary";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Select report type (old screen: Cash balance detail selected)
export const REPORT_TYPE_OPTIONS = [
  { value: "CASH_BALANCE_DETAIL", label: "Cash balance detail" },
  { value: "BANK_BALANCE_DETAIL", label: "Bank balance detail" },
];

export const defaultFilters: PisSummaryFilters = {
  dateFrom: todayApiDate(),
  dateTo: todayApiDate(),
  location: "",
  allLocations: false,
  reportType: "CASH_BALANCE_DETAIL",
};
