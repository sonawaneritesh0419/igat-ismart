import { compactBody } from "@/shared/utils";
import { DETAIL_KEYS } from "../constants/chequeDishonourConstants";
import type { ChequeDishonourDetails, ChequeDishonourFormValues, ChequeDishonourPayload, ChequeDishonourRequest } from "../types/chequeDishonour.types";

// Form -> backend body: trims text and drops blank fields. Checkboxes are kept as true / false.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toChequeDishonourRequest(values: ChequeDishonourFormValues): ChequeDishonourRequest {
  return compactBody(values) as ChequeDishonourRequest;
}

// Complete API-ready payload (same data as the save request)
export function prepareChequeDishonourPayload(values: ChequeDishonourFormValues): ChequeDishonourPayload {
  return { operation: "CREATE", data: toChequeDishonourRequest(values) };
}

// "Get details" response -> form values: keep only the detail fields of this form
export function fromChequeDishonourDetails(details: ChequeDishonourDetails | null | undefined): Partial<ChequeDishonourFormValues> {
  const source = details?.values ?? {};
  const picked: Record<string, unknown> = {};
  for (const key of DETAIL_KEYS) {
    if (key in source) picked[key] = source[key];
  }
  return picked as Partial<ChequeDishonourFormValues>;
}
