import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { reissueChargesApi } from "../api/reissueChargesApi";
import { toReissueChargesRequest } from "../api/reissueChargesMappers";
import { defaultValues } from "../constants/reissueChargesConstants";
import type { ReissueChargesFormValues, ReissueChargesResponse } from "../types/reissueCharges.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useReissueCharges() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<ReissueChargesFormValues, ReissueChargesResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Reissue charges",
    saveRequest: (values) => reissueChargesApi.save(toReissueChargesRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
