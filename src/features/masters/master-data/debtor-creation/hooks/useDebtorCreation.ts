import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { debtorCreationApi } from "../api/debtorCreationApi";
import { toDebtorCreationRequest } from "../api/debtorCreationMappers";
import { defaultValues } from "../constants/debtorCreationConstants";
import type { DebtorCreationFormValues, DebtorCreationResponse } from "../types/debtorCreation.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useDebtorCreation() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const entry = useEntryForm<DebtorCreationFormValues, DebtorCreationResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Debtor creation",
    saveRequest: (values) => debtorCreationApi.save(toDebtorCreationRequest(values)),
  });
  return { entry, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
