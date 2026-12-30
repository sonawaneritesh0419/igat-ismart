import { compactBody } from "@/shared/utils";
import { FORM_KEYS } from "../constants/disableAccountConstants";
import type { DisableAccountDetails, DisableAccountFormValues, DisableAccountPayload, DisableAccountRequest } from "../types/disableAccount.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toDisableAccountRequest(values: DisableAccountFormValues): DisableAccountRequest {
  return compactBody(values) as DisableAccountRequest;
}

// "Get details" response -> form values: keep only the keys this form has
export function fromDisableAccountDetails(details: DisableAccountDetails | null | undefined): Partial<DisableAccountFormValues> {
  const source = details?.values ?? {};
  const picked: Partial<DisableAccountFormValues> = {};
  for (const key of FORM_KEYS) {
    if (key in source && key !== "debtor") (picked as Record<string, unknown>)[key] = source[key];
  }
  return picked;
}

// Complete API-ready payload (same data as the save request). The account already exists, so UPDATE.
export function prepareDisableAccountPayload(values: DisableAccountFormValues): DisableAccountPayload {
  return { operation: "UPDATE", data: toDisableAccountRequest(values) };
}
