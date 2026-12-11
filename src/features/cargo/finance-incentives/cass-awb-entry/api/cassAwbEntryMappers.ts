import { compactBody } from "@/shared/utils";
import type { CassAwbEntryFormValues, CassAwbEntryRequest } from "../types/cassAwbEntry.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toCassAwbEntryRequest(values: CassAwbEntryFormValues): CassAwbEntryRequest {
  return compactBody(values, ["invoiceNumber", "freightCharge"]) as CassAwbEntryRequest;
}
