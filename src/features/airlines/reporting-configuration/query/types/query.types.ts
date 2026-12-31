// Query: filters and result row (filters follow the old system screen)
export type QueryFilters = {
  // Parameter selection (Masters ...) and the document to look at
  parameterSelection: string;
  document: string;
};

// One result row
export type QueryRow = { id: string; reference: string; description: string };

// Complete payload printed when Show is pressed (ready for the future API)
export type QueryPayload = { operation: "REPORT"; data: Record<string, unknown> };
