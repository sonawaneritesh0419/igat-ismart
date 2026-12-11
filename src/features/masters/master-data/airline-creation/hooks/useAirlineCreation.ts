import { useEntryForm } from "@/shared/hooks";
import { airlineCreationApi } from "../api/airlineCreationApi";
import { toAirlineCreationRequest } from "../api/airlineCreationMappers";
import { defaultValues } from "../constants/airlineCreationConstants";
import type { AirlineCreationFormValues, AirlineCreationResponse } from "../types/airlineCreation.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useAirlineCreation() {
  const entry = useEntryForm<AirlineCreationFormValues, AirlineCreationResponse>({
    defaultValues,
    documentLabel: "Airline creation",
    saveRequest: (values) => airlineCreationApi.save(toAirlineCreationRequest(values)),
  });
  return { entry };
}
