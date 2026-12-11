import { compactBody } from "@/shared/utils";
import type { AwbEntryFormValues, AwbEntryRequest } from "../types/awbEntry.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toAwbEntryRequest(values: AwbEntryFormValues): AwbEntryRequest {
  return compactBody(values, ["invoiceNumber", "freightCharge"]) as AwbEntryRequest;
}
