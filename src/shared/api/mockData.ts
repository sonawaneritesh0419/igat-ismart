import { ALL_PERMISSIONS, PERMISSIONS } from "@/shared/constants/permissions";
import type { AuthUser, FinancialYear, LookupOption, MenuItem } from "@/shared/types";

// =====================================================================
// mockData.ts: sampurna app cha mock data EKACH file madhe (doc section 11).
// VITE_USE_MOCK=true asel tevha mockAdapter.ts ithun uttar deto.
// Navin screen cha data tichya module chya heading khali joda.
// =====================================================================

// ===== Auth =====
// Sarva mock users sathi password: demo123 (fakt mock mode madhe)
export const MOCK_PASSWORD = "demo123";

const OPERATOR_PERMISSIONS = [
  PERMISSIONS.TRANSACTION_VIEW,
  PERMISSIONS.TRANSACTION_CREATE,
  PERMISSIONS.TRANSACTION_UPDATE,
  PERMISSIONS.TRANSACTION_PRINT,
  PERMISSIONS.TRANSACTION_EXPORT,
  PERMISSIONS.REPORT_VIEW,
  PERMISSIONS.REPORT_PRINT,
  PERMISSIONS.REPORT_EXPORT,
];

export const mockUsers: AuthUser[] = [
  {
    id: "u-admin",
    userName: "admin",
    displayName: "Admin User",
    roles: ["admin"],
    permissions: [...ALL_PERMISSIONS],
    location: "Head Office",
  },
  {
    id: "u-airlines",
    userName: "airlines.user",
    displayName: "Airlines Operator",
    roles: ["airlines-operator"],
    permissions: [PERMISSIONS.AIRLINES_ACCESS, ...OPERATOR_PERMISSIONS],
    location: "Mumbai",
  },
  {
    id: "u-cargo",
    userName: "cargo.user",
    displayName: "Cargo Operator",
    roles: ["cargo-operator"],
    permissions: [PERMISSIONS.CARGO_ACCESS, ...OPERATOR_PERMISSIONS],
    location: "Delhi",
  },
];

export const mockFinancialYears: FinancialYear[] = [
  { code: "2026-27", label: "April 2026 – March 2027" },
  { code: "2025-26", label: "April 2025 – March 2026" },
];

