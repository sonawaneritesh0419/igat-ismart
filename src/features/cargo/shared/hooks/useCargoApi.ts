import { useApi, type ApiHook } from "@/shared/hooks";
import type { ApiModule } from "@/shared/types";

// =====================================================================
// Cargo module cha API hook (Phase 14: module-wise useApi).
// Cargo madhil pratyek screen ha hook (kiva ha module nav) vaparte:
//
//   const api = useCargoApi();
//   api.post("save", myApi.save(body));
//   useEntryForm({ module: CARGO_API_MODULE, ... })
//   useReportScreen({ module: CARGO_API_MODULE, ... })
//   <ReportDownloadButtons module={CARGO_API_MODULE} ... />
//
// Kaam shared/hooks/useApi.ts madhla engine ch karto (state, cancel, double click);
// ha hook fakt "cargo" module jodto:
// - .env madhe VITE_API_BASE_URL_CARGO dila tar Cargo che sagle calls tya server var
// - error madhe module: "cargo" (kontya module madhe error aala te samajta)
// =====================================================================

export const CARGO_API_MODULE: ApiModule = "cargo";

export function useCargoApi(): ApiHook {
  return useApi({ module: CARGO_API_MODULE });
}
