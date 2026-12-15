import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chargeSlipApi } from "../api/chargeSlipApi";
import { toChargeSlipRequest } from "../api/chargeSlipMappers";
import { defaultValues } from "../constants/chargeSlipConstants";
import type { ChargeSlipFormValues, ChargeSlipResponse } from "../types/chargeSlip.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useChargeSlip() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<ChargeSlipFormValues, ChargeSlipResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Charge slip",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => chargeSlipApi.save(toChargeSlipRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, employees: { options: employees.data ?? [], loading: employees.isLoading }, accounts } };
}
