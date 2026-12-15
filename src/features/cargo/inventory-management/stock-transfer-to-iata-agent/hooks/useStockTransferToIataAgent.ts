import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { stockTransferToIataAgentApi } from "../api/stockTransferToIataAgentApi";
import { toStockTransferToIataAgentRequest } from "../api/stockTransferToIataAgentMappers";
import { defaultValues } from "../constants/stockTransferToIataAgentConstants";
import type { StockTransferToIataAgentFormValues, StockTransferToIataAgentResponse } from "../types/stockTransferToIataAgent.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useStockTransferToIataAgent() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const entry = useEntryForm<StockTransferToIataAgentFormValues, StockTransferToIataAgentResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Stock transfer to IATA agent",
    saveRequest: (values) => stockTransferToIataAgentApi.save(toStockTransferToIataAgentRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents } };
}
