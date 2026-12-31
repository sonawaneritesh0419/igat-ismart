import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { QueryPayload } from "../types/query.types";

// Page events: Airlines > Reporting & configuration > Query
// Alert + console.log before each request, and the API-ready payload after Show.
export const QUERY_PAGE = "Airlines > Reporting & configuration > Query";

const logger = createPageLogger(QUERY_PAGE, "Query");

export const logQueryEvent = logger.logEvent;
export const logQueryPayload = (payload: QueryPayload) => logger.logPayload(payload);
