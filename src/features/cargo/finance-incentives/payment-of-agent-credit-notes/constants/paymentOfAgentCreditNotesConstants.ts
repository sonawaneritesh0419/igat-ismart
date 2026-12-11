import { pageMetaFromRoute } from "@/shared/components/common";
import type { PaymentOfAgentCreditNotesFormValues } from "../types/paymentOfAgentCreditNotes.types";

export const ROUTE_ID = "cargo.payment-of-agent-credit-notes";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the details, press Get details, then submit.");

export const FORM_ID = "payment-of-agent-credit-notes-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const SORT_BY_OPTIONS = [
  { value: "DATE", label: "Date" },
  { value: "AGENT", label: "Agent" },
  { value: "AMOUNT", label: "Amount" },
];

export const defaultValues: PaymentOfAgentCreditNotesFormValues = {
  sortBy: "",
};
