import { useEntryForm } from "@/shared/hooks";
import { cargoRateTypesApi } from "../api/cargoRateTypesApi";
import { toCargoRateTypesRequest } from "../api/cargoRateTypesMappers";
import { defaultValues } from "../constants/cargoRateTypesConstants";
import type { CargoRateTypesFormValues, CargoRateTypesResponse } from "../types/cargoRateTypes.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useCargoRateTypes() {
  const entry = useEntryForm<CargoRateTypesFormValues, CargoRateTypesResponse>({
    defaultValues,
    documentLabel: "Cargo rate types",
    saveRequest: (values) => cargoRateTypesApi.save(toCargoRateTypesRequest(values)),
  });
  return { entry };
}
