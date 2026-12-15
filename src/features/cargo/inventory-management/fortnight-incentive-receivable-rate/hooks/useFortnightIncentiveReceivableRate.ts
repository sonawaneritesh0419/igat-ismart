import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { fortnightIncentiveReceivableRateApi } from "../api/fortnightIncentiveReceivableRateApi";
import { toFortnightIncentiveReceivableRateRequest } from "../api/fortnightIncentiveReceivableRateMappers";
import { defaultValues } from "../constants/fortnightIncentiveReceivableRateConstants";
import type { FortnightIncentiveReceivableRateFormValues, FortnightIncentiveReceivableRateResponse } from "../types/fortnightIncentiveReceivableRate.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useFortnightIncentiveReceivableRate() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<FortnightIncentiveReceivableRateFormValues, FortnightIncentiveReceivableRateResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Fortnight incentive receivable rate",
    saveRequest: (values) => fortnightIncentiveReceivableRateApi.save(toFortnightIncentiveReceivableRateRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