// ===== Menu =====
// Sidebar cha sampurna menu (doc section 5): Home + 4 modules, 92 pages.
// Path doc section 6 chya route table shi jultat.
export const mockMenu: MenuItem[] = [
  {
    id: "home",
    label: "Home",
    path: "/dashboard",
    icon: "House"
  },
  {
    id: "airlines",
    label: "Airlines",
    icon: "Plane",
    permission: "airlines:access",
    children: [
      {
        id: "airlines.passenger-billing",
        label: "Passenger Billing",
        icon: "ReceiptText",
        permission: "airlines:access",
        children: [
          {
            id: "airlines.ticket-inventory-receipt",
            label: "Ticket inventory receipt",
            path: "/airlines/passenger-billing/ticket-inventory-receipt",
            permission: "transaction:view",
            legacy: true
          },
          {
            id: "airlines.sale-invoice",
            label: "Sale invoice",
            path: "/airlines/passenger-billing/sale-invoice",
            permission: "transaction:view"
          },
          {
            id: "airlines.ticket-details",
            label: "Ticket details",
            path: "/airlines/passenger-billing/ticket-details",
            permission: "transaction:view"
          },
          {
            id: "airlines.reissue-invoice",
            label: "Reissue invoice",
            path: "/airlines/passenger-billing/reissue-invoice",
            permission: "transaction:view"
          },
          {
            id: "airlines.refund-credit-note",
            label: "Refund / credit note",
            path: "/airlines/passenger-billing/refund-credit-note",
            permission: "transaction:view"
          },
          {
            id: "airlines.refund-advice-to-ho",
            label: "Refund advice to HO",
            path: "/airlines/passenger-billing/refund-advice-to-ho",
            permission: "transaction:view"
          },
          {
            id: "airlines.counter-void",
            label: "Counter void",
            path: "/airlines/passenger-billing/counter-void",
            permission: "transaction:view"
          }
        ]
      },
      {
        id: "airlines.receipts-payments",
        label: "Receipts & payments",
        icon: "Wallet",
        permission: "airlines:access",
        children: [
          {
            id: "airlines.cash-receipt",
            label: "Cash receipt",
            path: "/airlines/receipts-payments/cash-receipt",
            permission: "transaction:view"
          },
          {
            id: "airlines.bank-receipt",
            label: "Bank receipt",
            path: "/airlines/receipts-payments/bank-receipt",
            permission: "transaction:view"
          },
          {
            id: "airlines.cash-payment",
            label: "Cash payment",
            path: "/airlines/receipts-payments/cash-payment",
            permission: "transaction:view"
          },
          {
            id: "airlines.mco-credit-note",
            label: "MCO credit note",
            path: "/airlines/receipts-payments/mco-credit-note",
            permission: "transaction:view"
          },
          {
            id: "airlines.pay-in-slip",
            label: "Pay-in slip",
            path: "/airlines/receipts-payments/pay-in-slip",
            permission: "transaction:view"
          },
          {
            id: "airlines.daily-collection-report",
            label: "Daily collection report",
            path: "/airlines/receipts-payments/daily-collection-report",
            permission: "report:view"
          },
          {
            id: "airlines.pis-summary",
            label: "PIS summary",
            path: "/airlines/receipts-payments/pis-summary",
            permission: "report:view"
          },
          {
            id: "airlines.charge-slip",
            label: "Charge slip",
            path: "/airlines/receipts-payments/charge-slip",
            permission: "transaction:view"
          },
          {
            id: "airlines.charge-slip-statement",
            label: "Charge slip statement",
            path: "/airlines/receipts-payments/charge-slip-statement",
            permission: "report:view"
          },
          {
            id: "airlines.charge-slip-decline",
            label: "Charge slip decline",
            path: "/airlines/receipts-payments/charge-slip-decline",
            permission: "transaction:view"
          },
          {
            id: "airlines.cheque-dishonour",
            label: "Cheque dishonour",
            path: "/airlines/receipts-payments/cheque-dishonour",
            permission: "transaction:view"
          },
          {
            id: "airlines.cheque-return",
            label: "Cheque return",
            path: "/airlines/receipts-payments/cheque-return",
            permission: "transaction:view"
          },
          {
            id: "airlines.short-and-excess",
            label: "Short and excess",
            path: "/airlines/receipts-payments/short-and-excess",
            permission: "transaction:view"
          },
          {
            id: "airlines.journal-voucher",
            label: "Journal voucher",
            path: "/airlines/receipts-payments/journal-voucher",
            permission: "transaction:view"
          },
          {
            id: "airlines.refund-account-summary",
            label: "Refund account summary",
            path: "/airlines/receipts-payments/refund-account-summary",
            permission: "report:view"
          }
        ]
      },
      {
        id: "airlines.commissions-approvals",
        label: "Commissions & approvals",
        icon: "BadgePercent",
        permission: "airlines:access",
        children: [
          {
            id: "airlines.psr-finalization",
            label: "PSR finalization",
            path: "/airlines/commissions-approvals/psr-finalization",
            permission: "transaction:view",
            legacy: true
          },
          {
            id: "airlines.or-commission",
            label: "OR commission",
            path: "/airlines/commissions-approvals/or-commission",
            permission: "transaction:view"
          },
          {
            id: "airlines.gsa-calculation",
            label: "GSA calculation",
            path: "/airlines/commissions-approvals/gsa-calculation",
            permission: "transaction:view"
          },
          {
            id: "airlines.tds-calculation",
            label: "TDS calculation",
            path: "/airlines/commissions-approvals/tds-calculation",
            permission: "transaction:view"
          },
          {
            id: "airlines.subsequent-knock-off",
            label: "Subsequent knock off",
            path: "/airlines/commissions-approvals/subsequent-knock-off",
            permission: "transaction:view"
          },
          {
            id: "airlines.adhoc-deal-approval",
            label: "Adhoc deal approval",
            path: "/airlines/commissions-approvals/adhoc-deal-approval",
            permission: "transaction:view"
          },
          {
            id: "airlines.payment-of-credit-notes",
            label: "Payment of credit notes",
            path: "/airlines/commissions-approvals/payment-of-credit-notes",
            permission: "transaction:view"
          },
          {
            id: "airlines.incentive-payable",
            label: "Incentive payable",
            path: "/airlines/commissions-approvals/incentive-payable",
            permission: "transaction:view"
          }
        ]
      },
      {
        id: "airlines.reporting-configuration",
        label: "Reporting & configuration",
        icon: "FileChartColumn",
        permission: "airlines:access",
        children: [
          {
            id: "airlines.query",
            label: "Query",
            path: "/airlines/reporting-configuration/query",
            permission: "report:view"
          },
          {
            id: "airlines.data-listing",
            label: "Data listing",
            path: "/airlines/reporting-configuration/data-listing",
            permission: "report:view"
          },
          {
            id: "airlines.psr-download",
            label: "PSR download",
            path: "/airlines/reporting-configuration/psr-download",
            permission: "transaction:view"
          },
          {
            id: "airlines.psr-report",
            label: "PSR report",
            path: "/airlines/reporting-configuration/psr-report",
            permission: "report:view"
          },
          {
            id: "airlines.reprint",
            label: "Reprint",
            path: "/airlines/reporting-configuration/reprint",
            permission: "report:view"
          },
          {
            id: "airlines.updations",
            label: "Updations",
            path: "/airlines/reporting-configuration/updations",
            permission: "config:view"
          },
          {
            id: "airlines.parametric-setup",
            label: "Parametric setup",
            path: "/airlines/reporting-configuration/parametric-setup",
            permission: "config:view"
          }
        ]
      }
    ]
  },
  {
    id: "cargo",
    label: "Cargo",
    icon: "Package",
    permission: "cargo:access",
    children: [
      {
        id: "cargo.inventory-management",
        label: "Inventory Management",
        icon: "Boxes",
        permission: "cargo:access",
        children: [
          {
            id: "cargo.fortnight-incentive-receivable-rate",
            label: "Fortnight incentive receivable rate",
            path: "/cargo/inventory-management/fortnight-incentive-receivable-rate",
            permission: "transaction:view"
          },
          {
            id: "cargo.awb-inventory-receipt-at-ho",
            label: "AWB inventory receipt at HO",
            path: "/cargo/inventory-management/awb-inventory-receipt-at-ho",
            permission: "transaction:view"
          },
          {
            id: "cargo.stock-transfer-to-location",
            label: "Stock transfer to location",
            path: "/cargo/inventory-management/stock-transfer-to-location",
            permission: "transaction:view"
          },
          {
            id: "cargo.stock-transfer-to-iata-agent",
            label: "Stock transfer to IATA agent",
            path: "/cargo/inventory-management/stock-transfer-to-iata-agent",
            permission: "transaction:view"
          },
          {
            id: "cargo.stock-surrender",
            label: "Stock surrender",
            path: "/cargo/inventory-management/stock-surrender",
            permission: "transaction:view"
          },
          {
            id: "cargo.stock-surrender-to-airline",
            label: "Stock surrender to airline",
            path: "/cargo/inventory-management/stock-surrender-to-airline",
            permission: "transaction:view"
          }
        ]
      },
      {
        id: "cargo.billing-collections",
        label: "Billing & Collections",
        icon: "Banknote",
        permission: "cargo:access",
        children: [
          {
            id: "cargo.awb-entry",
            label: "AWB entry",
            path: "/cargo/billing-collections/awb-entry",
            permission: "transaction:view"
          },
          {
            id: "cargo.csr-to-airlines",
            label: "CSR to airlines",
            path: "/cargo/billing-collections/csr-to-airlines",
            permission: "transaction:view"
          },
          {
            id: "cargo.csr-to-agent",
            label: "CSR to agent",
            path: "/cargo/billing-collections/csr-to-agent",
            permission: "report:view"
          },
          {
            id: "cargo.advice-to-ho",
            label: "Advice to HO",
            path: "/cargo/billing-collections/advice-to-ho",
            permission: "transaction:view"
          },
          {
            id: "cargo.cash-receipt",
            label: "Cash receipt",
            path: "/cargo/billing-collections/cash-receipt",
            permission: "transaction:view"
          },
          {
            id: "cargo.bank-receipt",
            label: "Bank receipt",
            path: "/cargo/billing-collections/bank-receipt",
            permission: "transaction:view"
          },
          {
            id: "cargo.cash-payment",
            label: "Cash payment",
            path: "/cargo/billing-collections/cash-payment",
            permission: "transaction:view"
          },
          {
            id: "cargo.cheque-dishonour",
            label: "Cheque dishonour",
            path: "/cargo/billing-collections/cheque-dishonour",
            permission: "transaction:view"
          },
          {
            id: "cargo.payment-against-fc",
            label: "Payment against FC",
            path: "/cargo/billing-collections/payment-against-fc",
            permission: "transaction:view"
          },
          {
            id: "cargo.pay-in-slip",
            label: "Pay-in slip",
            path: "/cargo/billing-collections/pay-in-slip",
            permission: "transaction:view"
          },
          {
            id: "cargo.pis-summary",
            label: "PIS summary",
            path: "/cargo/billing-collections/pis-summary",
            permission: "report:view"
          },
          {
            id: "cargo.daily-collection-report",
            label: "Daily collection report",
            path: "/cargo/billing-collections/daily-collection-report",
            permission: "report:view"
          }
        ]
      },
      {
        id: "cargo.finance-incentives",
        label: "Finance & Incentives",
        icon: "HandCoins",
        permission: "cargo:access",
        children: [
          {
            id: "cargo.incentive-receivable",
            label: "Incentive receivable",
            path: "/cargo/finance-incentives/incentive-receivable",
            permission: "transaction:view"
          },
          {
            id: "cargo.incentive-payable",
            label: "Incentive payable",
            path: "/cargo/finance-incentives/incentive-payable",
            permission: "transaction:view"
          },
          {
            id: "cargo.subsequent-knock-off",
            label: "Subsequent knock off",
            path: "/cargo/finance-incentives/subsequent-knock-off",
            permission: "transaction:view"
          },
          {
            id: "cargo.payment-of-agent-credit-notes",
            label: "Payment of agent credit notes",
            path: "/cargo/finance-incentives/payment-of-agent-credit-notes",
            permission: "transaction:view"
          },
          {
            id: "cargo.cass-awb-entry",
            label: "CASS AWB entry",
            path: "/cargo/finance-incentives/cass-awb-entry",
            permission: "transaction:view"
          },
          {
            id: "cargo.cargo-charges-correction-advice",
            label: "Cargo charges correction advice",
            path: "/cargo/finance-incentives/cargo-charges-correction-advice",
            permission: "transaction:view"
          }
        ]
      },
      {
        id: "cargo.import-delivery",
        label: "Import & Delivery",
        icon: "Truck",
        permission: "cargo:access",
        children: [
          {
            id: "cargo.manifest-entry",
            label: "Manifest entry",
            path: "/cargo/import-delivery/manifest-entry",
            permission: "transaction:view"
          },
          {
            id: "cargo.import-awb",
            label: "Import AWB",
            path: "/cargo/import-delivery/import-awb",
            permission: "transaction:view"
          },
          {
            id: "cargo.delivery-order-entry",
            label: "Delivery order entry",
            path: "/cargo/import-delivery/delivery-order-entry",
            permission: "transaction:view"
          },
          {
            id: "cargo.awb-list-view",
            label: "AWB list view",
            path: "/cargo/import-delivery/awb-list-view",
            permission: "report:view"
          },
          {
            id: "cargo.awb-report",
            label: "AWB report",
            path: "/cargo/import-delivery/awb-report",
            permission: "report:view"
          }
        ]
      },
      {
        id: "cargo.reporting-configuration",
        label: "Reporting & Configuration",
        icon: "FileChartColumn",
        permission: "cargo:access",
        children: [
          {
            id: "cargo.data-listing",
            label: "Data listing",
            path: "/cargo/reporting-configuration/data-listing",
            permission: "report:view"
          },
          {
            id: "cargo.query",
            label: "Query",
            path: "/cargo/reporting-configuration/query",
            permission: "report:view"
          },
          {
            id: "cargo.reprint",
            label: "Reprint",
            path: "/cargo/reporting-configuration/reprint",
            permission: "report:view"
          },
          {
            id: "cargo.parametric-setup",
            label: "Parametric setup",
            path: "/cargo/reporting-configuration/parametric-setup",
            permission: "config:view"
          },
          {
            id: "cargo.updations",
            label: "Updations",
            path: "/cargo/reporting-configuration/updations",
            permission: "config:view"
          }
        ]
      }
    ]
  },
  {
    id: "cab-service",
    label: "Cab Service",
    icon: "Car",
    permission: "cab:access",
    children: [
      {
        id: "cab-service.cab-specialised-airline-services",
        label: "Cab & specialised airline services",
        icon: "Car",
        permission: "cab:access",
        children: [
          {
            id: "cab-service.hertz-invoice",
            label: "Hertz invoice",
            path: "/cab-service/hertz-invoice",
            permission: "transaction:view"
          },
          {
            id: "cab-service.jetstar-receipt",
            label: "Jetstar receipt",
            path: "/cab-service/jetstar-receipt",
            permission: "transaction:view"
          },
          {
            id: "cab-service.jetstar-refund",
            label: "Jetstar refund",
            path: "/cab-service/jetstar-refund",
            permission: "transaction:view"
          },
          {
            id: "cab-service.manto-airline-receipt",
            label: "Manto airline receipt",
            path: "/cab-service/manto-airline-receipt",
            permission: "transaction:view"
          }
        ]
      }
    ]
  },
  {
    id: "masters",
    label: "Masters & Common",
    icon: "Database",
    permission: "masters:access",
    children: [
      {
        id: "masters.master-data",
        label: "Master Data",
        icon: "Database",
        permission: "masters:access",
        children: [
          {
            id: "masters.debtor-creation",
            label: "Debtor creation",
            path: "/masters/master-data/debtor-creation",
            permission: "master:view"
          },
          {
            id: "masters.zone-entry",
            label: "Zone entry",
            path: "/masters/master-data/zone-entry",
            permission: "master:view"
          },
          {
            id: "masters.deal-entry",
            label: "Deal entry",
            path: "/masters/master-data/deal-entry",
            permission: "master:view"
          },
          {
            id: "masters.disable-account",
            label: "Disable account",
            path: "/masters/master-data/disable-account",
            permission: "master:view"
          },
          {
            id: "masters.airline-creation",
            label: "Airline creation",
            path: "/masters/master-data/airline-creation",
            permission: "master:view"
          },
          {
            id: "masters.airline-taxes",
            label: "Airline taxes",
            path: "/masters/master-data/airline-taxes",
            permission: "master:view"
          },
          {
            id: "masters.reissue-charges",
            label: "Reissue charges",
            path: "/masters/master-data/reissue-charges",
            permission: "master:view"
          },
          {
            id: "masters.sun-codes",
            label: "SUN codes",
            path: "/masters/master-data/sun-codes",
            permission: "master:view"
          },
          {
            id: "masters.psr-reporting-setup",
            label: "PSR reporting setup",
            path: "/masters/master-data/psr-reporting-setup",
            permission: "master:view"
          },
          {
            id: "masters.paid-due-to-carrier",
            label: "Paid due to carrier",
            path: "/masters/master-data/paid-due-to-carrier",
            permission: "master:view"
          },
          {
            id: "masters.cargo-rate-types",
            label: "Cargo rate types",
            path: "/masters/master-data/cargo-rate-types",
            permission: "master:view"
          }
        ]
      },
      {
        id: "masters.employees-access",
        label: "Employees & Access",
        icon: "Users",
        permission: "masters:access",
        children: [
          {
            id: "masters.employee-access",
            label: "Employee access",
            path: "/masters/employees-access/employee-access",
            permission: "employee:view"
          },
          {
            id: "masters.employee-creation",
            label: "Employee creation",
            path: "/masters/employees-access/employee-creation",
            permission: "employee:view"
          },
          {
            id: "masters.employee-disable",
            label: "Employee disable",
            path: "/masters/employees-access/employee-disable",
            permission: "employee:view"
          },
          {
            id: "masters.change-password",
            label: "Change password",
            path: "/masters/employees-access/change-password"
          }
        ]
      },
      {
        id: "masters.sun-interface",
        label: "SUN interface",
        path: "/masters/sun-interface",
        permission: "config:view"
      },
      {
        id: "masters.broadcasting",
        label: "Broadcasting",
        path: "/masters/broadcasting",
        permission: "config:view"
      }
    ]
  }
];

