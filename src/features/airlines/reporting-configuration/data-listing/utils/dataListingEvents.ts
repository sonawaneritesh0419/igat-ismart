import { createPageLogger } from "@/features/airlines/shared/utils/pageLogger";
import type { DataListingPayload } from "../types/dataListing.types";

// Page events: Airlines > Reporting & configuration > Data listing
// Alert + console.log before each request, and the API-ready payload after Show.
export const DATA_LISTING_PAGE = "Airlines > Reporting & configuration > Data listing";

const logger = createPageLogger(DATA_LISTING_PAGE, "Data listing");

export const logDataListingEvent = logger.logEvent;
export const logDataListingPayload = (payload: DataListingPayload) => logger.logPayload(payload);
