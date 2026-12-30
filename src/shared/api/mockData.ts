import { ALL_PERMISSIONS, PERMISSIONS } from "@/shared/constants/permissions";
import { ENDPOINTS } from "./apiEndpoints";
import type { AuthUser, FinancialYear, LookupOption, MenuItem, UserProfile } from "@/shared/types";

// =====================================================================
// mockData.ts: All application mock data is maintained in a single file (doc section 11).
// mockAdapter.ts uses this data when VITE_USE_MOCK=true.
// Add data for a new screen under its respective module heading.
// =====================================================================

// ===== Auth =====
// All mock users use the password: demo123 (mock mode only).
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

// My Profile data mapped by user ID. Login supports user name, email, or mobile number.
export const mockProfiles: Record<string, UserProfile> = {
  "u-admin": {
    employeeId: "EMP-0001",
    fullName: "Admin User",
    gender: "male",
    dateOfBirth: "1985-06-15",
    email: "admin@igat.example",
    mobile: "9876500001",
    department: "IT",
    designation: "System Administrator",
  },
  "u-airlines": {
    employeeId: "EMP-0102",
    fullName: "Airlines Operator",
    gender: "female",
    dateOfBirth: "1992-02-20",
    email: "airlines.user@igat.example",
    mobile: "9876500002",
    department: "AIR",
    designation: "Billing Executive",
  },
  "u-cargo": {
    employeeId: "EMP-0203",
    fullName: "Cargo Operator",
    gender: "male",
    dateOfBirth: "1990-11-05",
    email: "cargo.user@igat.example",
    mobile: "9876500003",
    department: "CGO",
    designation: "Cargo Accounts Executive",
  },
};

// Mock OTP for Forgot Password (mock mode only; the actual OTP is sent by email or SMS).
export const MOCK_OTP = "123456";

export const mockDepartments: LookupOption[] = [
  { code: "FIN", name: "Finance & Accounts" },
  { code: "AIR", name: "Airlines Billing" },
  { code: "CGO", name: "Cargo" },
  { code: "CAB", name: "Cab Services" },
  { code: "IT", name: "Information Technology" },
  { code: "HR", name: "Human Resources" },
];

export const mockFinancialYears: FinancialYear[] = [
  { code: "2026-27", label: "April 2026 – March 2027" },
  { code: "2025-26", label: "April 2025 – March 2026" },
];

// ===== Menu =====
// Sidebar menu (doc section 5): Home + 4 modules, 92 pages.
// Paths match the route table.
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
// (Data for Masters & Common screens)

// ===== Airlines =====
// Sale invoice: Previously saved invoices (for the list). Newly saved invoices are added here.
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

// Ticket inventory receipt: Previously received series (to check for overlapping ranges).
export const mockReceivedSeries: { airlineCode: string; prefix: string; from: number; to: number }[] = [
  { airlineCode: "AI", prefix: "098", from: 1000, to: 1999 },
  { airlineCode: "EK", prefix: "176", from: 5000, to: 5499 },
];

// ===== Cargo =====
// (Data for Cargo screens)

// ===== Cab =====
// (Data for Cab screens)

// ===== Phase 9 lookups =====
export const mockBanks: LookupOption[] = [
  { code: "HDFC", name: "HDFC Bank" },
  { code: "ICICI", name: "ICICI Bank" },
  { code: "SBI", name: "State Bank of India" },
  { code: "AXIS", name: "Axis Bank" },
];

export const mockEmployees: LookupOption[] = [
  { code: "E001", name: "Ravi Kumar" },
  { code: "E002", name: "Neha Shah" },
  { code: "E003", name: "Amit Patil" },
  { code: "E004", name: "Sara Thomas" },
];

