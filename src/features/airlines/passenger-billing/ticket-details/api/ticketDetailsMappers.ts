import { compactBody } from "@/shared/utils";
import type { TicketDetailsFormValues, TicketDetailsRequest } from "../types/ticketDetails.types";

// Form -> backend body: text trim, rikame fields aani rikamya oli kadhto.
// Calculated / generated fields pathvat nahi (backend mojto). VALIDATION: Phase 8 pasun band.
export function toTicketDetailsRequest(values: TicketDetailsFormValues): TicketDetailsRequest {
  return compactBody(values, ["netValue"]) as TicketDetailsRequest;
}
