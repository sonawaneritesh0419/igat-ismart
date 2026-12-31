import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { subsequentKnockOffApi } from "../api/subsequentKnockOffApi";
import { prepareSubsequentKnockOffPayload, toSubsequentKnockOffRequest } from "../api/subsequentKnockOffMappers";
import { defaultValues } from "../constants/subsequentKnockOffConstants";
import type { SubsequentKnockOffDetails, SubsequentKnockOffFormValues, SubsequentKnockOffLine, SubsequentKnockOffResponse } from "../types/subsequentKnockOff.types";
import { logSubsequentKnockOffEvent, logSubsequentKnockOffPayload } from "../utils/subsequentKnockOffEvents";

// Page hook: form, lookups, Get details and save in one place. The screen has no Axios call or URL.
export function useSubsequentKnockOff() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const [rows, setRows] = useState<SubsequentKnockOffLine[]>([]);
  const [selected, setSelected] = useState<SubsequentKnockOffLine[]>([]);
  const selectedIds = selected.map((row) => row.id);
  const entry = useEntryForm<SubsequentKnockOffFormValues, SubsequentKnockOffResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Subsequent knock off",
    saveRequest: (values) => logSubsequentKnockOffEvent("Submit", subsequentKnockOffApi.save(toSubsequentKnockOffRequest(values, selectedIds))),
    // Get details: send the filters, the server returns the rows
    detailsRequest: (values) => logSubsequentKnockOffEvent("Get details", subsequentKnockOffApi.details(cleanParams({ agent: values.agent, adjustmentType: values.adjustmentType, documentType: values.documentType, documentNumber: values.documentNumber }))),
    onDetails: (data) => {
      setRows((data as SubsequentKnockOffDetails | null)?.rows ?? []);
      setSelected([]);
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logSubsequentKnockOffPayload(prepareSubsequentKnockOffPayload(values, selectedIds), response);
      form.reset(defaultValues);
      setRows([]);
      setSelected([]);
    },
  });

  // Cancel also clears the rows from Get details
  const cancel = () => {
    entry.cancel();
      setRows([]);
      setSelected([]);
  };

  return { entry, lookups: { agents }, rows, selected, setSelected, cancel };
}