// ===== Lookups =====
export const mockLocations: LookupOption[] = [
  { code: "HO", name: "Head Office" },
  { code: "BOM", name: "Mumbai" },
  { code: "DEL", name: "Delhi" },
  { code: "BLR", name: "Bengaluru" },
];

export const mockAirlines: LookupOption[] = [
  { code: "AC", name: "Air Canada" },
  { code: "AI", name: "Air India" },
  { code: "EK", name: "Emirates" },
  { code: "QF", name: "Qantas" },
  { code: "6E", name: "IndiGo" },
];

export const mockStockTypes: LookupOption[] = [
  { code: "ET", name: "E-ticket" },
  { code: "PT", name: "Paper ticket" },
  { code: "MCO", name: "MCO" },
];

export const mockAgents: LookupOption[] = Array.from({ length: 40 }, (_, index) => ({
  code: `AG${String(index + 1).padStart(4, "0")}`,
  name: ["Skyline Travels", "Blue Ocean Tours", "Metro Cargo", "Sunrise Holidays", "Global Freight"][index % 5] +
    ` ${Math.floor(index / 5) + 1}`,
}));

// ===== Phase 7 demo report (components showcase) =====
export type DemoReportRow = {
  documentNumber: string;
  date: string;
  agent: string;
  amount: string;
  status: string;
};

