import { compactBody } from "@/shared/utils";
import type { SubsequentKnockOffFormValues, SubsequentKnockOffPayload, SubsequentKnockOffRequest } from "../types/subsequentKnockOff.types";

// Form -> backend body: trims text and drops blank fields and adds the tagged row ids.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toSubsequentKnockOffRequest(values: SubsequentKnockOffFormValues, items: string[] = []): SubsequentKnockOffRequest {
  const body = compactBody(values) as SubsequentKnockOffRequest;
  if (items.length) body.items = items;
  return body;
}

// Complete API-ready payload (same data as the save request)
export function prepareSubsequentKnockOffPayload(values: SubsequentKnockOffFormValues, items: string[] = []): SubsequentKnockOffPayload {
  return { operation: "CREATE", data: toSubsequentKnockOffRequest(values, items) };
}
