import { pageMetaFromRoute } from "@/shared/components/common";
import type { QueryFilters } from "../types/query.types";

export const ROUTE_ID = "airlines.query";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Parameter selection (old screen shows "Masters"; other groups to be confirmed by the client)
export const PARAMETER_SELECTION_OPTIONS = [{ value: "MASTERS", label: "Masters" }];

// Document list for each parameter (old screen: the Masters list)
export const DOCUMENT_OPTIONS: Record<string, { value: string; label: string }[]> = {
  MASTERS: [
    { value: "AIRLINE", label: "Airline" },
    { value: "DEBTOR", label: "Debtor" },
    { value: "DEAL", label: "Deal" },
    { value: "ZONE", label: "Zone" },
    { value: "LOCATION", label: "Location" },
    { value: "LATEST_DOCUMENT_NUMBER", label: "Latest document number" },
    { value: "INVENTORY", label: "Inventory" },
    { value: "ACCESS_RIGHTS", label: "Access rights" },
    { value: "STOCK_IN_HAND", label: "Stock in hand" },
    { value: "UTILIZED_STOCK", label: "Utilized stock" },
  ],
};

export const defaultFilters: QueryFilters = {
  parameterSelection: "MASTERS",
  document: "AIRLINE",
};
