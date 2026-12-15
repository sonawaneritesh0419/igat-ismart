import { useEntryForm } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { paidDueToCarrierApi } from "../api/paidDueToCarrierApi";
import { toPaidDueToCarrierRequest } from "../api/paidDueToCarrierMappers";
import { defaultValues } from "../constants/paidDueToCarrierConstants";
import type { PaidDueToCarrierFormValues, PaidDueToCarrierResponse } from "../types/paidDueToCarrier.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function usePaidDueToCarrier() {
  const entry = useEntryForm<PaidDueToCarrierFormValues, PaidDueToCarrierResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Paid due to carrier",
    saveRequest: (values) => paidDueToCarrierApi.save(toPaidDueToCarrierRequest(values)),
  });
  return { entry };
}
