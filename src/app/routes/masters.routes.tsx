import { lazy } from "react";
import { buildRoutes, type PageMap } from "./buildRoutes";

// Pages for the Masters module.
// Paths and permissions come from the route registry (shared/constants/routes.ts).
// This file only maps route IDs to their lazy-loaded pages.


const pages: PageMap = {
  "masters.debtor-creation": lazy(() => import("@/pages/masters/master-data/DebtorCreationPage")),
  "masters.zone-entry": lazy(() => import("@/pages/masters/master-data/ZoneEntryPage")),
  "masters.deal-entry": lazy(() => import("@/pages/masters/master-data/DealEntryPage")),
  "masters.disable-account": lazy(() => import("@/pages/masters/master-data/DisableAccountPage")),
  "masters.airline-creation": lazy(() => import("@/pages/masters/master-data/AirlineCreationPage")),
  "masters.airline-taxes": lazy(() => import("@/pages/masters/master-data/AirlineTaxesPage")),
  "masters.reissue-charges": lazy(() => import("@/pages/masters/master-data/ReissueChargesPage")),
  "masters.sun-codes": lazy(() => import("@/pages/masters/master-data/SunCodesPage")),
  "masters.psr-reporting-setup": lazy(() => import("@/pages/masters/master-data/PsrReportingSetupPage")),
  "masters.paid-due-to-carrier": lazy(() => import("@/pages/masters/master-data/PaidDueToCarrierPage")),
  "masters.cargo-rate-types": lazy(() => import("@/pages/masters/master-data/CargoRateTypesPage")),
  "masters.employee-access": lazy(() => import("@/pages/masters/employees-access/EmployeeAccessPage")),
  "masters.employee-creation": lazy(() => import("@/pages/masters/employees-access/EmployeeCreationPage")),
  "masters.employee-disable": lazy(() => import("@/pages/masters/employees-access/EmployeeDisablePage")),
  "masters.change-password": lazy(() => import("@/pages/masters/employees-access/ChangePasswordPage")),
  "masters.sun-interface": lazy(() => import("@/pages/masters/SunInterfacePage")),
  "masters.broadcasting": lazy(() => import("@/pages/masters/BroadcastingPage")),
};

export const mastersRoutes = buildRoutes("masters", pages);
