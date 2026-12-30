import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { debtorCreationApi } from "../api/debtorCreationApi";
import { prepareDebtorCreationPayload, toDebtorCreationRequest } from "../api/debtorCreationMappers";
import { defaultValues } from "../constants/debtorCreationConstants";
import type { DebtorCreationFormValues, DebtorCreationResponse } from "../types/debtorCreation.types";
import { logDebtorCreationEvent, logDebtorCreationPayload } from "../utils/debtorCreationEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useDebtorCreation() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const entry = useEntryForm<DebtorCreationFormValues, DebtorCreationResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Debtor creation",
    saveRequest: (values) => logDebtorCreationEvent("Submit", debtorCreationApi.save(toDebtorCreationRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logDebtorCreationPayload(prepareDebtorCreationPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
