import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { DebtorCreationRequest } from "../types/debtorCreation.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const debtorCreationApi = {
  save: (body: DebtorCreationRequest): ApiRequest<DebtorCreationRequest> => ({ url: ENDPOINTS.mastersDebtorCreation, method: "POST", body }),
};
