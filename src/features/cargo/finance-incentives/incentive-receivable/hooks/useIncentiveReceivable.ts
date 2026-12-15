import { useState } from "react";
import { toast } from "sonner";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { CARGO_API_MODULE, useCargoApi } from "@/features/cargo/shared";
import { incentiveReceivableApi } from "../api/incentiveReceivableApi";
import { toIncentiveReceivableRequest } from "../api/incentiveReceivableMappers";
import { defaultValues } from "../constants/incentiveReceivableConstants";
import type { IncentiveReceivableDetails, IncentiveReceivableFormValues, IncentiveReceivableLine, IncentiveReceivableResponse } from "../types/incentiveReceivable.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useIncentiveReceivable() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const [rows, setRows] = useState<IncentiveReceivableLine[]>([]);
  const api = useCargoApi();
  const entry = useEntryForm<IncentiveReceivableFormValues, IncentiveReceivableResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Incentive receivable",
    saveRequest: (values) => incentiveReceivableApi.save(toIncentiveReceivableRequest(values)),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => incentiveReceivableApi.details(cleanParams({ airline: values.airline, dateType: values.dateType, fromDate: values.fromDate, toDate: values.toDate })),
    onDetails: (data, form) => {
      const details = data as IncentiveReceivableDetails | null;
      void form;
      setRows(details?.rows ?? []);
    },
    afterSave: ({ form }) => {
      form.reset(defaultValues);
      setRows([]);
    },
  });

  // Generate credit note: ya oli sathi credit notes server banavto
  const generateCreditNotes = async () => {
    const result = await api.post<{ message?: string }>("generate", incentiveReceivableApi.generateCreditNotes(toIncentiveReceivableRequest(entry.form.getValues())));
    if (result.ok) toast.success(result.data?.message ?? "Credit notes generated.");
  };
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } }, rows, generateCreditNotes, generating: api.state.generate.loading };
}
