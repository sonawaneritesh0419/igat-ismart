import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { airlineTaxesApi } from "../api/airlineTaxesApi";
import { toAirlineTaxesRequest } from "../api/airlineTaxesMappers";
import { defaultValues } from "../constants/airlineTaxesConstants";
import type { AirlineTaxesFormValues, AirlineTaxesResponse } from "../types/airlineTaxes.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useAirlineTaxes() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<AirlineTaxesFormValues, AirlineTaxesResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Airline taxes",
    saveRequest: (values) => airlineTaxesApi.save(toAirlineTaxesRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
