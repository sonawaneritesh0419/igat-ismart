import { pageMetaFromRoute } from "@/shared/components/common";
import type { ReprintFilters } from "../types/reprint.types";

export const ROUTE_ID = "airlines.reprint";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Dropdown options (Proposed: backend kadun khari list yeil)
export const DOCUMENT_TYPE_OPTIONS = [
  { value: "INVOICE", label: "Invoice" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "CREDIT_NOTE", label: "Credit note" },
  { value: "DEBIT_NOTE", label: "Debit note" },
  { value: "JOURNAL_VOUCHER", label: "Journal voucher" },
];
export const TYPE_OPTIONS = [
  { value: "ORIGINAL", label: "Original" },
  { value: "DUPLICATE", label: "Duplicate" },
];

export const defaultFilters: ReprintFilters = {
  documentType: "",
  documentNumber: "",
  type: "",
};
