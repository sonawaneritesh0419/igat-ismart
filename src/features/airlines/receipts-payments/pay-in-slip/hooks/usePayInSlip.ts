import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { payInSlipApi } from "../api/payInSlipApi";
import { preparePayInSlipPayload, toPayInSlipRequest } from "../api/payInSlipMappers";
import { defaultValues } from "../constants/payInSlipConstants";
import type { PayInSlipFormValues, PayInSlipResponse } from "../types/payInSlip.types";
import { logPayInSlipEvent, logPayInSlipPayload } from "../utils/payInSlipEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function usePayInSlip() {
  const banks = useLookup("banks", ENDPOINTS.banks);
  const [denominationOpen, setDenominationOpen] = useState(false);
  const entry = useEntryForm<PayInSlipFormValues, PayInSlipResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Pay-in slip",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logPayInSlipEvent("Submit", payInSlipApi.save(toPayInSlipRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logPayInSlipPayload(preparePayInSlipPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { banks: { options: banks.data ?? [], loading: banks.isLoading } }, denominationOpen, setDenominationOpen };
}
