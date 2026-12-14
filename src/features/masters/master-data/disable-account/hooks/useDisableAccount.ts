import { ENDPOINTS } from "@/shared/api";
import { fillFormValues, useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { disableAccountApi } from "../api/disableAccountApi";
import { toDisableAccountRequest } from "../api/disableAccountMappers";
import { defaultValues } from "../constants/disableAccountConstants";
import type { DisableAccountDetails, DisableAccountFormValues, DisableAccountResponse } from "../types/disableAccount.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useDisableAccount() {
  const agents = useSearchLookup("agents", ENDPOINTS.agents);
  const locations = useLookup("locations", ENDPOINTS.locations);
  const entry = useEntryForm<DisableAccountFormValues, DisableAccountResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Disable account",
    saveRequest: (values) => disableAccountApi.save(toDisableAccountRequest(values)),
    // Get details: debtor pathvun baki mahiti server kadun
    detailsRequest: (values) => disableAccountApi.details(cleanParams({ debtor: values.debtor })),
    onDetails: (data, form) => {
      const details = data as DisableAccountDetails | null;
      fillFormValues(form, details?.values);
    },
  });
  return { entry, lookups: { agents, locations: { options: locations.data ?? [], loading: locations.isLoading } } };
}
