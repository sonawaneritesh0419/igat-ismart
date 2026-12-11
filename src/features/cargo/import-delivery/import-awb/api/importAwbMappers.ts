import { compactBody } from "@/shared/utils";
import type { ImportAwbFormValues, ImportAwbRequest } from "../types/importAwb.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toImportAwbRequest(values: ImportAwbFormValues): ImportAwbRequest {
  return compactBody(values) as ImportAwbRequest;
}
