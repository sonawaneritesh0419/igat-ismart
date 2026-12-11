import { ENDPOINTS } from "@/shared/api";
import { useLookup } from "@/shared/hooks";

// Airlines list: Airlines module chya anek screens var (cache, ekda call)
export function useAirlines() {
  return useLookup("airlines", ENDPOINTS.airlines);
}
