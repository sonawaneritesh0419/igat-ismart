// Sarva API URLs fakt yaach file madhe (doc section 9).
// Screen, hook kiva component madhe URL text lihaycha nahi.
// Hi nava backend team confirm karel tevha badlayachi.
export const ENDPOINTS = {
  // Auth (doc section 18)
  authLogin: "/auth/login",
  authRefresh: "/auth/refresh",
  authMe: "/auth/me",
  authLogout: "/auth/logout",
  authChangePassword: "/auth/change-password",

  // Sidebar menu (doc section 5)
  menu: "/menu",

  // Lookups: anek pages var vaparle jatat (TanStack Query ne cache)
  financialYears: "/lookups/financial-years",
  locations: "/lookups/locations",
  airlines: "/lookups/airlines",
  stockTypes: "/lookups/stock-types",
  agents: "/lookups/agents",
  debtors: "/lookups/debtors",
  costCentres: "/lookups/cost-centres",

  // ===== Airlines: Passenger Billing =====
  ticketInventoryReceipts: "/airlines/ticket-inventory-receipts",
  saleInvoices: "/airlines/sale-invoices",

  // Phase 7 demo (components showcase). Khare report screens aale ki he kadhun taka.
  demoReport: "/demo/report",
  demoReportPrint: "/demo/report/print",
  demoReportPdf: "/demo/report/pdf",
  demoReportExcel: "/demo/report/excel",
} as const;

// Ya URLs var 401 aala tar token refresh karaycha nahi (loop tala).
export const AUTH_NO_REFRESH_URLS: readonly string[] = [
  ENDPOINTS.authLogin,
  ENDPOINTS.authRefresh,
  ENDPOINTS.authLogout,
];
