// Server-side pagination.
// Update parameter names here once confirmed by the backend team.

export type SortDirection = "asc" | "desc";

export type ListParams = {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortDir?: SortDirection;
};

export type PagedResponse<TItem> = {
  items: TItem[];
  total: number;
};
