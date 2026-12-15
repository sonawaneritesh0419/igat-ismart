import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { CARGO_API_MODULE } from "@/features/cargo/shared";
import { adviceToHoApi } from "../api/adviceToHoApi";
import { toAdviceToHoRequest } from "../api/adviceToHoMappers";
import { defaultValues } from "../constants/adviceToHoConstants";
import type { AdviceToHoDetails, AdviceToHoFormValues, AdviceToHoLine, AdviceToHoResponse } from "../types/adviceToHo.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useAdviceToHo() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const [rows, setRows] = useState<AdviceToHoLine[]>([]);
  const [selected, setSelected] = useState<AdviceToHoLine[]>([]);
  const entry = useEntryForm<AdviceToHoFormValues, AdviceToHoResponse>({
    module: CARGO_API_MODULE,
    defaultValues,
    documentLabel: "Advice to HO",
    saveRequest: (values) => adviceToHoApi.save(toAdviceToHoRequest(values, selected.map((row) => row.id))),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => adviceToHoApi.details(cleanParams({ airline: values.airline, agent: values.agent })),
    onDetails: (data, form) => {
      const details = data as AdviceToHoDetails | null;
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
  return { entry, lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, agents }, rows, selected, setSelected };
}
