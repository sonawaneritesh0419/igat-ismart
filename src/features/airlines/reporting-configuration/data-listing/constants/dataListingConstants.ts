import { pageMetaFromRoute } from "@/shared/components/common";
import type { DataListingFilters } from "../types/dataListing.types";

export const ROUTE_ID = "airlines.data-listing";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TRANSACTION_TYPE_OPTIONS = [
  { value: "SALE", label: "Sale" },
  { value: "REFUND", label: "Refund" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "PAYMENT", label: "Payment" },
];

export const defaultFilters: DataListingFilters = {
  transactionType: "",
  dateFrom: "",
  dateTo: "",
  location: "",
  creditCode: "",
  agentCode: "",
  airline: "",
};
