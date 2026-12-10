

// =====================================================================
// Permission names. Format: "resource:action".
// Always use these constants in the code to avoid typing incorrect permission names.
// Verify these permissions once the backend team provides the final roles and permissions list.
// =====================================================================

export const PERMISSIONS = {
  // Module access
  AIRLINES_ACCESS: "airlines:access",
  CARGO_ACCESS: "cargo:access",
  CAB_ACCESS: "cab:access",
  MASTERS_ACCESS: "masters:access",

  // Access to Transactions (invoice, receipt, payment, notes, etc...)
  TRANSACTION_VIEW: "transaction:view",
  TRANSACTION_CREATE: "transaction:create",
  TRANSACTION_UPDATE: "transaction:update",
  TRANSACTION_APPROVE: "transaction:approve",
  TRANSACTION_PRINT: "transaction:print",
  TRANSACTION_EXPORT: "transaction:export",

  // Access to Reports
  REPORT_VIEW: "report:view",
  REPORT_PRINT: "report:print",
  REPORT_EXPORT: "report:export",

  // Access to Masters and Employees
  MASTER_VIEW: "master:view",
  MASTER_CREATE: "master:create",
  MASTER_UPDATE: "master:update",
  MASTER_DISABLE: "master:disable",
  EMPLOYEE_VIEW: "employee:view",
  EMPLOYEE_CREATE: "employee:create",
  EMPLOYEE_DISABLE: "employee:disable",

  // Configuration (Parametric setup, Updations, SUN interface, Broadcasting)
  CONFIG_VIEW: "config:view",
  CONFIG_UPDATE: "config:update",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS: Permission[] = Object.values(PERMISSIONS);
