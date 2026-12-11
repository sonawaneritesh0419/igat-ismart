import { compactBody } from "@/shared/utils";
import type { ChargeSlipFormValues, ChargeSlipRequest } from "../types/chargeSlip.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toChargeSlipRequest(values: ChargeSlipFormValues): ChargeSlipRequest {
  return compactBody(values, ["voucherNumber"]) as ChargeSlipRequest;
}
