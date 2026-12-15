import { ENDPOINTS } from "@/shared/api";
import { fillFormValues, useEntryForm, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { refundCreditNoteApi } from "../api/refundCreditNoteApi";
import { toRefundCreditNoteRequest } from "../api/refundCreditNoteMappers";
import { defaultValues } from "../constants/refundCreditNoteConstants";
import type { RefundCreditNoteDetails, RefundCreditNoteFormValues, RefundCreditNoteResponse } from "../types/refundCreditNote.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useRefundCreditNote() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<RefundCreditNoteFormValues, RefundCreditNoteResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Refund / credit note",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => refundCreditNoteApi.save(toRefundCreditNoteRequest(values)),
    // Get details: ticketNumber pathvun baki mahiti server kadun
    detailsRequest: (values) => refundCreditNoteApi.details(cleanParams({ ticketNumber: values.ticketNumber })),
    onDetails: (data, form) => {
      const details = data as RefundCreditNoteDetails | null;
      fillFormValues(form, details?.values);
      if (details?.rows) fillFormValues(form, { lines: details.rows });
    },
  });
  return { entry, lookups: { agents } };
}
