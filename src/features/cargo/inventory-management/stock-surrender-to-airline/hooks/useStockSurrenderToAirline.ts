import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { stockSurrenderToAirlineApi } from "../api/stockSurrenderToAirlineApi";
import { toStockSurrenderToAirlineRequest } from "../api/stockSurrenderToAirlineMappers";
import { defaultValues } from "../constants/stockSurrenderToAirlineConstants";
import type { StockSurrenderToAirlineFormValues, StockSurrenderToAirlineResponse } from "../types/stockSurrenderToAirline.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useStockSurrenderToAirline() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<StockSurrenderToAirlineFormValues, StockSurrenderToAirlineResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Stock surrender to airline",
    saveRequest: (values) => stockSurrenderToAirlineApi.save(toStockSurrenderToAirlineRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
