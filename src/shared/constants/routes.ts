import type { Permission } from "./permissions";

// =====================================================================
// Route registry: sarva routes chi EKACH list (doc section 6).
// Router (app/routes/*.routes.tsx) aani sidebar menu doghehi hich list vapartat,
// mhanun URL, menu aani permissions kadhich ekmekanpasun vegle hot nahit.
//
// Lazy page imports ithe nahit: shared/ he pages/ import karu shakat nahi
// (doc section 4, rule 1). Te app/routes/*.routes.tsx madhe aahet.
// =====================================================================


// =====================================================================
// Route registry: A single list of all application routes.
// Both the Router (app/routes/*.routes.tsx) and the sidebar menu use this list.
// This keeps URLs, menu items, and permissions consistent across the app.
//
// Lazy page imports are not included here because shared/ cannot import pages/
// They are handled in app/routes/*.routes.tsx.
// =====================================================================

export const ROUTE_PATHS = {
  login: "/login",
  dashboard: "/dashboard",
  profile: "/profile",
  unauthorized: "/unauthorized",
} as const;

export type ModuleId = "common" | "airlines" | "cargo" | "cab-service" | "masters";

export type RouteEntry = {
  id: string;
  path: string;
  label: string;
  module: ModuleId;
  category?: string;
  // Requires all listed permissions. An empty list allows every logged-in user.
  permissions: Permission[];
  legacy?: boolean;
  // true: Allows access even when the user is not logged in (only for the Login page).
  public?: boolean;
};

export const MODULE_LABELS: Record<Exclude<ModuleId, "common">, string> = {
  "airlines": "Airlines",
  "cargo": "Cargo",
  "cab-service": "Cab Service",
  "masters": "Masters & Common",
};

export const CATEGORY_LABELS: Record<string, string> = {
  "passenger-billing": "Passenger Billing",
  "receipts-payments": "Receipts & payments",
  "commissions-approvals": "Commissions & approvals",
  "reporting-configuration": "Reporting & configuration",
  "inventory-management": "Inventory Management",
  "billing-collections": "Billing & Collections",
  "finance-incentives": "Finance & Incentives",
  "import-delivery": "Import & Delivery",
  "cab-specialised-airline-services": "Cab & specialised airline services",
  "master-data": "Master Data",
  "employees-access": "Employees & Access",
};

