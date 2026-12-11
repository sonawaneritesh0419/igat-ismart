import { compactBody } from "@/shared/utils";
import type { DisableAccountFormValues, DisableAccountRequest } from "../types/disableAccount.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toDisableAccountRequest(values: DisableAccountFormValues): DisableAccountRequest {
  return compactBody(values) as DisableAccountRequest;
}
