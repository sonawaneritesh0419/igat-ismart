import { compactBody } from "@/shared/utils";
import type { CargoRateTypesFormValues, CargoRateTypesRequest } from "../types/cargoRateTypes.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toCargoRateTypesRequest(values: CargoRateTypesFormValues): CargoRateTypesRequest {
  return compactBody(values) as CargoRateTypesRequest;
}
