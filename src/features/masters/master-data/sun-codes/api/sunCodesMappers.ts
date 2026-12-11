import { compactBody } from "@/shared/utils";
import type { SunCodesFormValues, SunCodesRequest } from "../types/sunCodes.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toSunCodesRequest(values: SunCodesFormValues): SunCodesRequest {
  return compactBody(values) as SunCodesRequest;
}
