import { compactBody } from "@/shared/utils";
import { DETAIL_KEYS } from "../constants/chargeSlipDeclineConstants";
import type { ChargeSlipDeclineDetails, ChargeSlipDeclineFormValues, ChargeSlipDeclinePayload, ChargeSlipDeclineRequest } from "../types/chargeSlipDecline.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toChargeSlipDeclineRequest(values: ChargeSlipDeclineFormValues): ChargeSlipDeclineRequest {
  return compactBody(values) as ChargeSlipDeclineRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareChargeSlipDeclinePayload(values: ChargeSlipDeclineFormValues): ChargeSlipDeclinePayload {
  return { operation: "CREATE", data: toChargeSlipDeclineRequest(values) };
}

// "Get details" response -> form values: keep only the detail fields of this form
export function fromChargeSlipDeclineDetails(details: ChargeSlipDeclineDetails | null | undefined): Partial<ChargeSlipDeclineFormValues> {
  const source = details?.values ?? {};
  const picked: Record<string, unknown> = {};
  for (const key of DETAIL_KEYS) {
    if (key in source) picked[key] = source[key];
  }
  return picked as Partial<ChargeSlipDeclineFormValues>;
}
