import { compactBody } from "@/shared/utils";
import type { CsrToAirlinesFormValues, CsrToAirlinesRequest } from "../types/csrToAirlines.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toCsrToAirlinesRequest(values: CsrToAirlinesFormValues): CsrToAirlinesRequest {
  return compactBody(values) as CsrToAirlinesRequest;
}
