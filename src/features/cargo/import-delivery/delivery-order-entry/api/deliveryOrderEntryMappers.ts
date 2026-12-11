import { compactBody } from "@/shared/utils";
import type { DeliveryOrderEntryFormValues, DeliveryOrderEntryRequest } from "../types/deliveryOrderEntry.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toDeliveryOrderEntryRequest(values: DeliveryOrderEntryFormValues): DeliveryOrderEntryRequest {
  return compactBody(values, ["voucherNumber", "grandTotal"]) as DeliveryOrderEntryRequest;
}