const DEMO_STATUSES = ["Approved", "Pending", "Rejected", "Draft"];
export const mockDemoReport: DemoReportRow[] = Array.from({ length: 137 }, (_, index) => {
  const day = (index % 28) + 1;
  return {
    documentNumber: `DOC-${String(1001 + index)}`,
    date: `2026-11-${String(day).padStart(2, "0")}`,
    agent: mockAgents[index % mockAgents.length].name,
    amount: (((index * 7919) % 250000) / 100 + 100).toFixed(2),
    status: DEMO_STATUSES[index % DEMO_STATUSES.length],
  };
});

export const mockDebtors: (LookupOption & { classification: string })[] = [
  ...mockAgents.slice(0, 25).map((agent) => ({ ...agent, classification: "AGENT" })),
  ...["Tata Consultancy", "Infosys Travel Desk", "Reliance Corporate", "Wipro Travel", "HDFC Bank Admin"].map(
    (name, index) => ({ code: `CO${String(index + 1).padStart(4, "0")}`, name, classification: "CORPORATE" }),
  ),
  { code: "WALKIN", name: "Walk-in customer", classification: "WALKIN" },
];

export const mockCostCentres: LookupOption[] = [
  { code: "CC-HO", name: "Head Office" },
  { code: "CC-BOM", name: "Mumbai Sales" },
  { code: "CC-DEL", name: "Delhi Sales" },
  { code: "CC-BLR", name: "Bengaluru Sales" },
];

