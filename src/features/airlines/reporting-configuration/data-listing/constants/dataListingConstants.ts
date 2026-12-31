import { pageMetaFromRoute } from "@/shared/components/common";
import type { DataListingFilters } from "../types/dataListing.types";

export const ROUTE_ID = "airlines.data-listing";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Transaction type (old screen shows "Airline refund"; full list to be confirmed by the client)
export const TRANSACTION_TYPE_OPTIONS = [
  { value: "AIRLINE_REFUND", label: "Airline refund" },
  { value: "AIRLINE_SALE", label: "Airline sale" },
  { value: "AIRLINE_REISSUE", label: "Airline reissue" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "PAYMENT", label: "Payment" },
];

// "All" first in the location and airline dropdowns (as on the old screen)
export const ALL_LOCATIONS = { value: "ALL", label: "All locations" };
export const ALL_AIRLINES = { value: "ALL", label: "All" };

export const defaultFilters: DataListingFilters = {
  transactionType: "AIRLINE_REFUND",
  dateFrom: "",
  dateTo: "",
  location: ALL_LOCATIONS.value,
  creditCode1: "",
  creditCode2: "",
  creditCode3: "",
  jetstarAgent: "",
  airline: ALL_AIRLINES.value,
};
