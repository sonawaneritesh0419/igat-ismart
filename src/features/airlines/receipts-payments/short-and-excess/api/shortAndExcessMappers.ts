import { compactBody } from "@/shared/utils";
import type { ShortAndExcessFormValues, ShortAndExcessRequest } from "../types/shortAndExcess.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toShortAndExcessRequest(values: ShortAndExcessFormValues): ShortAndExcessRequest {
  return compactBody(values, ["voucherNumber"]) as ShortAndExcessRequest;
}
