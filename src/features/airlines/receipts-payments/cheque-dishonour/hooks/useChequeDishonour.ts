import { ENDPOINTS } from "@/shared/api";
import { fillFormValues, useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chequeDishonourApi } from "../api/chequeDishonourApi";
import { toChequeDishonourRequest } from "../api/chequeDishonourMappers";
import { defaultValues } from "../constants/chequeDishonourConstants";
import type { ChequeDishonourDetails, ChequeDishonourFormValues, ChequeDishonourResponse } from "../types/chequeDishonour.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useChequeDishonour() {
  const banks = useLookup("banks", ENDPOINTS.banks);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<ChequeDishonourFormValues, ChequeDishonourResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Cheque dishonour",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => chequeDishonourApi.save(toChequeDishonourRequest(values)),
    // Get details: chequeNumber pathvun baki mahiti server kadun
    detailsRequest: (values) => chequeDishonourApi.details(cleanParams({ chequeNumber: values.chequeNumber })),
    onDetails: (data, form) => {
      const details = data as ChequeDishonourDetails | null;
      fillFormValues(form, details?.values);
    },
  });
  return { entry, lookups: { banks: { options: banks.data ?? [], loading: banks.isLoading }, agents } };
}
