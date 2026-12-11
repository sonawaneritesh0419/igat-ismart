import { compactBody } from "@/shared/utils";
import type { EmployeeAccessFormValues, EmployeeAccessRequest } from "../types/employeeAccess.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// VALIDATION: Phase 8 pasun band.
export function toEmployeeAccessRequest(values: EmployeeAccessFormValues): EmployeeAccessRequest {
  return compactBody(values) as EmployeeAccessRequest;
}
