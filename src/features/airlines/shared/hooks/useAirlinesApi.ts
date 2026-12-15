import { useApi, type ApiHook } from "@/shared/hooks";
import type { ApiModule } from "@/shared/types";

// =====================================================================
// Airlines module cha API hook (Phase 14: module-wise useApi).
// Airlines madhil pratyek screen ha hook (kiva ha module nav) vaparte:
//
//   const api = useAirlinesApi();
//   api.post("save", myApi.save(body));
//   useEntryForm({ module: AIRLINES_API_MODULE, ... })
//   useReportScreen({ module: AIRLINES_API_MODULE, ... })
//   <ReportDownloadButtons module={AIRLINES_API_MODULE} ... />
//
// Kaam shared/hooks/useApi.ts madhla engine ch karto (state, cancel, double click);
// ha hook fakt "airlines" module jodto:
// - .env madhe VITE_API_BASE_URL_AIRLINES dila tar Airlines che sagle calls tya server var
// - error madhe module: "airlines" (kontya module madhe error aala te samajta)
// =====================================================================

export const AIRLINES_API_MODULE: ApiModule = "airlines";

export function useAirlinesApi(): ApiHook {
  return useApi({ module: AIRLINES_API_MODULE });
}
