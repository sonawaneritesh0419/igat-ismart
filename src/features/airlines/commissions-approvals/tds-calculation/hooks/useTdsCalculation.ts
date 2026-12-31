import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { tdsCalculationApi } from "../api/tdsCalculationApi";
import { prepareTdsCalculationPayload, toTdsCalculationRequest } from "../api/tdsCalculationMappers";
import { defaultValues } from "../constants/tdsCalculationConstants";
import type { TdsCalculationFormValues, TdsCalculationResponse } from "../types/tdsCalculation.types";
import { logTdsCalculationEvent, logTdsCalculationPayload } from "../utils/tdsCalculationEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useTdsCalculation() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<TdsCalculationFormValues, TdsCalculationResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "TDS calculation",
    saveRequest: (values) => logTdsCalculationEvent("Submit", tdsCalculationApi.save(toTdsCalculationRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logTdsCalculationPayload(prepareTdsCalculationPayload(values), response);
      form.reset(defaultValues);
    },
  });

  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