// ===== Masters =====
// (Phase 9 madhe Masters & Common screens cha data)

// ===== Airlines =====
// Sale invoice: aadhiche invoices (list sathi). Navin save kelele yat jodle jatat.
export type MockSaleInvoice = {
  invoiceNumber: string;
  invoiceDate: string;
  debtorCode: string;
  debtorName: string;
  netValue: string;
  status: string;
};

export const mockSaleInvoices: MockSaleInvoice[] = Array.from({ length: 45 }, (_, index) => {
  const debtor = mockDebtors[index % mockDebtors.length];
  return {
    invoiceNumber: `SI/2026-27/${String(index + 1).padStart(6, "0")}`,
    invoiceDate: `2026-11-${String((index % 28) + 1).padStart(2, "0")}`,
    debtorCode: debtor.code,
    debtorName: debtor.name,
    netValue: (((index * 5231) % 900000) / 100 + 1500).toFixed(2),
    status: ["Approved", "Pending", "Draft"][index % 3],
  };
});

// Ticket inventory receipt: aadhi milaleli series (overlap tapasnyasathi)
export const mockReceivedSeries: { airlineCode: string; prefix: string; from: number; to: number }[] = [
  { airlineCode: "AI", prefix: "098", from: 1000, to: 1999 },
  { airlineCode: "EK", prefix: "176", from: 5000, to: 5499 },
];

// ===== Cargo =====
// (Phase 9 madhe Cargo screens cha data)

// ===== Cab =====
// (Phase 9 madhe Cab screens cha data)
