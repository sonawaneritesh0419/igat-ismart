import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { shortAndExcessApi } from "../api/shortAndExcessApi";
import { prepareShortAndExcessPayload, toShortAndExcessRequest } from "../api/shortAndExcessMappers";
import { defaultValues } from "../constants/shortAndExcessConstants";
import type { ShortAndExcessFormValues, ShortAndExcessResponse } from "../types/shortAndExcess.types";
import { logShortAndExcessEvent, logShortAndExcessPayload } from "../utils/shortAndExcessEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useShortAndExcess() {
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const costCentres = useLookup("cost-centres", ENDPOINTS.costCentres);
  const entry = useEntryForm<ShortAndExcessFormValues, ShortAndExcessResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Short and excess",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logShortAndExcessEvent("Submit", shortAndExcessApi.save(toShortAndExcessRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logShortAndExcessPayload(prepareShortAndExcessPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { accounts, costCentres: { options: costCentres.data ?? [], loading: costCentres.isLoading } } };
}
