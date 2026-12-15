import { useEntryForm } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { updationsApi } from "../api/updationsApi";
import { toUpdationsRequest } from "../api/updationsMappers";
import { defaultValues } from "../constants/updationsConstants";
import type { UpdationsFormValues, UpdationsResponse } from "../types/updations.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useUpdations() {
  const entry = useEntryForm<UpdationsFormValues, UpdationsResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Updations",
    saveRequest: (values) => updationsApi.save(toUpdationsRequest(values)),
  });
  return { entry };
}
