import { compactBody } from "@/shared/utils";
import type { AirlineCreationFormValues, AirlineCreationPayload, AirlineCreationRequest } from "../types/airlineCreation.types";

// Convert form values to the backend body: trim text, leave out blank optional fields.
// Checkboxes are always sent as true / false.
// VALIDATION: client validation is off from Phase 8 (it comes in Phase 19).
export function toAirlineCreationRequest(values: AirlineCreationFormValues): AirlineCreationRequest {
  return compactBody(values) as AirlineCreationRequest;
}

// Prepare the complete API-ready payload. It uses the same mapper as the save request,
// so the logged payload is exactly the data that goes to the API.
export function prepareAirlineCreationPayload(values: AirlineCreationFormValues): AirlineCreationPayload {
  return { operation: "CREATE", data: toAirlineCreationRequest(values) };
}
