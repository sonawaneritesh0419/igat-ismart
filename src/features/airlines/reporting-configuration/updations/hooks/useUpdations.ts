import { useEntryForm } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { updationsApi } from "../api/updationsApi";
import { prepareUpdationsPayload, toUpdationsRequest } from "../api/updationsMappers";
import { defaultValues } from "../constants/updationsConstants";
import type { UpdationsFormValues, UpdationsResponse } from "../types/updations.types";
import { logUpdationsEvent, logUpdationsPayload } from "../utils/updationsEvents";

// Page hook: form and save in one place. The screen has no Axios call or URL.
export function useUpdations() {
  const entry = useEntryForm<UpdationsFormValues, UpdationsResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Updations",
    saveRequest: (values) => logUpdationsEvent("Submit", updationsApi.save(toUpdationsRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logUpdationsPayload(prepareUpdationsPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry };
}
