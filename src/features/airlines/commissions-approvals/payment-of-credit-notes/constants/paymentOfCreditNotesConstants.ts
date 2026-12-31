import { pageMetaFromRoute } from "@/shared/components/common";
import type { PaymentOfCreditNotesFormValues } from "../types/paymentOfCreditNotes.types";

export const ROUTE_ID = "airlines.payment-of-credit-notes";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the sort order, press Get detail, tag the credit notes, choose the bank account and submit.");

export const FORM_ID = "payment-of-credit-notes-form";

// Sort on (old screen: Agent name selected; full list to be confirmed by the client)
export const SORT_BY_OPTIONS = [
  { value: "AGENT_NAME", label: "Agent name" },
  { value: "AIRLINE", label: "Airline" },
  { value: "CREDIT_NOTE_DATE", label: "Cr. note date" },
  { value: "TOTAL_AMOUNT", label: "Total amount" },
];

export const defaultValues: PaymentOfCreditNotesFormValues = {
  sortBy: "AGENT_NAME",
  bankAccount: "",
};
