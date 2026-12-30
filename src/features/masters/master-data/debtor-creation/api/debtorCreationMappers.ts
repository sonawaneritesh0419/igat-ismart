import { compactBody } from "@/shared/utils";
import type { DebtorCreationFormValues, DebtorCreationPayload, DebtorCreationRequest } from "../types/debtorCreation.types";

// Convert form values to the backend body: trim text, leave out blank optional fields.
// Checkboxes are always sent as true / false.
// VALIDATION: client validation is off from Phase 8 (it comes in Phase 19).
export function toDebtorCreationRequest(values: DebtorCreationFormValues): DebtorCreationRequest {
  return compactBody(values) as DebtorCreationRequest;
}

// Prepare the complete API-ready payload. It uses the same mapper as the save request,
// so the logged payload is exactly the data that goes to the API.
export function prepareDebtorCreationPayload(values: DebtorCreationFormValues): DebtorCreationPayload {
  return { operation: "CREATE", data: toDebtorCreationRequest(values) };
}
