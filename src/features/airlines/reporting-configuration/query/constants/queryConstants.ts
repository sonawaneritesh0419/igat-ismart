import { pageMetaFromRoute } from "@/shared/components/common";
import type { QueryFilters } from "../types/query.types";

export const ROUTE_ID = "airlines.query";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Dropdown options (Proposed: backend kadun khari list yeil)
export const PARAMETER_SELECTION_OPTIONS = [
  { value: "TICKET_NUMBER", label: "Ticket number" },
  { value: "PNR", label: "PNR" },
  { value: "INVOICE_NUMBER", label: "Invoice number" },
  { value: "AGENT", label: "Agent" },
];

export const defaultFilters: QueryFilters = {
  parameterSelection: "",
  document: "",
};
