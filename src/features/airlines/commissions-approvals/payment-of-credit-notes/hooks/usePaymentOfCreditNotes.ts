import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { paymentOfCreditNotesApi } from "../api/paymentOfCreditNotesApi";
import { preparePaymentOfCreditNotesPayload, toPaymentOfCreditNotesRequest } from "../api/paymentOfCreditNotesMappers";
import { defaultValues } from "../constants/paymentOfCreditNotesConstants";
import type { PaymentOfCreditNotesDetails, PaymentOfCreditNotesFormValues, PaymentOfCreditNotesLine, PaymentOfCreditNotesResponse } from "../types/paymentOfCreditNotes.types";
import { logPaymentOfCreditNotesEvent, logPaymentOfCreditNotesPayload } from "../utils/paymentOfCreditNotesEvents";

// Page hook: form, lookups, Get details and save in one place. The screen has no Axios call or URL.
export function usePaymentOfCreditNotes() {
  const banks = useLookup("banks", ENDPOINTS.banks);
  const [rows, setRows] = useState<PaymentOfCreditNotesLine[]>([]);
  const [selected, setSelected] = useState<PaymentOfCreditNotesLine[]>([]);
  const selectedIds = selected.map((row) => row.id);
  const entry = useEntryForm<PaymentOfCreditNotesFormValues, PaymentOfCreditNotesResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Payment of credit notes",
    saveRequest: (values) => logPaymentOfCreditNotesEvent("Submit", paymentOfCreditNotesApi.save(toPaymentOfCreditNotesRequest(values, selectedIds))),
    // Get details: send the filters, the server returns the rows
    detailsRequest: (values) => logPaymentOfCreditNotesEvent("Get details", paymentOfCreditNotesApi.details(cleanParams({ sortBy: values.sortBy }))),
    onDetails: (data) => {
      setRows((data as PaymentOfCreditNotesDetails | null)?.rows ?? []);
      setSelected([]);
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logPaymentOfCreditNotesPayload(preparePaymentOfCreditNotesPayload(values, selectedIds), response);
      form.reset(defaultValues);
      setRows([]);
      setSelected([]);
    },
  });

  // Cancel also clears the rows from Get details
  const cancel = () => {
    entry.cancel();
      setRows([]);
      setSelected([]);
  };

  return { entry, lookups: { banks: { options: banks.data ?? [], loading: banks.isLoading } }, rows, selected, setSelected, cancel };
}
