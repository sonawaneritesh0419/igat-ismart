import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { tdsCalculationApi } from "../api/tdsCalculationApi";
import { toTdsCalculationRequest } from "../api/tdsCalculationMappers";
import { defaultValues } from "../constants/tdsCalculationConstants";
import type { TdsCalculationFormValues, TdsCalculationResponse } from "../types/tdsCalculation.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useTdsCalculation() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<TdsCalculationFormValues, TdsCalculationResponse>({
    defaultValues,
    documentLabel: "TDS calculation",
    saveRequest: (values) => tdsCalculationApi.save(toTdsCalculationRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
