import { pageMetaFromRoute } from "@/shared/components/common";
import type { SubsequentKnockOffFormValues } from "../types/subsequentKnockOff.types";

export const ROUTE_ID = "airlines.subsequent-knock-off";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the details, press Get details, then submit.");

export const FORM_ID = "subsequent-knock-off-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const ADJUSTMENT_TYPE_OPTIONS = [
  { value: "CREDIT_NOTE", label: "Credit note" },
  { value: "DEBIT_NOTE", label: "Debit note" },
  { value: "RECEIPT", label: "Receipt" },
];
export const DOCUMENT_TYPE_OPTIONS = [
  { value: "INVOICE", label: "Invoice" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "CREDIT_NOTE", label: "Credit note" },
  { value: "DEBIT_NOTE", label: "Debit note" },
  { value: "JOURNAL_VOUCHER", label: "Journal voucher" },
];

export const defaultValues: SubsequentKnockOffFormValues = {
  agent: "",
  adjustmentType: "",
  documentType: "",
  documentNumber: "",
};
