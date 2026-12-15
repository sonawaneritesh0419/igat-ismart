import { useState } from "react";
import { useEntryForm } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { paymentOfAgentCreditNotesApi } from "../api/paymentOfAgentCreditNotesApi";
import { toPaymentOfAgentCreditNotesRequest } from "../api/paymentOfAgentCreditNotesMappers";
import { defaultValues } from "../constants/paymentOfAgentCreditNotesConstants";
import type { PaymentOfAgentCreditNotesDetails, PaymentOfAgentCreditNotesFormValues, PaymentOfAgentCreditNotesLine, PaymentOfAgentCreditNotesResponse } from "../types/paymentOfAgentCreditNotes.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function usePaymentOfAgentCreditNotes() {
  const [rows, setRows] = useState<PaymentOfAgentCreditNotesLine[]>([]);
  const [selected, setSelected] = useState<PaymentOfAgentCreditNotesLine[]>([]);
  const entry = useEntryForm<PaymentOfAgentCreditNotesFormValues, PaymentOfAgentCreditNotesResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Payment of agent credit notes",
    saveRequest: (values) => paymentOfAgentCreditNotesApi.save(toPaymentOfAgentCreditNotesRequest(values, selected.map((row) => row.id))),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => paymentOfAgentCreditNotesApi.details(cleanParams({ sortBy: values.sortBy })),
    onDetails: (data, form) => {
      const details = data as PaymentOfAgentCreditNotesDetails | null;
      void form;
      setRows(details?.rows ?? []);
      setSelected([]);
    },
    afterSave: ({ form }) => {
      form.reset(defaultValues);
      setRows([]);
      setSelected([]);
    },
  });
  return { entry, rows, selected, setSelected };
}
