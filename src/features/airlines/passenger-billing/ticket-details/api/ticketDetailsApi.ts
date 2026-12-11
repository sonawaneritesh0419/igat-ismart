import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest } from "@/shared/types";
import type { TicketDetailsRequest } from "../types/ticketDetails.types";

// Request chi vyakhya (doc section 9): Axios ithe nahi; useApi chalavto.
export const ticketDetailsApi = {
  save: (body: TicketDetailsRequest): ApiRequest<TicketDetailsRequest> => ({ url: ENDPOINTS.airlinesTicketDetails, method: "POST", body }),
};
