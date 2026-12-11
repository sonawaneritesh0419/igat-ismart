import { compactBody } from "@/shared/utils";
import type { SubsequentKnockOffFormValues, SubsequentKnockOffRequest } from "../types/subsequentKnockOff.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toSubsequentKnockOffRequest(values: SubsequentKnockOffFormValues, items: string[] = []): SubsequentKnockOffRequest {
  return { ...(compactBody(values, []) as SubsequentKnockOffRequest), items };
}
