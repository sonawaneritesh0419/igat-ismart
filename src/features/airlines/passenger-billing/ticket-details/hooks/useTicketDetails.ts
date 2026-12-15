import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { ticketDetailsApi } from "../api/ticketDetailsApi";
import { toTicketDetailsRequest } from "../api/ticketDetailsMappers";
import { defaultValues } from "../constants/ticketDetailsConstants";
import type { TicketDetailsFormValues, TicketDetailsResponse } from "../types/ticketDetails.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useTicketDetails() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const costCentres = useLookup("cost-centres", ENDPOINTS.costCentres);
  const entry = useEntryForm<TicketDetailsFormValues, TicketDetailsResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Ticket details",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => ticketDetailsApi.save(toTicketDetailsRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, costCentres: { options: costCentres.data ?? [], loading: costCentres.isLoading } } };
}
