import { lazy } from "react";
import { buildRoutes, type PageMap } from "./buildRoutes";

// Pages for the Airlines module.
// Paths and permissions come from the route registry (shared/constants/routes.ts).
// This file only maps route IDs to their lazy-loaded pages.

const pages: PageMap = {
  "airlines.ticket-inventory-receipt": lazy(() => import("@/pages/airlines/passenger-billing/TicketInventoryReceiptPage")),
  "airlines.sale-invoice": lazy(() => import("@/pages/airlines/passenger-billing/SaleInvoicePage")),
  "airlines.ticket-details": lazy(() => import("@/pages/airlines/passenger-billing/TicketDetailsPage")),
  "airlines.reissue-invoice": lazy(() => import("@/pages/airlines/passenger-billing/ReissueInvoicePage")),
  "airlines.refund-credit-note": lazy(() => import("@/pages/airlines/passenger-billing/RefundCreditNotePage")),
  "airlines.refund-advice-to-ho": lazy(() => import("@/pages/airlines/passenger-billing/RefundAdviceToHoPage")),
  "airlines.counter-void": lazy(() => import("@/pages/airlines/passenger-billing/CounterVoidPage")),
  "airlines.cash-receipt": lazy(() => import("@/pages/airlines/receipts-payments/CashReceiptPage")),
  "airlines.bank-receipt": lazy(() => import("@/pages/airlines/receipts-payments/BankReceiptPage")),
  "airlines.cash-payment": lazy(() => import("@/pages/airlines/receipts-payments/CashPaymentPage")),
  "airlines.mco-credit-note": lazy(() => import("@/pages/airlines/receipts-payments/McoCreditNotePage")),
  "airlines.pay-in-slip": lazy(() => import("@/pages/airlines/receipts-payments/PayInSlipPage")),
  "airlines.daily-collection-report": lazy(() => import("@/pages/airlines/receipts-payments/DailyCollectionReportPage")),
  "airlines.pis-summary": lazy(() => import("@/pages/airlines/receipts-payments/PisSummaryPage")),
  "airlines.charge-slip": lazy(() => import("@/pages/airlines/receipts-payments/ChargeSlipPage")),
  "airlines.charge-slip-statement": lazy(() => import("@/pages/airlines/receipts-payments/ChargeSlipStatementPage")),
  "airlines.charge-slip-decline": lazy(() => import("@/pages/airlines/receipts-payments/ChargeSlipDeclinePage")),
  "airlines.cheque-dishonour": lazy(() => import("@/pages/airlines/receipts-payments/ChequeDishonourPage")),
  "airlines.cheque-return": lazy(() => import("@/pages/airlines/receipts-payments/ChequeReturnPage")),
  "airlines.short-and-excess": lazy(() => import("@/pages/airlines/receipts-payments/ShortAndExcessPage")),
  "airlines.journal-voucher": lazy(() => import("@/pages/airlines/receipts-payments/JournalVoucherPage")),
  "airlines.refund-account-summary": lazy(() => import("@/pages/airlines/receipts-payments/RefundAccountSummaryPage")),
  "airlines.psr-finalization": lazy(() => import("@/pages/airlines/commissions-approvals/PsrFinalizationPage")),
  "airlines.or-commission": lazy(() => import("@/pages/airlines/commissions-approvals/OrCommissionPage")),
  "airlines.gsa-calculation": lazy(() => import("@/pages/airlines/commissions-approvals/GsaCalculationPage")),
  "airlines.tds-calculation": lazy(() => import("@/pages/airlines/commissions-approvals/TdsCalculationPage")),
  "airlines.subsequent-knock-off": lazy(() => import("@/pages/airlines/commissions-approvals/SubsequentKnockOffPage")),
  "airlines.adhoc-deal-approval": lazy(() => import("@/pages/airlines/commissions-approvals/AdhocDealApprovalPage")),
  "airlines.payment-of-credit-notes": lazy(() => import("@/pages/airlines/commissions-approvals/PaymentOfCreditNotesPage")),
  "airlines.incentive-payable": lazy(() => import("@/pages/airlines/commissions-approvals/IncentivePayablePage")),
  "airlines.query": lazy(() => import("@/pages/airlines/reporting-configuration/QueryPage")),
  "airlines.data-listing": lazy(() => import("@/pages/airlines/reporting-configuration/DataListingPage")),
  "airlines.psr-download": lazy(() => import("@/pages/airlines/reporting-configuration/PsrDownloadPage")),
  "airlines.psr-report": lazy(() => import("@/pages/airlines/reporting-configuration/PsrReportPage")),
  "airlines.reprint": lazy(() => import("@/pages/airlines/reporting-configuration/ReprintPage")),
  "airlines.updations": lazy(() => import("@/pages/airlines/reporting-configuration/UpdationsPage")),
  "airlines.parametric-setup": lazy(() => import("@/pages/airlines/reporting-configuration/ParametricSetupPage")),
};

export const airlinesRoutes = buildRoutes("airlines", pages);
