import { compactBody } from "@/shared/utils";
import type { AdhocDealApprovalFormValues, AdhocDealApprovalPayload, AdhocDealApprovalRequest, AdhocDealSector } from "../types/adhocDealApproval.types";

// Form -> backend body: trims text and drops blank fields.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toAdhocDealApprovalRequest(values: AdhocDealApprovalFormValues): AdhocDealApprovalRequest {
  const { sectors, calculationBasis, percentage, costPrice, ...rest } = values;
  const body = compactBody({
    ...rest,
    calculationBasis,
    // Only the value of the chosen basis is sent
    percentage: calculationBasis === "PERCENTAGE" ? percentage : "",
    costPrice: calculationBasis === "NET_NET_FARE" ? costPrice : "",
  }) as AdhocDealApprovalRequest;
  // A sector row counts only when some text is filled (the weekend flag alone does not count)
  const filled = (sectors ?? [])
    .filter((row) => Object.entries(row).some(([key, value]) => key !== "weekendChargeApplicable" && String(value ?? "").trim() !== ""))
    .map((row) => compactBody(row) as Partial<AdhocDealSector>);
  if (filled.length) body.sectors = filled;
  return body;
}

// Complete API-ready payload (same data as the save request)
export function prepareAdhocDealApprovalPayload(values: AdhocDealApprovalFormValues): AdhocDealApprovalPayload {
  return { operation: "CREATE", data: toAdhocDealApprovalRequest(values) };
}
