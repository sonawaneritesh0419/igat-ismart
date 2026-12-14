import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { subsequentKnockOffApi } from "../api/subsequentKnockOffApi";
import { toSubsequentKnockOffRequest } from "../api/subsequentKnockOffMappers";
import { defaultValues } from "../constants/subsequentKnockOffConstants";
import type { SubsequentKnockOffDetails, SubsequentKnockOffFormValues, SubsequentKnockOffLine, SubsequentKnockOffResponse } from "../types/subsequentKnockOff.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useSubsequentKnockOff() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const [rows, setRows] = useState<SubsequentKnockOffLine[]>([]);
  const [selected, setSelected] = useState<SubsequentKnockOffLine[]>([]);
  const entry = useEntryForm<SubsequentKnockOffFormValues, SubsequentKnockOffResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Subsequent knock off",
    saveRequest: (values) => subsequentKnockOffApi.save(toSubsequentKnockOffRequest(values, selected.map((row) => row.id))),
    // Get details: nivadlele filters pathvun oli server kadun
    detailsRequest: (values) => subsequentKnockOffApi.details(cleanParams({ agent: values.agent, adjustmentType: values.adjustmentType, documentType: values.documentType, documentNumber: values.documentNumber })),
    onDetails: (data, form) => {
      const details = data as SubsequentKnockOffDetails | null;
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
  return { entry, lookups: { agents }, rows, selected, setSelected };
}
