import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chargeSlipApi } from "../api/chargeSlipApi";
import { prepareChargeSlipPayload, toChargeSlipRequest } from "../api/chargeSlipMappers";
import { defaultValues } from "../constants/chargeSlipConstants";
import type { ChargeSlipFormValues, ChargeSlipResponse } from "../types/chargeSlip.types";
import { logChargeSlipEvent, logChargeSlipPayload } from "../utils/chargeSlipEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useChargeSlip() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<ChargeSlipFormValues, ChargeSlipResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Charge slip",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logChargeSlipEvent("Submit", chargeSlipApi.save(toChargeSlipRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logChargeSlipPayload(prepareChargeSlipPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return {
    entry,
    lookups: {
      airlines: { options: airlines.data ?? [], loading: airlines.isLoading },
      employees: { options: employees.data ?? [], loading: employees.isLoading },
      accounts,
    },
  };
}
