import { useEntryForm } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { parametricSetupApi } from "../api/parametricSetupApi";
import { prepareParametricSetupPayload, toParametricSetupRequest } from "../api/parametricSetupMappers";
import { defaultValues } from "../constants/parametricSetupConstants";
import type { ParametricSetupFormValues, ParametricSetupResponse } from "../types/parametricSetup.types";
import { logParametricSetupEvent, logParametricSetupPayload } from "../utils/parametricSetupEvents";

// Page hook: form and save in one place. The screen has no Axios call or URL.
export function useParametricSetup() {
  const entry = useEntryForm<ParametricSetupFormValues, ParametricSetupResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Parametric setup",
    saveRequest: (values) => logParametricSetupEvent("Submit", parametricSetupApi.save(toParametricSetupRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logParametricSetupPayload(prepareParametricSetupPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry };
}
