import { compactBody } from "@/shared/utils";
import type { ChargeSlipDeclineFormValues, ChargeSlipDeclineRequest } from "../types/chargeSlipDecline.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toChargeSlipDeclineRequest(values: ChargeSlipDeclineFormValues): ChargeSlipDeclineRequest {
  return compactBody(values, ["voucherNumber"]) as ChargeSlipDeclineRequest;
}
