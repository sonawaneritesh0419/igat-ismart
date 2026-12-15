import { useApi, type ApiHook } from "@/shared/hooks";
import type { ApiModule } from "@/shared/types";

// =====================================================================
// Masters & Common module cha API hook (Phase 14: module-wise useApi).
// Masters & Common madhil pratyek screen ha hook (kiva ha module nav) vaparte:
//
//   const api = useMastersApi();
//   api.post("save", myApi.save(body));
//   useEntryForm({ module: MASTERS_API_MODULE, ... })
//   useReportScreen({ module: MASTERS_API_MODULE, ... })
//   <ReportDownloadButtons module={MASTERS_API_MODULE} ... />
//
// Kaam shared/hooks/useApi.ts madhla engine ch karto (state, cancel, double click);
// ha hook fakt "masters" module jodto:
// - .env madhe VITE_API_BASE_URL_MASTERS dila tar Masters & Common che sagle calls tya server var
// - error madhe module: "masters" (kontya module madhe error aala te samajta)
// =====================================================================

export const MASTERS_API_MODULE: ApiModule = "masters";

export function useMastersApi(): ApiHook {
  return useApi({ module: MASTERS_API_MODULE });
}
