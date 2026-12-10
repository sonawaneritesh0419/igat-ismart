import { lazy } from "react";
import { buildRoutes, type PageMap } from "./buildRoutes";

// Pages for the Cab Service module.
// Paths and permissions come from the route registry (shared/constants/routes.ts).
// This file only maps route IDs to their lazy-loaded pages.


const pages: PageMap = {
  "cab-service.hertz-invoice": lazy(() => import("@/pages/cab-service/HertzInvoicePage")),
  "cab-service.jetstar-receipt": lazy(() => import("@/pages/cab-service/JetstarReceiptPage")),
  "cab-service.jetstar-refund": lazy(() => import("@/pages/cab-service/JetstarRefundPage")),
  "cab-service.manto-airline-receipt": lazy(() => import("@/pages/cab-service/MantoAirlineReceiptPage")),
};

export const cabServiceRoutes = buildRoutes("cab-service", pages);
