import { useEntryForm } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { airlineCreationApi } from "../api/airlineCreationApi";
import { prepareAirlineCreationPayload, toAirlineCreationRequest } from "../api/airlineCreationMappers";
import { defaultValues } from "../constants/airlineCreationConstants";
import type { AirlineCreationFormValues, AirlineCreationResponse } from "../types/airlineCreation.types";
import { logAirlineCreationEvent, logAirlineCreationPayload } from "../utils/airlineCreationEvents";

// Page hook: form and save in one place. The screen has no Axios call or URL.
export function useAirlineCreation() {
  const entry = useEntryForm<AirlineCreationFormValues, AirlineCreationResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Airline creation",
    saveRequest: (values) => logAirlineCreationEvent("Submit", airlineCreationApi.save(toAirlineCreationRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logAirlineCreationPayload(prepareAirlineCreationPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry };
}
