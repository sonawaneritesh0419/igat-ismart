import { compactBody } from "@/shared/utils";
import type { UpdationsFormValues, UpdationsRequest } from "../types/updations.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toUpdationsRequest(values: UpdationsFormValues): UpdationsRequest {
  return compactBody(values) as UpdationsRequest;
}
