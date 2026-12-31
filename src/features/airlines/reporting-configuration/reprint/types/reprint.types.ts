// Reprint: filters and result row (filters follow the old system screen)
export type ReprintFilters = {
  documentType: string;
  documentNumber: string;
  // Copy type (original / duplicate)
  type: string;
};

// One result row
export type ReprintRow = { id: string; documentNumber: string; date: string; documentType: string; party: string; amount: string };

// Complete payload printed when Show is pressed (ready for the future API)
export type ReprintPayload = { operation: "REPORT"; data: Record<string, unknown> };
