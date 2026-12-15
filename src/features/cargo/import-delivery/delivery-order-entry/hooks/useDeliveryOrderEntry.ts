import { ENDPOINTS } from "@/shared/api";
import { fillFormValues, useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { deliveryOrderEntryApi } from "../api/deliveryOrderEntryApi";
import { toDeliveryOrderEntryRequest } from "../api/deliveryOrderEntryMappers";
import { defaultValues } from "../constants/deliveryOrderEntryConstants";
import type { DeliveryOrderEntryDetails, DeliveryOrderEntryFormValues, DeliveryOrderEntryResponse } from "../types/deliveryOrderEntry.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useDeliveryOrderEntry() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<DeliveryOrderEntryFormValues, DeliveryOrderEntryResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Delivery order entry",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => deliveryOrderEntryApi.save(toDeliveryOrderEntryRequest(values)),
    // Get details: awbNumber pathvun baki mahiti server kadun
    detailsRequest: (values) => deliveryOrderEntryApi.details(cleanParams({ awbNumber: values.awbNumber })),
    onDetails: (data, form) => {
      const details = data as DeliveryOrderEntryDetails | null;
      fillFormValues(form, details?.values);
    },
  });
  return { entry, lookups: { agents, airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
