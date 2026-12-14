import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ENDPOINTS } from "@/shared/api";
import { useApi, useLookup } from "@/shared/hooks";
import { applyFieldErrors } from "@/shared/utils";
import { useAirlines } from "../../../shared";
import { ticketInventoryReceiptApi } from "../api/ticketInventoryReceiptApi";
import { toTicketInventoryReceiptFormData } from "../api/ticketInventoryReceiptMappers";
import { defaultValues } from "../constants/ticketInventoryReceiptConstants";
import type {
  ReceivedStockRow,
  TicketInventoryReceiptFormValues,
  TicketInventoryReceiptResponse,
} from "../types/ticketInventoryReceipt.types";

// Page hook (doc section 9): Combines the form, lookups, and save logic. No Axios or URLs are used in the screen.
export function useTicketInventoryReceipt() {
  const api = useApi();
  const airlines = useAirlines();
  const stockTypes = useLookup("stock-types", ENDPOINTS.stockTypes);
  const [received, setReceived] = useState<ReceivedStockRow[]>([]);

  // VALIDATION: Disabled (zodResolver will be added here later)
  const form = useForm<TicketInventoryReceiptFormValues>({ defaultValues });

  const save = async (values: TicketInventoryReceiptFormValues) => {
    const result = await api.post<TicketInventoryReceiptResponse>(
      "save",
      ticketInventoryReceiptApi.save(toTicketInventoryReceiptFormData(values)),
    );
    if (result.ok === false) {
      // Show backend field errors below their respective fields.
      if (result.error) applyFieldErrors(form.setError, result.error.fieldErrors);
      return false;
    }
    if (result.data) {
      const saved = result.data;
      setReceived((rows) => [
        {
          receiptNumber: saved.receiptNumber,
          receiptDate: values.receiptDate,
          airlineCode: values.airlineCode,
          prefix: values.prefix,
          seriesFrom: values.seriesFrom,
          seriesTo: values.seriesTo,
          total: saved.total,
        },
        ...rows,
      ]);
      toast.success(`Receipt ${saved.receiptNumber} saved (${saved.total} tickets).`);
      form.reset(defaultValues);
      return true;
    }
    return false;
  };

// Cancel: Stop ongoing requests and reset the form 
  const reset = () => {
    api.cancelAll();
    form.reset(defaultValues);
  };

  return {
    form,
    reset,
    airlines: { options: airlines.data ?? [], loading: airlines.isLoading },
    stockTypes: { options: stockTypes.data ?? [], loading: stockTypes.isLoading },
    saving: api.state.save.loading,
    save,
    received,
  };
}
