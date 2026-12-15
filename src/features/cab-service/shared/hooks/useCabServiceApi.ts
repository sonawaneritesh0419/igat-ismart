import { useApi, type ApiHook } from "@/shared/hooks";
import type { ApiModule } from "@/shared/types";

// =====================================================================
// Cab Service module cha API hook (Phase 14: module-wise useApi).
// Cab Service madhil pratyek screen ha hook (kiva ha module nav) vaparte:
//
//   const api = useCabServiceApi();
//   api.post("save", myApi.save(body));
//   useEntryForm({ module: CAB_SERVICE_API_MODULE, ... })
//   useReportScreen({ module: CAB_SERVICE_API_MODULE, ... })
//   <ReportDownloadButtons module={CAB_SERVICE_API_MODULE} ... />
//
// Kaam shared/hooks/useApi.ts madhla engine ch karto (state, cancel, double click);
// ha hook fakt "cab-service" module jodto:
// - .env madhe VITE_API_BASE_URL_CAB_SERVICE dila tar Cab Service che sagle calls tya server var
// - error madhe module: "cab-service" (kontya module madhe error aala te samajta)
// =====================================================================

export const CAB_SERVICE_API_MODULE: ApiModule = "cab-service";

export function useCabServiceApi(): ApiHook {
  return useApi({ module: CAB_SERVICE_API_MODULE });
}
