import { compactBody } from "@/shared/utils";
import type { AirlineCreationFormValues, AirlineCreationRequest } from "../types/airlineCreation.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toAirlineCreationRequest(values: AirlineCreationFormValues): AirlineCreationRequest {
  return compactBody(values) as AirlineCreationRequest;
}