// Chart of accounts (proposed sample; actual list will come from SUN / backend).
export const mockAccounts: LookupOption[] = [
  { code: "1001", name: "Cash in hand" },
  { code: "1002", name: "HDFC Bank current account" },
  { code: "1003", name: "ICICI Bank current account" },
  { code: "2001", name: "Sundry debtors" },
  { code: "2002", name: "Airline payable" },
  { code: "3001", name: "Sales – airline tickets" },
  { code: "3002", name: "Sales – cargo" },
  { code: "4001", name: "Commission income" },
  { code: "5001", name: "Bank charges" },
  { code: "5002", name: "GST payable" },
  { code: "5003", name: "TDS payable" },
  { code: "5004", name: "Short and excess" },
];

// ===== Mock data for screens (generated list) =====
// Each screen: save (POST), list / report (GET), Get details, approve / reject.
export type MockScreen = {
  endpoint: keyof typeof ENDPOINTS;
  prefix: string;
  kind: "entry" | "report" | "approval";
  columns?: [string, string][];
  detailValues?: Record<string, unknown>;
  importAwb?: boolean;
};

export const MOCK_SCREENS: MockScreen[] = [
  {"endpoint": "mastersDebtorCreation", "prefix": "DC", "kind": "entry"},
  {"endpoint": "mastersEmployeeAccess", "prefix": "EA", "kind": "entry", "detailValues": {"employeeName": "Ravi Kumar", "designation": "Manager", "location": "BOM", "reportingTo": "E001", "email": "accounts@example.com", "backLogDays": "10", "airlinesAccess": false, "cargoAccess": false, "featurePermissions": []}},
  {"endpoint": "mastersZoneEntry", "prefix": "ZE", "kind": "entry"},
  {"endpoint": "mastersDealEntry", "prefix": "DE", "kind": "entry", "columns": [["sector", "text"], ["classCarrier1", "text"], ["classCarrier2", "text"], ["classCarrier3", "text"], ["from", "date"], ["to", "date"], ["commission", "number"]]},
  {"endpoint": "mastersDisableAccount", "prefix": "DA", "kind": "entry", "detailValues": {"type": "AGENT", "location": "BOM", "address": "Sample address", "city": "Mumbai", "pincode": "400001", "pan": "ABCDE1234F", "gstin": "27ABCDE1234F1Z5", "accountDisabled": false}},
  {"endpoint": "mastersAirlineCreation", "prefix": "AC", "kind": "entry"},
  {"endpoint": "mastersAirlineTaxes", "prefix": "AT", "kind": "entry", "columns": [["taxDescription", "text"]]},
  {"endpoint": "mastersReissueCharges", "prefix": "RC", "kind": "entry", "columns": [["description", "text"], ["applicable", "select"], ["commissionablePercent", "number"]]},
  {"endpoint": "mastersSunCodes", "prefix": "SC", "kind": "entry"},
  {"endpoint": "mastersPsrReportingSetup", "prefix": "PRS", "kind": "entry"},
  {"endpoint": "mastersPaidDueToCarrier", "prefix": "PDTC", "kind": "entry"},
  {"endpoint": "mastersCargoRateTypes", "prefix": "CRT", "kind": "entry"},
  {"endpoint": "airlinesTicketDetails", "prefix": "TD", "kind": "entry", "columns": [["from", "text"], ["to", "text"], ["class", "text"], ["airline", "text"], ["flightNumber", "text"], ["date", "date"], ["stopover", "text"]]},
  {"endpoint": "airlinesReissueInvoice", "prefix": "RI", "kind": "entry", "columns": [["oldTicketNumber", "text"], ["couponNumber", "text"], ["sector", "text"]]},
  {"endpoint": "airlinesRefundCreditNote", "prefix": "RCN", "kind": "entry", "columns": [["coupon", "text"], ["from", "text"], ["to", "text"], ["class", "text"], ["airline", "text"], ["flight", "text"]], "detailValues": {"date": "2026-11-20", "tourCode": "TC2026", "originalInvoice": "SI/2026-27/000012", "debtor": "AG0001", "passengerName": "Asha Rao", "fare": "18500.00", "commission": "925.00", "tax": "2350.50", "refundCharges": "1500.00"}},
  {"endpoint": "airlinesRefundAdviceToHo", "prefix": "RATH", "kind": "entry", "columns": [["agent", "text"], ["airline", "text"], ["ticketNumber", "text"], ["passenger", "text"], ["creditNoteNumber", "text"], ["date", "date"], ["amount", "amount"]]},
  {"endpoint": "airlinesCashReceipt", "prefix": "CR", "kind": "entry"},
  {"endpoint": "airlinesBankReceipt", "prefix": "BR", "kind": "entry"},
  {"endpoint": "cabServiceHertzInvoice", "prefix": "HI", "kind": "entry"},
  {"endpoint": "cabServiceJetstarReceipt", "prefix": "JR", "kind": "entry"},
  {"endpoint": "cabServiceJetstarRefund", "prefix": "JR", "kind": "entry"},
  {"endpoint": "cabServiceMantoAirlineReceipt", "prefix": "MAR", "kind": "entry"},
  {"endpoint": "airlinesCashPayment", "prefix": "CP", "kind": "entry"},
  {"endpoint": "airlinesMcoCreditNote", "prefix": "MCN", "kind": "entry"},
  {"endpoint": "airlinesPayInSlip", "prefix": "PS", "kind": "entry"},
  {"endpoint": "airlinesDailyCollectionReport", "prefix": "DCR", "kind": "report", "columns": [["documentNumber", "text"], ["cash", "amount"], ["cheque", "amount"], ["card", "amount"]]},
  {"endpoint": "airlinesPisSummary", "prefix": "PS", "kind": "report", "columns": [["location", "text"], ["opening", "amount"], ["receipt", "amount"], ["deposit", "amount"], ["closingBalance", "amount"]]},
  {"endpoint": "airlinesChargeSlip", "prefix": "CS", "kind": "entry"},
  {"endpoint": "airlinesChargeSlipStatement", "prefix": "CCS", "kind": "entry", "columns": [["chargeSlipNumber", "text"], ["cardNumber", "text"], ["validUpto", "text"], ["agent", "text"], ["amount", "amount"], ["approvalCode", "text"], ["approvalTakenBy", "text"]]},
  {"endpoint": "airlinesChargeSlipDecline", "prefix": "CSD", "kind": "entry", "detailValues": {"voucherDate": "2026-11-20", "type": "SALE", "debtor": "AG0001", "cardReferenceMasked": "XXXX XXXX XXXX 4321", "approvalCode": "AP1234", "amount": "12500.00"}},
  {"endpoint": "airlinesChequeDishonour", "prefix": "CD", "kind": "entry", "detailValues": {"voucherDate": "2026-11-20", "bankReceiptNumber": "BR/2026-27/000118", "bankReceiptDate": "2026-11-20", "chequeDate": "2026-11-20", "drawnOn": "HDFC", "debtor": "AG0001", "payInSlipBatch": "PIS-0042", "amount": "12500.00", "bankCharges": "118.00", "gst": "21.24"}},
  {"endpoint": "airlinesChequeReturn", "prefix": "CR", "kind": "entry", "detailValues": {"voucherDate": "2026-11-20", "bankReceiptNumber": "BR/2026-27/000118", "bankReceiptDate": "2026-11-20", "chequeDate": "2026-11-20", "drawnOn": "HDFC", "debtor": "AG0001", "amount": "12500.00"}},
  {"endpoint": "airlinesShortAndExcess", "prefix": "SAE", "kind": "entry"},
  {"endpoint": "airlinesJournalVoucher", "prefix": "JV", "kind": "entry"},
  {"endpoint": "airlinesPsrFinalization", "prefix": "PF", "kind": "entry"},
  {"endpoint": "airlinesOrCommission", "prefix": "OC", "kind": "entry", "columns": [["ticketNumber", "text"], ["agent", "text"], ["fare", "amount"], ["orPercent", "number"], ["orAmount", "amount"]]},
  {"endpoint": "airlinesGsaCalculation", "prefix": "GC", "kind": "entry", "columns": [["ticketNumber", "text"], ["tourCode", "text"], ["fareBasis", "text"], ["basic", "amount"], ["iata", "amount"], ["or", "amount"], ["gsaCommission", "amount"], ["location", "text"]]},
  {"endpoint": "airlinesTdsCalculation", "prefix": "TC", "kind": "entry"},
  {"endpoint": "airlinesSubsequentKnockOff", "prefix": "SKO", "kind": "entry", "columns": [["documentNumber", "text"], ["date", "date"], ["amount", "amount"], ["balance", "amount"]]},
  {"endpoint": "airlinesAdhocDealApproval", "prefix": "ADA", "kind": "approval", "columns": [["sector", "text"], ["classCarrier", "text"], ["from", "date"], ["to", "date"], ["commission", "number"]]},
  {"endpoint": "airlinesPaymentOfCreditNotes", "prefix": "POCN", "kind": "entry", "columns": [["airline", "text"], ["agent", "text"], ["ticketNumber", "text"], ["creditNote", "text"], ["date", "date"], ["amount", "amount"], ["location", "text"]]},
  {"endpoint": "airlinesQuery", "prefix": "Q", "kind": "report", "columns": [["reference", "text"], ["description", "text"]]},
  {"endpoint": "airlinesDataListing", "prefix": "DL", "kind": "report", "columns": [["document", "text"], ["date", "date"], ["agent", "text"], ["amount", "amount"]]},
  {"endpoint": "airlinesPsrDownload", "prefix": "PD", "kind": "entry"},
  {"endpoint": "airlinesPsrReport", "prefix": "PR", "kind": "report", "columns": [["ticketNumber", "text"], ["agent", "text"], ["airline", "text"], ["fare", "amount"], ["tax", "amount"], ["commission", "number"], ["netAmount", "amount"]]},
  {"endpoint": "airlinesReprint", "prefix": "R", "kind": "report", "columns": [["documentNumber", "text"], ["date", "date"], ["documentType", "text"], ["party", "text"], ["amount", "amount"]]},
  {"endpoint": "airlinesUpdations", "prefix": "U", "kind": "entry"},
  {"endpoint": "airlinesParametricSetup", "prefix": "PS", "kind": "entry"},
  {"endpoint": "airlinesIncentivePayable", "prefix": "IP", "kind": "entry", "columns": [["agent", "text"], ["airline", "text"], ["sales", "amount"], ["incentivePercent", "number"], ["incentive", "amount"]]},
  {"endpoint": "cargoFortnightIncentiveReceivableRate", "prefix": "FIRR", "kind": "entry"},
  {"endpoint": "cargoAwbInventoryReceiptAtHo", "prefix": "AIRA", "kind": "entry"},
  {"endpoint": "cargoStockTransferToLocation", "prefix": "STTL", "kind": "entry"},
  {"endpoint": "cargoStockTransferToIataAgent", "prefix": "STTI", "kind": "entry"},
  {"endpoint": "cargoStockSurrender", "prefix": "SS", "kind": "entry"},
  {"endpoint": "cargoStockSurrenderToAirline", "prefix": "SSTA", "kind": "entry"},
  {"endpoint": "cargoAwbEntry", "prefix": "AE", "kind": "entry"},
  {"endpoint": "cargoCsrToAirlines", "prefix": "CTA", "kind": "entry"},
  {"endpoint": "cargoAdviceToHo", "prefix": "ATH", "kind": "entry", "columns": [["airline", "text"], ["agent", "text"], ["creditNote", "text"], ["date", "date"], ["amount", "amount"], ["accountCode", "text"]]},
  {"endpoint": "cargoCashReceipt", "prefix": "CR", "kind": "entry"},
  {"endpoint": "cargoBankReceipt", "prefix": "BR", "kind": "entry"},
  {"endpoint": "cargoCashPayment", "prefix": "CP", "kind": "entry"},
  {"endpoint": "cargoChequeDishonour", "prefix": "CD", "kind": "entry", "detailValues": {"voucherDate": "2026-11-20", "bankReceiptNumber": "BR/2026-27/000118", "bankReceiptDate": "2026-11-20", "chequeDate": "2026-11-20", "drawnOn": "HDFC", "debtor": "AG0001", "payInSlipBatch": "PIS-0042", "amount": "12500.00", "bankCharges": "118.00"}},
  {"endpoint": "cargoPayInSlip", "prefix": "PS", "kind": "entry"},
  {"endpoint": "cargoDailyCollectionReport", "prefix": "DCR", "kind": "report", "columns": [["documentNumber", "text"], ["agent", "text"], ["amount", "amount"]]},
  {"endpoint": "cargoDataListing", "prefix": "DL", "kind": "report", "columns": [["reference", "text"], ["date", "date"], ["agent", "text"], ["amount", "amount"]]},
  {"endpoint": "cargoIncentiveReceivable", "prefix": "IR", "kind": "entry", "columns": [["awb", "text"], ["date", "date"], ["agent", "text"], ["freight", "amount"], ["incentive", "amount"]]},
  {"endpoint": "cargoIncentivePayable", "prefix": "IP", "kind": "entry", "columns": [["agent", "text"], ["airline", "text"], ["sales", "amount"], ["incentivePercent", "number"], ["incentive", "amount"]]},
  {"endpoint": "cargoQuery", "prefix": "Q", "kind": "report", "columns": [["reference", "text"], ["description", "text"]]},
  {"endpoint": "cargoReprint", "prefix": "R", "kind": "report", "columns": [["documentNumber", "text"], ["date", "date"], ["documentType", "text"], ["party", "text"], ["amount", "amount"]]},
  {"endpoint": "cargoParametricSetup", "prefix": "PS", "kind": "entry"},
  {"endpoint": "cargoUpdations", "prefix": "U", "kind": "entry"},
  {"endpoint": "cargoSubsequentKnockOff", "prefix": "SKO", "kind": "entry", "columns": [["documentNumber", "text"], ["date", "date"], ["amount", "amount"], ["balance", "amount"]]},
  {"endpoint": "cargoCassAwbEntry", "prefix": "CAE", "kind": "entry"},
  {"endpoint": "cargoCargoChargesCorrectionAdvice", "prefix": "CCCA", "kind": "entry"},
  {"endpoint": "cargoManifestEntry", "prefix": "ME", "kind": "entry", "columns": [["awbNumber", "text"], ["pieces", "number"], ["weight", "number"], ["origin", "text"], ["destination", "text"]]},
  {"endpoint": "cargoImportAwb", "prefix": "IA", "kind": "entry", "importAwb": true},
  {"endpoint": "cargoDeliveryOrderEntry", "prefix": "DOE", "kind": "entry", "detailValues": {"date": "2026-11-20", "manifestNumber": "MF-2026-0088", "agent": "AG0001", "airline": "AI", "consignee": "Sunrise Exports", "address": "Sample address", "gstin": "27ABCDE1234F1Z5", "arrivalFlight": "AI 302", "arrivalDate": "2026-11-20", "notify": "Sunrise Exports", "contents": "Machine parts", "description": "Sample description", "pieces": "10", "weight": "10", "freight": "12500.00", "charges": "12500.00", "gst": "21.24", "receiptType": "CASH", "bankDetails": "BAN-1001"}},
  {"endpoint": "cargoAwbListView", "prefix": "ALV", "kind": "report", "columns": [["awb", "text"], ["airline", "text"], ["agent", "text"], ["date", "date"], ["weight", "number"]]},
  {"endpoint": "cargoAwbReport", "prefix": "AR", "kind": "report", "columns": [["awb", "text"], ["airline", "text"], ["location", "text"], ["date", "date"], ["weight", "number"]]},
  {"endpoint": "cargoPaymentOfAgentCreditNotes", "prefix": "POAC", "kind": "entry", "columns": [["agent", "text"], ["creditNote", "text"], ["date", "date"], ["amount", "amount"]]},
];
// =====  End of mock data for screens (generated list) =====
