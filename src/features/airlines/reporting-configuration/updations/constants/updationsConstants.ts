import { pageMetaFromRoute } from "@/shared/components/common";
import type { UpdationsFormValues } from "../types/updations.types";

export const ROUTE_ID = "airlines.updations";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit.");

export const FORM_ID = "updations-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const MODULE_NAME_OPTIONS = [
  { value: "AIRLINES", label: "Airlines" },
  { value: "CARGO", label: "Cargo" },
  { value: "CAB_SERVICE", label: "Cab service" },
  { value: "MASTERS", label: "Masters" },
];
export const DOCUMENT_TYPE_OPTIONS = [
  { value: "INVOICE", label: "Invoice" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "CREDIT_NOTE", label: "Credit note" },
  { value: "DEBIT_NOTE", label: "Debit note" },
  { value: "JOURNAL_VOUCHER", label: "Journal voucher" },
];

export const defaultValues: UpdationsFormValues = {
  moduleName: "",
  description: "",
  documentType: "",
  documentNumber: "",
};
