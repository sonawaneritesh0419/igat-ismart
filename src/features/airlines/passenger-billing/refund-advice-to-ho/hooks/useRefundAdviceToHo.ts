import { useState } from "react";
import { useEntryForm } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { refundAdviceToHoApi } from "../api/refundAdviceToHoApi";
import { toRefundAdviceToHoRequest } from "../api/refundAdviceToHoMappers";
import { defaultValues } from "../constants/refundAdviceToHoConstants";
import type { RefundAdviceToHoDetails, RefundAdviceToHoFormValues, RefundAdviceToHoLine, RefundAdviceToHoResponse } from "../types/refundAdviceToHo.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useRefundAdviceToHo() {
  const [rows, setRows] = useState<RefundAdviceToHoLine[]>([]);
  const [selected, setSelected] = useState<RefundAdviceToHoLine[]>([]);
  const entry = useEntryForm<RefundAdviceToHoFormValues, RefundAdviceToHoResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Refund advice to HO",
    saveRequest: (values) => refundAdviceToHoApi.save(toRefundAdviceToHoRequest(values, selected.map((row) => row.id))),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => refundAdviceToHoApi.details(cleanParams({ sortBy: values.sortBy })),
    onDetails: (data, form) => {
      const details = data as RefundAdviceToHoDetails | null;
      void form;
      setRows(details?.rows ?? []);
      setSelected([]);
    },
    afterSave: ({ form }) => {
      form.reset(defaultValues);
      setRows([]);
      setSelected([]);
    },
  });
  return { entry, rows, selected, setSelected };
}
