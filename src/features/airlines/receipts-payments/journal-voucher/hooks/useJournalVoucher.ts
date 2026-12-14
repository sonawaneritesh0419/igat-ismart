import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { journalVoucherApi } from "../api/journalVoucherApi";
import { toJournalVoucherRequest } from "../api/journalVoucherMappers";
import { defaultValues } from "../constants/journalVoucherConstants";
import type { JournalVoucherFormValues, JournalVoucherResponse } from "../types/journalVoucher.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useJournalVoucher() {
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const costCentres = useLookup("cost-centres", ENDPOINTS.costCentres);
  const entry = useEntryForm<JournalVoucherFormValues, JournalVoucherResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Journal voucher",
    // Paise cha screen: save aadhi vicharto (doc section 7)
    confirmBeforeSave: true,
    saveRequest: (values) => journalVoucherApi.save(toJournalVoucherRequest(values)),
  });
  return { entry, lookups: { accounts, costCentres: { options: costCentres.data ?? [], loading: costCentres.isLoading } } };
}
