import { useEntryForm } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { sunCodesApi } from "../api/sunCodesApi";
import { toSunCodesRequest } from "../api/sunCodesMappers";
import { defaultValues } from "../constants/sunCodesConstants";
import type { SunCodesFormValues, SunCodesResponse } from "../types/sunCodes.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useSunCodes() {
  const entry = useEntryForm<SunCodesFormValues, SunCodesResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "SUN codes",
    saveRequest: (values) => sunCodesApi.save(toSunCodesRequest(values)),
  });
  return { entry };
}
