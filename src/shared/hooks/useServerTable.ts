import { useCallback, useEffect, useMemo, useState } from "react";
import type { ApiModule, ApiRequest, PagedResponse, QueryParams, QueryValue, SortDirection } from "@/shared/types";
import { useApi } from "./useApi";

// =====================================================================
// useServerTable: Page, page size, sorting, and filters for lists and reports (doc section 9).
// All paging, sorting, and filtering happen on the SERVER; the browser never loads all rows.
//   const table = useServerTable({ request: reportApi.list });
//   <ReportFilter onShow={form.handleSubmit(table.applyFilters)} ... />
//   <DataTable columns={columns} serverTable={table} />
// =====================================================================

export type ServerSort = { by: string; dir: SortDirection } | null;
export type TableFilters = Record<string, QueryValue | QueryValue[]>;

type ServerTableOptions = {
  // useApi key (doc: "results")
  key?: string;
  // Query params (filters + page, pageSize, sortBy, sortDir) varun request banavto
  request: (params: QueryParams) => ApiRequest;
  initialFilters?: TableFilters;
  pageSize?: number;
  // false (default): // Show button is clicked (applies to report pages), so the first API call is made only then.
  autoLoad?: boolean;
  // Which module the report belongs to (AIRLINES_API_MODULE, CARGO_API_MODULE...)
  module?: ApiModule;
};

export type ServerTable<TRow> = {
  rows: TRow[];
  total: number;
  page: number;
  pageSize: number;
  sort: ServerSort;
  filters: TableFilters;
  hasShown: boolean;
  loading: boolean;
  error: ReturnType<ReturnType<typeof useApi>["stateOf"]>["error"];
  applyFilters: (filters: TableFilters) => void;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  toggleSort: (columnId: string) => void;
  reset: () => void;
  refetch: () => void;
};

export function useServerTable<TRow>({
  key = "results",
  request,
  initialFilters = {},
  pageSize: initialPageSize = 20,
  autoLoad = false,
  module,
}: ServerTableOptions): ServerTable<TRow> {
  const api = useApi({ module });
  const [filters, setFilters] = useState<TableFilters>(initialFilters);
  const [page, setPageState] = useState(1);
  const [pageSize, setPageSizeState] = useState(initialPageSize);
  const [sort, setSort] = useState<ServerSort>(null);
  const [hasShown, setHasShown] = useState(autoLoad);
  // A new API call is needed even if Show is clicked again with the same filters.
  const [version, setVersion] = useState(0);

  const params = useMemo<QueryParams>(
    () => ({
      ...filters,
      page,
      pageSize,
      sortBy: sort?.by,
      sortDir: sort?.dir,
    }),
    [filters, page, pageSize, sort],
  );

  const { get } = api;
  useEffect(() => {
    if (!hasShown) return;
    void get<PagedResponse<TRow>>(key, request(params));
    // Called by the screen; makes an API call when params or version changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasShown, params, version, key, get]);

  const state = api.stateOf<PagedResponse<TRow>>(key);

  const applyFilters = useCallback((next: TableFilters) => {
    setFilters(next);
    setPageState(1); // New filter = page 1
    setHasShown(true);
    setVersion((value) => value + 1);
  }, []);

  const setPage = useCallback((next: number) => setPageState(Math.max(1, next)), []);

  const setPageSize = useCallback((size: number) => {
    setPageSizeState(size);
    setPageState(1);
  }, []);

  //First click: ascending order, second: descending order, third: removes sorting.
  const toggleSort = useCallback((columnId: string) => {
    setSort((current) => {
      if (!current || current.by !== columnId) return { by: columnId, dir: "asc" };
      if (current.dir === "asc") return { by: columnId, dir: "desc" };
      return null;
    });
    setPageState(1);
  }, []);

  const { reset: resetKey } = api;
  const reset = useCallback(() => {
    setFilters(initialFilters);
    setPageState(1);
    setSort(null);
    setHasShown(autoLoad);
    resetKey(key);
   // Use the initialFilters value only for the initial state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoLoad, key, resetKey]);

  const refetch = useCallback(() => setVersion((value) => value + 1), []);

  return {
    rows: state.data?.items ?? [],
    total: state.data?.total ?? 0,
    page,
    pageSize,
    sort,
    filters,
    hasShown,
    loading: state.loading,
    error: state.error,
    applyFilters,
    setPage,
    setPageSize,
    toggleSort,
    reset,
    refetch,
  };
}
