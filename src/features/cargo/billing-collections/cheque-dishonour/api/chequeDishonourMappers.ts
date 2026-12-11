import { compactBody } from "@/shared/utils";
import type { ChequeDishonourFormValues, ChequeDishonourRequest } from "../types/chequeDishonour.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toChequeDishonourRequest(values: ChequeDishonourFormValues): ChequeDishonourRequest {
  return compactBody(values, ["voucherNumber"]) as ChequeDishonourRequest;
}
