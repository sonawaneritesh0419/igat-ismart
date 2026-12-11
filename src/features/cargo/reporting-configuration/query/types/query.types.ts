// Query: filters aani result chi ol (doc section 6)

export type QueryFilters = {
  parameterSelection: string;
  document: string;
};

// Result madhli ek ol
export type QueryRow = { id: string; reference: string; description: string };
