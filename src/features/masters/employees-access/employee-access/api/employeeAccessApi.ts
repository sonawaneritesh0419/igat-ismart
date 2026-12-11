import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, QueryParams } from "@/shared/types";
import type { EmployeeAccessRequest } from "../types/employeeAccess.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const employeeAccessApi = {
  save: (body: EmployeeAccessRequest): ApiRequest<EmployeeAccessRequest> => ({ url: ENDPOINTS.mastersEmployeeAccess, method: "POST", body }),
  details: (params: QueryParams): ApiRequest => ({ url: ENDPOINTS.mastersEmployeeAccessDetails, params }),
};
