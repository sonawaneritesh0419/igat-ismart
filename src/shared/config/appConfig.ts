

// App information: Used in the header and footer.
export const appConfig = {
  appName: "iSmart / IGAT",
  productName: "iSmart",
  companyName: "InterGlobe Air Transport",
  version: "0.1.0",
  environment: import.meta.env.MODE,
} as const;


// Home: List of cards and charts. Widgets are hidden if the user does not have permission.
// Proposed: The business team / backend team will finalize the actual KPIs.
export type DashboardWidgetConfig = {
  key: string;
  title: string;
  permission?: string;
};

export const DASHBOARD_KPIS: DashboardWidgetConfig[] = [
  { key: "airlines-sales-today", title: "Airlines sales today", permission: "airlines:access" },
  { key: "cargo-sales-today", title: "Cargo sales today", permission: "cargo:access" },
  { key: "collections-today", title: "Collections today", permission: "transaction:view" },
  { key: "pending-approvals", title: "Pending approvals", permission: "transaction:approve" },
];

export const DASHBOARD_CHARTS: (DashboardWidgetConfig & { description: string; stacked?: boolean })[] = [
  { key: "sales-trend", title: "Sales – last 7 days", description: "Airlines and cargo invoices by day", permission: "transaction:view" },
  { key: "collections-by-mode", title: "Collections by payment mode", description: "This month", permission: "transaction:view" },
];
