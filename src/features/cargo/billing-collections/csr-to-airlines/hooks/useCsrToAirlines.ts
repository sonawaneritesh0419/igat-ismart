import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { csrToAirlinesApi } from "../api/csrToAirlinesApi";
import { toCsrToAirlinesRequest } from "../api/csrToAirlinesMappers";
import { defaultValues } from "../constants/csrToAirlinesConstants";
import type { CsrToAirlinesFormValues, CsrToAirlinesResponse } from "../types/csrToAirlines.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useCsrToAirlines() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const entry = useEntryForm<CsrToAirlinesFormValues, CsrToAirlinesResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "CSR to airlines",
    saveRequest: (values) => csrToAirlinesApi.save(toCsrToAirlinesRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
