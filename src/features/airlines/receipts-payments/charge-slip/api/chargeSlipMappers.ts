import { compactBody } from "@/shared/utils";
import type { ChargeSlipFormValues, ChargeSlipPayload, ChargeSlipRequest } from "../types/chargeSlip.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toChargeSlipRequest(values: ChargeSlipFormValues): ChargeSlipRequest {
  return compactBody(values) as ChargeSlipRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareChargeSlipPayload(values: ChargeSlipFormValues): ChargeSlipPayload {
  return { operation: "CREATE", data: toChargeSlipRequest(values) };
}
