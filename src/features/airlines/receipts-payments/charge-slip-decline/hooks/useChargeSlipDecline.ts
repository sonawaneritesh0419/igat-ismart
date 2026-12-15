import { ENDPOINTS } from "@/shared/api";
import { fillFormValues, useEntryForm, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chargeSlipDeclineApi } from "../api/chargeSlipDeclineApi";
import { toChargeSlipDeclineRequest } from "../api/chargeSlipDeclineMappers";
import { defaultValues } from "../constants/chargeSlipDeclineConstants";
import type { ChargeSlipDeclineDetails, ChargeSlipDeclineFormValues, ChargeSlipDeclineResponse } from "../types/chargeSlipDecline.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useChargeSlipDecline() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<ChargeSlipDeclineFormValues, ChargeSlipDeclineResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Charge slip decline",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => chargeSlipDeclineApi.save(toChargeSlipDeclineRequest(values)),
    // Get details: chargeSlipNumber pathvun baki mahiti server kadun
    detailsRequest: (values) => chargeSlipDeclineApi.details(cleanParams({ chargeSlipNumber: values.chargeSlipNumber })),
    onDetails: (data, form) => {
      const details = data as ChargeSlipDeclineDetails | null;
      fillFormValues(form, details?.values);
    },
  });
  return { entry, lookups: { agents } };
}
