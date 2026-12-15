import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { cargoChargesCorrectionAdviceApi } from "../api/cargoChargesCorrectionAdviceApi";
import { toCargoChargesCorrectionAdviceRequest } from "../api/cargoChargesCorrectionAdviceMappers";
import { defaultValues } from "../constants/cargoChargesCorrectionAdviceConstants";
import type { CargoChargesCorrectionAdviceFormValues, CargoChargesCorrectionAdviceResponse } from "../types/cargoChargesCorrectionAdvice.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useCargoChargesCorrectionAdvice() {
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const entry = useEntryForm<CargoChargesCorrectionAdviceFormValues, CargoChargesCorrectionAdviceResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Cargo charges correction advice",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => cargoChargesCorrectionAdviceApi.save(toCargoChargesCorrectionAdviceRequest(values)),
  });
  return { entry, lookups: { accounts } };
}
