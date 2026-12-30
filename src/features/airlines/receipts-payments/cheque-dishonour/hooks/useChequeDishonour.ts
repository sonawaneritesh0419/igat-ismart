import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup, fillFormValues } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chequeDishonourApi } from "../api/chequeDishonourApi";
import { fromChequeDishonourDetails, prepareChequeDishonourPayload, toChequeDishonourRequest } from "../api/chequeDishonourMappers";
import { defaultValues } from "../constants/chequeDishonourConstants";
import type { ChequeDishonourDetails, ChequeDishonourFormValues, ChequeDishonourResponse } from "../types/chequeDishonour.types";
import { logChequeDishonourEvent, logChequeDishonourPayload } from "../utils/chequeDishonourEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useChequeDishonour() {
  const banks = useLookup("banks", ENDPOINTS.banks);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<ChequeDishonourFormValues, ChequeDishonourResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Cheque dishonour",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logChequeDishonourEvent("Submit", chequeDishonourApi.save(toChequeDishonourRequest(values))),
    // Get details: send the search fields, the server returns the rest
    detailsRequest: (values) => logChequeDishonourEvent("Get details", chequeDishonourApi.details(cleanParams({ chequeMicr: values.chequeMicr, chequeNumber: values.chequeNumber }))),
    onDetails: (data, form) => {
      fillFormValues(form, fromChequeDishonourDetails(data as ChequeDishonourDetails | null));
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logChequeDishonourPayload(prepareChequeDishonourPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { banks: { options: banks.data ?? [], loading: banks.isLoading }, agents } };
}
