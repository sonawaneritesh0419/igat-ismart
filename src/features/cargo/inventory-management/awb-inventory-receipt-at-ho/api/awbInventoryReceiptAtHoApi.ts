import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { AwbInventoryReceiptAtHoRequest } from "../types/awbInventoryReceiptAtHo.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const awbInventoryReceiptAtHoApi = {
  save: (body: AwbInventoryReceiptAtHoRequest): ApiRequest<AwbInventoryReceiptAtHoRequest> => ({ url: ENDPOINTS.cargoAwbInventoryReceiptAtHo, method: "POST", body }),
};
