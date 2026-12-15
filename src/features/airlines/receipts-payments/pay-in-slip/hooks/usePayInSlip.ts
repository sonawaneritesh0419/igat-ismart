import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { payInSlipApi } from "../api/payInSlipApi";
import { toPayInSlipRequest } from "../api/payInSlipMappers";
import { defaultValues } from "../constants/payInSlipConstants";
import type { PayInSlipFormValues, PayInSlipResponse } from "../types/payInSlip.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function usePayInSlip() {
  const banks = useLookup("banks", ENDPOINTS.banks);
  const [denominationOpen, setDenominationOpen] = useState(false);
  const entry = useEntryForm<PayInSlipFormValues, PayInSlipResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Pay-in slip",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => payInSlipApi.save(toPayInSlipRequest(values)),
  });
  return { entry, lookups: { banks: { options: banks.data ?? [], loading: banks.isLoading } }, denominationOpen, setDenominationOpen };
}
