import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { stockTransferToLocationApi } from "../api/stockTransferToLocationApi";
import { toStockTransferToLocationRequest } from "../api/stockTransferToLocationMappers";
import { defaultValues } from "../constants/stockTransferToLocationConstants";
import type { StockTransferToLocationFormValues, StockTransferToLocationResponse } from "../types/stockTransferToLocation.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useStockTransferToLocation() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const entry = useEntryForm<StockTransferToLocationFormValues, StockTransferToLocationResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Stock transfer to location",
    saveRequest: (values) => stockTransferToLocationApi.save(toStockTransferToLocationRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
