import { compactBody } from "@/shared/utils";
import type { DealEntryFormValues, DealEntryRequest } from "../types/dealEntry.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toDealEntryRequest(values: DealEntryFormValues): DealEntryRequest {
  return compactBody(values) as DealEntryRequest;
}
