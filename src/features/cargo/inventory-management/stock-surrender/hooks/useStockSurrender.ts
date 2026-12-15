import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { stockSurrenderApi } from "../api/stockSurrenderApi";
import { toStockSurrenderRequest } from "../api/stockSurrenderMappers";
import { defaultValues } from "../constants/stockSurrenderConstants";
import type { StockSurrenderFormValues, StockSurrenderResponse } from "../types/stockSurrender.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useStockSurrender() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<StockSurrenderFormValues, StockSurrenderResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Stock surrender",
    saveRequest: (values) => stockSurrenderApi.save(toStockSurrenderRequest(values)),
  });
  return { entry, lookups: { agents, airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
