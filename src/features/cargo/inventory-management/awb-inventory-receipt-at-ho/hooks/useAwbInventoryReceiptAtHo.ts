import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup } from "@/shared/hooks";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { awbInventoryReceiptAtHoApi } from "../api/awbInventoryReceiptAtHoApi";
import { toAwbInventoryReceiptAtHoRequest } from "../api/awbInventoryReceiptAtHoMappers";
import { defaultValues } from "../constants/awbInventoryReceiptAtHoConstants";
import type { AwbInventoryReceiptAtHoFormValues, AwbInventoryReceiptAtHoResponse } from "../types/awbInventoryReceiptAtHo.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useAwbInventoryReceiptAtHo() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const entry = useEntryForm<AwbInventoryReceiptAtHoFormValues, AwbInventoryReceiptAtHoResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "AWB inventory receipt at HO",
    saveRequest: (values) => awbInventoryReceiptAtHoApi.save(toAwbInventoryReceiptAtHoRequest(values)),
  });
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading } } };
}
