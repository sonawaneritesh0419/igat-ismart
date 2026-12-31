import { pageMetaFromRoute } from "@/shared/components/common";
import type { SubsequentKnockOffFormValues } from "../types/subsequentKnockOff.types";

export const ROUTE_ID = "airlines.subsequent-knock-off";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Subsequent knock off [Airlines]: choose the agent and document, press Get details, tag the rows and submit.");

export const FORM_ID = "subsequent-knock-off-form";

// Adjust radio (old screen: Adjust debit with credit selected)
export const ADJUSTMENT_TYPE_OPTIONS = [
  { value: "DEBIT_WITH_CREDIT", label: "Adjust debit with credit" },
  { value: "CREDIT_WITH_DEBIT", label: "Adjust credit with debit" },
];

// Document type (old screen shows "Airline invoice [A...]"; full list to be confirmed by the client)
export const DOCUMENT_TYPE_OPTIONS = [
  { value: "AIRLINE_INVOICE", label: "Airline invoice" },
  { value: "REISSUE_INVOICE", label: "Reissue invoice" },
  { value: "CREDIT_NOTE", label: "Credit note" },
  { value: "RECEIPT", label: "Receipt" },
  { value: "JOURNAL_VOUCHER", label: "Journal voucher" },
];

export const defaultValues: SubsequentKnockOffFormValues = {
  agent: "",
  adjustmentType: "DEBIT_WITH_CREDIT",
  documentType: "AIRLINE_INVOICE",
  documentNumber: "",
};
