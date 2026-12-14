import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { parametricSetupApi } from "../api/parametricSetupApi";
import { toParametricSetupRequest } from "../api/parametricSetupMappers";
import { defaultValues } from "../constants/parametricSetupConstants";
import type { ParametricSetupFormValues, ParametricSetupResponse } from "../types/parametricSetup.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useParametricSetup() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const banks = useLookup("banks", ENDPOINTS.banks);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<ParametricSetupFormValues, ParametricSetupResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Parametric setup",
    saveRequest: (values) => parametricSetupApi.save(toParametricSetupRequest(values)),
  });
  return { entry, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading }, banks: { options: banks.data ?? [], loading: banks.isLoading }, accounts } };
}
