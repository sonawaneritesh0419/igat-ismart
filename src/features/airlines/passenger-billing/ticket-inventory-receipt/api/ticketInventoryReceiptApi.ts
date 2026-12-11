import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";

// Kay call karaycha (URL text fakt shared/api/apiEndpoints.ts madhe)
export const ticketInventoryReceiptApi = {
  save: (body: FormData): ApiRequest<FormData> => ({
    url: ENDPOINTS.ticketInventoryReceipts,
    method: "POST",
    body,
    // 422 field errors form dakhavto; 403 / 500 cha message apiClient dakhavto (silent nako)
  }),
};
