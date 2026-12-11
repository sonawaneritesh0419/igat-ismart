import { ENDPOINTS } from "@/shared/api";

// Ya screen la lagnare URLs: sagle shared/api/apiEndpoints.ts madhun (doc section 9)
export const SALE_INVOICE_ENDPOINTS = {
  list: ENDPOINTS.saleInvoices,
  save: ENDPOINTS.saleInvoices,
  debtors: ENDPOINTS.debtors,
  costCentres: ENDPOINTS.costCentres,
} as const;
