import { useEffect, useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { fillFormValues, useEntryForm, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { disableAccountApi } from "../api/disableAccountApi";
import { fromDisableAccountDetails, prepareDisableAccountPayload, toDisableAccountRequest } from "../api/disableAccountMappers";
import { defaultValues } from "../constants/disableAccountConstants";
import type { DisableAccountDetails, DisableAccountFormValues, DisableAccountResponse } from "../types/disableAccount.types";
import { logDisableAccountEvent, logDisableAccountPayload } from "../utils/disableAccountEvents";

// Page hook: form, lookups, Get details and save in one place. The screen has no Axios call or URL.
export function useDisableAccount() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  // As in the old screen, the Account status checkbox is locked until details are loaded
  const [detailsLoaded, setDetailsLoaded] = useState(false);
  const entry = useEntryForm<DisableAccountFormValues, DisableAccountResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Disable account",
    saveRequest: (values) => logDisableAccountEvent("Submit", disableAccountApi.save(toDisableAccountRequest(values))),
    // Get details: send the debtor code, the server returns the rest of the account data
    detailsRequest: (values) => logDisableAccountEvent("Get details", disableAccountApi.details(cleanParams({ debtor: values.debtor }))),
    onDetails: (data, form) => {
      fillFormValues(form, fromDisableAccountDetails(data as DisableAccountDetails | null));
      setDetailsLoaded(true);
    },
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logDisableAccountPayload(prepareDisableAccountPayload(values), response);
      form.reset(defaultValues);
      setDetailsLoaded(false);
    },
  });
  // Lock the checkbox again when the debtor changes or the form is reset (Cancel / after save)
  useEffect(() => {
    const subscription = entry.form.watch((_values, info) => {
      if (!info.name || info.name === "debtor") setDetailsLoaded(false);
    });
    return () => subscription.unsubscribe();
  }, [entry.form]);

  return { entry, detailsLoaded, lookups: { agents } };
}
