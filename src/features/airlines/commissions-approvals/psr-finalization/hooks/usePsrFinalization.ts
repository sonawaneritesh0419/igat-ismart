import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { psrFinalizationApi } from "../api/psrFinalizationApi";
import { toPsrFinalizationRequest } from "../api/psrFinalizationMappers";
import { defaultValues } from "../constants/psrFinalizationConstants";
import type { PsrFinalizationFormValues, PsrFinalizationResponse } from "../types/psrFinalization.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function usePsrFinalization() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<PsrFinalizationFormValues, PsrFinalizationResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "PSR finalization",
    saveRequest: (values) => psrFinalizationApi.save(toPsrFinalizationRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
