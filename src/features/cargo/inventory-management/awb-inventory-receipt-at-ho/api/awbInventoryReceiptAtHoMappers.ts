import { compactBody } from "@/shared/utils";
import type { AwbInventoryReceiptAtHoFormValues, AwbInventoryReceiptAtHoRequest } from "../types/awbInventoryReceiptAtHo.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toAwbInventoryReceiptAtHoRequest(values: AwbInventoryReceiptAtHoFormValues): AwbInventoryReceiptAtHoRequest {
  return compactBody(values, ["total"]) as AwbInventoryReceiptAtHoRequest;
}
