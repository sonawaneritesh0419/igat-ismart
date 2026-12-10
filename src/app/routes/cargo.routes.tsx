import { lazy } from "react";
import { buildRoutes, type PageMap } from "./buildRoutes";

// Pages for the Cargo module.
// Paths and permissions come from the route registry (shared/constants/routes.ts).
// This file only maps route IDs to their lazy-loaded pages.


const pages: PageMap = {
  "cargo.fortnight-incentive-receivable-rate": lazy(() => import("@/pages/cargo/inventory-management/FortnightIncentiveReceivableRatePage")),
  "cargo.awb-inventory-receipt-at-ho": lazy(() => import("@/pages/cargo/inventory-management/AwbInventoryReceiptAtHoPage")),
  "cargo.stock-transfer-to-location": lazy(() => import("@/pages/cargo/inventory-management/StockTransferToLocationPage")),
  "cargo.stock-transfer-to-iata-agent": lazy(() => import("@/pages/cargo/inventory-management/StockTransferToIataAgentPage")),
  "cargo.stock-surrender": lazy(() => import("@/pages/cargo/inventory-management/StockSurrenderPage")),
  "cargo.stock-surrender-to-airline": lazy(() => import("@/pages/cargo/inventory-management/StockSurrenderToAirlinePage")),
  "cargo.awb-entry": lazy(() => import("@/pages/cargo/billing-collections/AwbEntryPage")),
  "cargo.csr-to-airlines": lazy(() => import("@/pages/cargo/billing-collections/CsrToAirlinesPage")),
  "cargo.csr-to-agent": lazy(() => import("@/pages/cargo/billing-collections/CsrToAgentPage")),
  "cargo.advice-to-ho": lazy(() => import("@/pages/cargo/billing-collections/AdviceToHoPage")),
  "cargo.cash-receipt": lazy(() => import("@/pages/cargo/billing-collections/CashReceiptPage")),
  "cargo.bank-receipt": lazy(() => import("@/pages/cargo/billing-collections/BankReceiptPage")),
  "cargo.cash-payment": lazy(() => import("@/pages/cargo/billing-collections/CashPaymentPage")),
  "cargo.cheque-dishonour": lazy(() => import("@/pages/cargo/billing-collections/ChequeDishonourPage")),
  "cargo.payment-against-fc": lazy(() => import("@/pages/cargo/billing-collections/PaymentAgainstFcPage")),
  "cargo.pay-in-slip": lazy(() => import("@/pages/cargo/billing-collections/PayInSlipPage")),
  "cargo.pis-summary": lazy(() => import("@/pages/cargo/billing-collections/PisSummaryPage")),
  "cargo.daily-collection-report": lazy(() => import("@/pages/cargo/billing-collections/DailyCollectionReportPage")),
  "cargo.incentive-receivable": lazy(() => import("@/pages/cargo/finance-incentives/IncentiveReceivablePage")),
  "cargo.incentive-payable": lazy(() => import("@/pages/cargo/finance-incentives/IncentivePayablePage")),
  "cargo.subsequent-knock-off": lazy(() => import("@/pages/cargo/finance-incentives/SubsequentKnockOffPage")),
  "cargo.payment-of-agent-credit-notes": lazy(() => import("@/pages/cargo/finance-incentives/PaymentOfAgentCreditNotesPage")),
  "cargo.cass-awb-entry": lazy(() => import("@/pages/cargo/finance-incentives/CassAwbEntryPage")),
  "cargo.cargo-charges-correction-advice": lazy(() => import("@/pages/cargo/finance-incentives/CargoChargesCorrectionAdvicePage")),
  "cargo.manifest-entry": lazy(() => import("@/pages/cargo/import-delivery/ManifestEntryPage")),
  "cargo.import-awb": lazy(() => import("@/pages/cargo/import-delivery/ImportAwbPage")),
  "cargo.delivery-order-entry": lazy(() => import("@/pages/cargo/import-delivery/DeliveryOrderEntryPage")),
  "cargo.awb-list-view": lazy(() => import("@/pages/cargo/import-delivery/AwbListPage")),
  "cargo.awb-report": lazy(() => import("@/pages/cargo/import-delivery/AwbReportPage")),
  "cargo.data-listing": lazy(() => import("@/pages/cargo/reporting-configuration/DataListingPage")),
  "cargo.query": lazy(() => import("@/pages/cargo/reporting-configuration/QueryPage")),
  "cargo.reprint": lazy(() => import("@/pages/cargo/reporting-configuration/ReprintPage")),
  "cargo.parametric-setup": lazy(() => import("@/pages/cargo/reporting-configuration/ParametricSetupPage")),
  "cargo.updations": lazy(() => import("@/pages/cargo/reporting-configuration/UpdationsPage")),
};

export const cargoRoutes = buildRoutes("cargo", pages);
