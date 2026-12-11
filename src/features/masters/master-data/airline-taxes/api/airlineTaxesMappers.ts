import { compactBody } from "@/shared/utils";
import type { AirlineTaxesFormValues, AirlineTaxesRequest } from "../types/airlineTaxes.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toAirlineTaxesRequest(values: AirlineTaxesFormValues): AirlineTaxesRequest {
  return compactBody(values) as AirlineTaxesRequest;
}
