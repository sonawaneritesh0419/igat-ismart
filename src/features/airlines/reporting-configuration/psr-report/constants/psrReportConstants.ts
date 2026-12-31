import { pageMetaFromRoute } from "@/shared/components/common";
import type { PsrReportFilters } from "../types/psrReport.types";

export const ROUTE_ID = "airlines.psr-report";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// "All" first in the location dropdown (as on the old screen)
export const ALL_LOCATIONS = { value: "ALL", label: "All" };

// Station dropdowns (old screen shows "LKW" and "MU All India"; real lists to be confirmed by the client)
export const STATION_OPTIONS = [
  { value: "LKW", label: "LKW" },
  { value: "BOM", label: "BOM" },
  { value: "DEL", label: "DEL" },
];
export const STATION_GROUP_OPTIONS = [{ value: "MU_ALL_INDIA", label: "MU All India" }];

// PSR type (old screen: Sale)
export const PSR_TYPE_OPTIONS = [
  { value: "SALE", label: "Sale" },
  { value: "REFUND", label: "Refund" },
];

export const defaultFilters: PsrReportFilters = {
  airline: "",
  dateFrom: "",
  dateTo: "",
  location: ALL_LOCATIONS.value,
  station: "",
  stationGroup: "",
  psrType: "SALE",
};
