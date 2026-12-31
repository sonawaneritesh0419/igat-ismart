import { compactBody } from "@/shared/utils";
import type { LinkedAccountRow, ParametricSetupFormValues, ParametricSetupPayload, ParametricSetupRequest } from "../types/parametricSetup.types";

// Rows with both boxes empty are left out; text is trimmed
function filledRows(rows: LinkedAccountRow[] | undefined): LinkedAccountRow[] {
  return (rows ?? [])
    .map((row) => ({ description: (row?.description ?? "").trim(), sunCode: (row?.sunCode ?? "").trim() }))
    .filter((row) => row.description || row.sunCode);
}

// Form -> backend body: only the ticked sections, each with its own data.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function toParametricSetupRequest(values: ParametricSetupFormValues): ParametricSetupRequest {
  const on = values.sections;
  const body: ParametricSetupRequest = {
    sections: Object.entries(on).filter(([, ticked]) => ticked).map(([name]) => name),
  };
  if (on.processControl) body.processControl = values.processControl;
  if (on.accountingControls) body.accountingControls = values.accountingControls;
  if (on.sunGlCodes) body.sunGlCodes = compactBody(values.sunGlCodes) as ParametricSetupRequest["sunGlCodes"];
  if (on.bankAccounts) body.bankAccounts = filledRows(values.bankAccounts);
  if (on.creditCardCompany) body.creditCardAccounts = filledRows(values.creditCardAccounts);
  if (on.expenseAccounts) body.expenseAccounts = filledRows(values.expenseAccounts);
  return body;
}

// Complete API-ready payload (same data as the save request). Setup already exists, so UPDATE.
export function prepareParametricSetupPayload(values: ParametricSetupFormValues): ParametricSetupPayload {
  return { operation: "UPDATE", data: toParametricSetupRequest(values) };
}
