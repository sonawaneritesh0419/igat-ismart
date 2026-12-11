// Reprint: filters aani result chi ol (doc section 6)

export type ReprintFilters = {
  documentType: string;
  documentNumber: string;
  type: string;
};

// Result madhli ek ol (Proposed columns)
export type ReprintRow = { id: string; documentNumber: string; date: string; documentType: string; party: string; amount: string };
