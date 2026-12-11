import { compactBody } from "@/shared/utils";
import type { DebtorCreationFormValues, DebtorCreationRequest } from "../types/debtorCreation.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toDebtorCreationRequest(values: DebtorCreationFormValues): DebtorCreationRequest {
  return compactBody(values) as DebtorCreationRequest;
}
