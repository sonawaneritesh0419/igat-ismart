import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup, fillFormValues } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chargeSlipDeclineApi } from "../api/chargeSlipDeclineApi";
import { fromChargeSlipDeclineDetails, prepareChargeSlipDeclinePayload, toChargeSlipDeclineRequest } from "../api/chargeSlipDeclineMappers";
import { defaultValues } from "../constants/chargeSlipDeclineConstants";
import type { ChargeSlipDeclineDetails, ChargeSlipDeclineFormValues, ChargeSlipDeclineResponse } from "../types/chargeSlipDecline.types";
import { logChargeSlipDeclineEvent, logChargeSlipDeclinePayload } from "../utils/chargeSlipDeclineEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useChargeSlipDecline() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<ChargeSlipDeclineFormValues, ChargeSlipDeclineResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Charge slip decline",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logChargeSlipDeclineEvent("Submit", chargeSlipDeclineApi.save(toChargeSlipDeclineRequest(values))),
    // Get details: send the search fields, the server returns the rest
    detailsRequest: (values) => logChargeSlipDeclineEvent("Get details", chargeSlipDeclineApi.details(cleanParams({ chargeSlipNumber: values.chargeSlipNumber, type: values.type }))),
    onDetails: (data, form) => {
      fillFormValues(form, fromChargeSlipDeclineDetails(data as ChargeSlipDeclineDetails | null));
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logChargeSlipDeclinePayload(prepareChargeSlipDeclinePayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { agents } };
}
