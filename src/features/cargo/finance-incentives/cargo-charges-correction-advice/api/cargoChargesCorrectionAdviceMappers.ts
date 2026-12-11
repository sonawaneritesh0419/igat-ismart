import { compactBody } from "@/shared/utils";
import type { CargoChargesCorrectionAdviceFormValues, CargoChargesCorrectionAdviceRequest } from "../types/cargoChargesCorrectionAdvice.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toCargoChargesCorrectionAdviceRequest(values: CargoChargesCorrectionAdviceFormValues): CargoChargesCorrectionAdviceRequest {
  return compactBody(values, ["voucherNumber", "totalAmount"]) as CargoChargesCorrectionAdviceRequest;
}
