import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { JournalVoucherRequest } from "../types/journalVoucher.types";

// Request descriptions only: no Axios call here, useApi runs them.
export const journalVoucherApi = {
  save: (body: JournalVoucherRequest): ApiRequest<JournalVoucherRequest> => ({ url: ENDPOINTS.airlinesJournalVoucher, method: "POST", body }),
};
