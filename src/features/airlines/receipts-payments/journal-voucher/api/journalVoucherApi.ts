import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { JournalVoucherRequest } from "../types/journalVoucher.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const journalVoucherApi = {
  save: (body: JournalVoucherRequest): ApiRequest<JournalVoucherRequest> => ({ url: ENDPOINTS.airlinesJournalVoucher, method: "POST", body }),
};
