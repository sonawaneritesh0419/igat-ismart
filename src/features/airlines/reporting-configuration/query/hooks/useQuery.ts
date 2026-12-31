import { useReportScreen } from "@/shared/hooks";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { queryApi } from "../api/queryApi";
import { prepareQueryPayload } from "../api/queryMappers";
import { defaultFilters } from "../constants/queryConstants";
import type { QueryFilters, QueryRow } from "../types/query.types";
import { logQueryEvent, logQueryPayload } from "../utils/queryEvents";

// Report hook: on Show the server returns the result page by page.
export function useQuery() {

  const report = useReportScreen<QueryFilters, QueryRow>({
    module: AIRLINES_API_MODULE,
    defaultFilters,
    request: (params) => {
      const payload = prepareQueryPayload(params);
      logQueryPayload(payload);
      return logQueryEvent("Show", queryApi.list(payload.data as typeof params));
    },
  });
  return { report };
}
