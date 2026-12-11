import { compactBody } from "@/shared/utils";
import type { AdviceToHoFormValues, AdviceToHoRequest } from "../types/adviceToHo.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toAdviceToHoRequest(values: AdviceToHoFormValues, items: string[] = []): AdviceToHoRequest {
  return { ...(compactBody(values, []) as AdviceToHoRequest), items };
}
