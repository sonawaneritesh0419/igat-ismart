import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { paymentOfCreditNotesApi } from "../api/paymentOfCreditNotesApi";
import { toPaymentOfCreditNotesRequest } from "../api/paymentOfCreditNotesMappers";
import { defaultValues } from "../constants/paymentOfCreditNotesConstants";
import type { PaymentOfCreditNotesDetails, PaymentOfCreditNotesFormValues, PaymentOfCreditNotesLine, PaymentOfCreditNotesResponse } from "../types/paymentOfCreditNotes.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function usePaymentOfCreditNotes() {
  const banks = useLookup("banks", ENDPOINTS.banks);
  const [rows, setRows] = useState<PaymentOfCreditNotesLine[]>([]);
  const [selected, setSelected] = useState<PaymentOfCreditNotesLine[]>([]);
  const entry = useEntryForm<PaymentOfCreditNotesFormValues, PaymentOfCreditNotesResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Payment of credit notes",
    saveRequest: (values) => paymentOfCreditNotesApi.save(toPaymentOfCreditNotesRequest(values, selected.map((row) => row.id))),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => paymentOfCreditNotesApi.details(cleanParams({ sortBy: values.sortBy, bankAccount: values.bankAccount })),
    onDetails: (data, form) => {
      const details = data as PaymentOfCreditNotesDetails | null;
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
  return { entry, lookups: { banks: { options: banks.data ?? [], loading: banks.isLoading } }, rows, selected, setSelected };
}
