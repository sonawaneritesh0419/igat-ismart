import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { psrFinalizationApi } from "../api/psrFinalizationApi";
import { preparePsrFinalizationPayload, toPsrFinalizationRequest } from "../api/psrFinalizationMappers";
import { defaultValues } from "../constants/psrFinalizationConstants";
import type { PsrFinalizationFormValues, PsrFinalizationResponse } from "../types/psrFinalization.types";
import { logPsrFinalizationEvent, logPsrFinalizationPayload } from "../utils/psrFinalizationEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function usePsrFinalization() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<PsrFinalizationFormValues, PsrFinalizationResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "PSR finalization",
    saveRequest: (values) => logPsrFinalizationEvent("Submit", psrFinalizationApi.save(toPsrFinalizationRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logPsrFinalizationPayload(preparePsrFinalizationPayload(values), response);
      form.reset(defaultValues);
    },
  });

  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
