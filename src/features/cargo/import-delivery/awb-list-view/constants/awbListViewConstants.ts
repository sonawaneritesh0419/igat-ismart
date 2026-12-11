import { pageMetaFromRoute } from "@/shared/components/common";
import type { AwbListViewFilters } from "../types/awbListView.types";

export const ROUTE_ID = "cargo.awb-list-view";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Dropdown options (Proposed: backend kadun khari list yeil)
export const SEARCH_OPTION_OPTIONS = [
  { value: "AWB_NUMBER", label: "AWB number" },
  { value: "AGENT", label: "Agent" },
  { value: "AIRLINE", label: "Airline" },
];

export const defaultFilters: AwbListViewFilters = {
  dateFrom: "",
  dateTo: "",
  searchOption: "",
  awbNumber: "",
};
