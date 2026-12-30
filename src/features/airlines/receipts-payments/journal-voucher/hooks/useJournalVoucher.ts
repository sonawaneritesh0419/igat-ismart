import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { journalVoucherApi } from "../api/journalVoucherApi";
import { prepareJournalVoucherPayload, toJournalVoucherRequest } from "../api/journalVoucherMappers";
import { defaultValues } from "../constants/journalVoucherConstants";
import type { JournalVoucherFormValues, JournalVoucherResponse } from "../types/journalVoucher.types";
import { logJournalVoucherEvent, logJournalVoucherPayload } from "../utils/journalVoucherEvents";

// Page hook: form, lookups and save in one place. The screen has no Axios call or URL.
export function useJournalVoucher() {
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const costCentres = useLookup("cost-centres", ENDPOINTS.costCentres);
  const entry = useEntryForm<JournalVoucherFormValues, JournalVoucherResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Journal voucher",
    // Money screen: ask before saving
    confirmBeforeSave: true,
    saveRequest: (values) => logJournalVoucherEvent("Submit", journalVoucherApi.save(toJournalVoucherRequest(values))),
    // Runs only after a successful save: log the complete payload, then reset the form
    afterSave: ({ form, response, values }) => {
      logJournalVoucherPayload(prepareJournalVoucherPayload(values), response);
      form.reset(defaultValues);
    },
  });
  return { entry, lookups: { accounts, costCentres: { options: costCentres.data ?? [], loading: costCentres.isLoading } } };
}