// 94 screens in total: 2 fixed pages and 92 module pages.
export const routeRegistry: RouteEntry[] = [
  { id: "login", path: ROUTE_PATHS.login, label: "Login", module: "common", permissions: [], public: true },
  { id: "dashboard", path: ROUTE_PATHS.dashboard, label: "Home", module: "common", permissions: [] },
  { id: "airlines.ticket-inventory-receipt", path: "/airlines/passenger-billing/ticket-inventory-receipt", label: "Ticket inventory receipt", module: "airlines", category: "passenger-billing", permissions: ["airlines:access", "transaction:view"], legacy: true },
  { id: "airlines.sale-invoice", path: "/airlines/passenger-billing/sale-invoice", label: "Sale invoice", module: "airlines", category: "passenger-billing", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.ticket-details", path: "/airlines/passenger-billing/ticket-details", label: "Ticket details", module: "airlines", category: "passenger-billing", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.reissue-invoice", path: "/airlines/passenger-billing/reissue-invoice", label: "Reissue invoice", module: "airlines", category: "passenger-billing", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.refund-credit-note", path: "/airlines/passenger-billing/refund-credit-note", label: "Refund / credit note", module: "airlines", category: "passenger-billing", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.refund-advice-to-ho", path: "/airlines/passenger-billing/refund-advice-to-ho", label: "Refund advice to HO", module: "airlines", category: "passenger-billing", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.counter-void", path: "/airlines/passenger-billing/counter-void", label: "Counter void", module: "airlines", category: "passenger-billing", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.cash-receipt", path: "/airlines/receipts-payments/cash-receipt", label: "Cash receipt", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.bank-receipt", path: "/airlines/receipts-payments/bank-receipt", label: "Bank receipt", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.cash-payment", path: "/airlines/receipts-payments/cash-payment", label: "Cash payment", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.mco-credit-note", path: "/airlines/receipts-payments/mco-credit-note", label: "MCO credit note", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.pay-in-slip", path: "/airlines/receipts-payments/pay-in-slip", label: "Pay-in slip", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.daily-collection-report", path: "/airlines/receipts-payments/daily-collection-report", label: "Daily collection report", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "report:view"] },
  { id: "airlines.pis-summary", path: "/airlines/receipts-payments/pis-summary", label: "PIS summary", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "report:view"] },
  { id: "airlines.charge-slip", path: "/airlines/receipts-payments/charge-slip", label: "Charge slip", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.charge-slip-statement", path: "/airlines/receipts-payments/charge-slip-statement", label: "Charge slip statement", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "report:view"] },
  { id: "airlines.charge-slip-decline", path: "/airlines/receipts-payments/charge-slip-decline", label: "Charge slip decline", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.cheque-dishonour", path: "/airlines/receipts-payments/cheque-dishonour", label: "Cheque dishonour", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.cheque-return", path: "/airlines/receipts-payments/cheque-return", label: "Cheque return", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.short-and-excess", path: "/airlines/receipts-payments/short-and-excess", label: "Short and excess", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.journal-voucher", path: "/airlines/receipts-payments/journal-voucher", label: "Journal voucher", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.refund-account-summary", path: "/airlines/receipts-payments/refund-account-summary", label: "Refund account summary", module: "airlines", category: "receipts-payments", permissions: ["airlines:access", "report:view"] },
  { id: "airlines.psr-finalization", path: "/airlines/commissions-approvals/psr-finalization", label: "PSR finalization", module: "airlines", category: "commissions-approvals", permissions: ["airlines:access", "transaction:view"], legacy: true },
  { id: "airlines.or-commission", path: "/airlines/commissions-approvals/or-commission", label: "OR commission", module: "airlines", category: "commissions-approvals", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.gsa-calculation", path: "/airlines/commissions-approvals/gsa-calculation", label: "GSA calculation", module: "airlines", category: "commissions-approvals", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.tds-calculation", path: "/airlines/commissions-approvals/tds-calculation", label: "TDS calculation", module: "airlines", category: "commissions-approvals", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.subsequent-knock-off", path: "/airlines/commissions-approvals/subsequent-knock-off", label: "Subsequent knock off", module: "airlines", category: "commissions-approvals", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.adhoc-deal-approval", path: "/airlines/commissions-approvals/adhoc-deal-approval", label: "Adhoc deal approval", module: "airlines", category: "commissions-approvals", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.payment-of-credit-notes", path: "/airlines/commissions-approvals/payment-of-credit-notes", label: "Payment of credit notes", module: "airlines", category: "commissions-approvals", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.incentive-payable", path: "/airlines/commissions-approvals/incentive-payable", label: "Incentive payable", module: "airlines", category: "commissions-approvals", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.query", path: "/airlines/reporting-configuration/query", label: "Query", module: "airlines", category: "reporting-configuration", permissions: ["airlines:access", "report:view"] },
  { id: "airlines.data-listing", path: "/airlines/reporting-configuration/data-listing", label: "Data listing", module: "airlines", category: "reporting-configuration", permissions: ["airlines:access", "report:view"] },
  { id: "airlines.psr-download", path: "/airlines/reporting-configuration/psr-download", label: "PSR download", module: "airlines", category: "reporting-configuration", permissions: ["airlines:access", "transaction:view"] },
  { id: "airlines.psr-report", path: "/airlines/reporting-configuration/psr-report", label: "PSR report", module: "airlines", category: "reporting-configuration", permissions: ["airlines:access", "report:view"] },
  { id: "airlines.reprint", path: "/airlines/reporting-configuration/reprint", label: "Reprint", module: "airlines", category: "reporting-configuration", permissions: ["airlines:access", "report:view"] },
  { id: "airlines.updations", path: "/airlines/reporting-configuration/updations", label: "Updations", module: "airlines", category: "reporting-configuration", permissions: ["airlines:access", "config:view"] },
  { id: "airlines.parametric-setup", path: "/airlines/reporting-configuration/parametric-setup", label: "Parametric setup", module: "airlines", category: "reporting-configuration", permissions: ["airlines:access", "config:view"] },
  { id: "cargo.fortnight-incentive-receivable-rate", path: "/cargo/inventory-management/fortnight-incentive-receivable-rate", label: "Fortnight incentive receivable rate", module: "cargo", category: "inventory-management", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.awb-inventory-receipt-at-ho", path: "/cargo/inventory-management/awb-inventory-receipt-at-ho", label: "AWB inventory receipt at HO", module: "cargo", category: "inventory-management", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.stock-transfer-to-location", path: "/cargo/inventory-management/stock-transfer-to-location", label: "Stock transfer to location", module: "cargo", category: "inventory-management", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.stock-transfer-to-iata-agent", path: "/cargo/inventory-management/stock-transfer-to-iata-agent", label: "Stock transfer to IATA agent", module: "cargo", category: "inventory-management", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.stock-surrender", path: "/cargo/inventory-management/stock-surrender", label: "Stock surrender", module: "cargo", category: "inventory-management", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.stock-surrender-to-airline", path: "/cargo/inventory-management/stock-surrender-to-airline", label: "Stock surrender to airline", module: "cargo", category: "inventory-management", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.awb-entry", path: "/cargo/billing-collections/awb-entry", label: "AWB entry", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.csr-to-airlines", path: "/cargo/billing-collections/csr-to-airlines", label: "CSR to airlines", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.csr-to-agent", path: "/cargo/billing-collections/csr-to-agent", label: "CSR to agent", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "report:view"] },
  { id: "cargo.advice-to-ho", path: "/cargo/billing-collections/advice-to-ho", label: "Advice to HO", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.cash-receipt", path: "/cargo/billing-collections/cash-receipt", label: "Cash receipt", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.bank-receipt", path: "/cargo/billing-collections/bank-receipt", label: "Bank receipt", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.cash-payment", path: "/cargo/billing-collections/cash-payment", label: "Cash payment", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.cheque-dishonour", path: "/cargo/billing-collections/cheque-dishonour", label: "Cheque dishonour", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.payment-against-fc", path: "/cargo/billing-collections/payment-against-fc", label: "Payment against FC", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.pay-in-slip", path: "/cargo/billing-collections/pay-in-slip", label: "Pay-in slip", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.pis-summary", path: "/cargo/billing-collections/pis-summary", label: "PIS summary", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "report:view"] },
  { id: "cargo.daily-collection-report", path: "/cargo/billing-collections/daily-collection-report", label: "Daily collection report", module: "cargo", category: "billing-collections", permissions: ["cargo:access", "report:view"] },
  { id: "cargo.incentive-receivable", path: "/cargo/finance-incentives/incentive-receivable", label: "Incentive receivable", module: "cargo", category: "finance-incentives", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.incentive-payable", path: "/cargo/finance-incentives/incentive-payable", label: "Incentive payable", module: "cargo", category: "finance-incentives", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.subsequent-knock-off", path: "/cargo/finance-incentives/subsequent-knock-off", label: "Subsequent knock off", module: "cargo", category: "finance-incentives", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.payment-of-agent-credit-notes", path: "/cargo/finance-incentives/payment-of-agent-credit-notes", label: "Payment of agent credit notes", module: "cargo", category: "finance-incentives", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.cass-awb-entry", path: "/cargo/finance-incentives/cass-awb-entry", label: "CASS AWB entry", module: "cargo", category: "finance-incentives", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.cargo-charges-correction-advice", path: "/cargo/finance-incentives/cargo-charges-correction-advice", label: "Cargo charges correction advice", module: "cargo", category: "finance-incentives", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.manifest-entry", path: "/cargo/import-delivery/manifest-entry", label: "Manifest entry", module: "cargo", category: "import-delivery", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.import-awb", path: "/cargo/import-delivery/import-awb", label: "Import AWB", module: "cargo", category: "import-delivery", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.delivery-order-entry", path: "/cargo/import-delivery/delivery-order-entry", label: "Delivery order entry", module: "cargo", category: "import-delivery", permissions: ["cargo:access", "transaction:view"] },
  { id: "cargo.awb-list-view", path: "/cargo/import-delivery/awb-list-view", label: "AWB list view", module: "cargo", category: "import-delivery", permissions: ["cargo:access", "report:view"] },
  { id: "cargo.awb-report", path: "/cargo/import-delivery/awb-report", label: "AWB report", module: "cargo", category: "import-delivery", permissions: ["cargo:access", "report:view"] },
  { id: "cargo.data-listing", path: "/cargo/reporting-configuration/data-listing", label: "Data listing", module: "cargo", category: "reporting-configuration", permissions: ["cargo:access", "report:view"] },
  { id: "cargo.query", path: "/cargo/reporting-configuration/query", label: "Query", module: "cargo", category: "reporting-configuration", permissions: ["cargo:access", "report:view"] },
  { id: "cargo.reprint", path: "/cargo/reporting-configuration/reprint", label: "Reprint", module: "cargo", category: "reporting-configuration", permissions: ["cargo:access", "report:view"] },
  { id: "cargo.parametric-setup", path: "/cargo/reporting-configuration/parametric-setup", label: "Parametric setup", module: "cargo", category: "reporting-configuration", permissions: ["cargo:access", "config:view"] },
  { id: "cargo.updations", path: "/cargo/reporting-configuration/updations", label: "Updations", module: "cargo", category: "reporting-configuration", permissions: ["cargo:access", "config:view"] },
  { id: "cab-service.hertz-invoice", path: "/cab-service/hertz-invoice", label: "Hertz invoice", module: "cab-service", category: "cab-specialised-airline-services", permissions: ["cab:access", "transaction:view"] },
  { id: "cab-service.jetstar-receipt", path: "/cab-service/jetstar-receipt", label: "Jetstar receipt", module: "cab-service", category: "cab-specialised-airline-services", permissions: ["cab:access", "transaction:view"] },
  { id: "cab-service.jetstar-refund", path: "/cab-service/jetstar-refund", label: "Jetstar refund", module: "cab-service", category: "cab-specialised-airline-services", permissions: ["cab:access", "transaction:view"] },
  { id: "cab-service.manto-airline-receipt", path: "/cab-service/manto-airline-receipt", label: "Manto airline receipt", module: "cab-service", category: "cab-specialised-airline-services", permissions: ["cab:access", "transaction:view"] },
  { id: "masters.debtor-creation", path: "/masters/master-data/debtor-creation", label: "Debtor creation", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.zone-entry", path: "/masters/master-data/zone-entry", label: "Zone entry", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.deal-entry", path: "/masters/master-data/deal-entry", label: "Deal entry", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.disable-account", path: "/masters/master-data/disable-account", label: "Disable account", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.airline-creation", path: "/masters/master-data/airline-creation", label: "Airline creation", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.airline-taxes", path: "/masters/master-data/airline-taxes", label: "Airline taxes", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.reissue-charges", path: "/masters/master-data/reissue-charges", label: "Reissue charges", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.sun-codes", path: "/masters/master-data/sun-codes", label: "SUN codes", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.psr-reporting-setup", path: "/masters/master-data/psr-reporting-setup", label: "PSR reporting setup", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.paid-due-to-carrier", path: "/masters/master-data/paid-due-to-carrier", label: "Paid due to carrier", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.cargo-rate-types", path: "/masters/master-data/cargo-rate-types", label: "Cargo rate types", module: "masters", category: "master-data", permissions: ["masters:access", "master:view"] },
  { id: "masters.employee-access", path: "/masters/employees-access/employee-access", label: "Employee access", module: "masters", category: "employees-access", permissions: ["masters:access", "employee:view"] },
  { id: "masters.employee-creation", path: "/masters/employees-access/employee-creation", label: "Employee creation", module: "masters", category: "employees-access", permissions: ["masters:access", "employee:view"] },
  { id: "masters.employee-disable", path: "/masters/employees-access/employee-disable", label: "Employee disable", module: "masters", category: "employees-access", permissions: ["masters:access", "employee:view"] },
  { id: "masters.change-password", path: "/masters/employees-access/change-password", label: "Change password", module: "masters", category: "employees-access", permissions: [] },
  { id: "masters.sun-interface", path: "/masters/sun-interface", label: "SUN interface", module: "masters", permissions: ["masters:access", "config:view"] },
  { id: "masters.broadcasting", path: "/masters/broadcasting", label: "Broadcasting", module: "masters", permissions: ["masters:access", "config:view"] },
];

const routesById = new Map(routeRegistry.map((route) => [route.id, route]));

export function getRoute(id: string): RouteEntry {
  const route = routesById.get(id);
  if (!route) throw new Error(`Unknown route id "${id}"`);
  return route;
}

export function getModuleRoutes(module: ModuleId): RouteEntry[] {
  return routeRegistry.filter((route) => route.module === module);
}
