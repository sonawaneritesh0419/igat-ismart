import { compactBody } from "@/shared/utils";
import type { ChargeSlipStatementFormValues, ChargeSlipStatementPayload, ChargeSlipStatementRequest } from "../types/chargeSlipStatement.types";

// Form -> backend body: trims text, drops blank fields and adds the tagged charge slip ids.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toChargeSlipStatementRequest(values: ChargeSlipStatementFormValues, items: string[] = []): ChargeSlipStatementRequest {
  const body = compactBody(values) as ChargeSlipStatementRequest;
  if (items.length) body.items = items;
  return body;
}

// Complete API-ready payload (same data as the save request)
export function prepareChargeSlipStatementPayload(values: ChargeSlipStatementFormValues, items: string[] = []): ChargeSlipStatementPayload {
  return { operation: "CREATE", data: toChargeSlipStatementRequest(values, items) };
}
