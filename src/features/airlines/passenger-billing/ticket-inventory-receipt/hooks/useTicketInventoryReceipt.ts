import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { ENDPOINTS } from "@/shared/api";
import { useLookup } from "@/shared/hooks";
import { applyFieldErrors } from "@/shared/utils";
import { useAirlinesApi } from "@/features/airlines/shared";
import { useAirlines } from "../../../shared";
import { ticketInventoryReceiptApi } from "../api/ticketInventoryReceiptApi";
import { toTicketInventoryReceiptFormData } from "../api/ticketInventoryReceiptMappers";
import { defaultValues } from "../constants/ticketInventoryReceiptConstants";
import type {
  ReceivedStockRow,
  TicketInventoryReceiptFormValues,
  TicketInventoryReceiptResponse,
} from "../types/ticketInventoryReceipt.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useTicketInventoryReceipt() {
  const api = useAirlinesApi();
  const airlines = useAirlines();
  const stockTypes = useLookup("stock-types", ENDPOINTS.stockTypes);
  const [received, setReceived] = useState<ReceivedStockRow[]>([]);

  // VALIDATION: Phase 8 pasun band (nantar zodResolver ithe lavaycha)
  const form = useForm<TicketInventoryReceiptFormValues>({ defaultValues });

  const save = async (values: TicketInventoryReceiptFormValues) => {
    const result = await api.post<TicketInventoryReceiptResponse>(
      "save",
      ticketInventoryReceiptApi.save(toTicketInventoryReceiptFormData(values)),
    );
    if (result.ok === false) {
      // Backend che field errors tyach field khali (doc section 10, rule 13)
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

  // Cancel: chalu aslele calls thambavto aani form reset (doc section 19.3)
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
