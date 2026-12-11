import { useEffect, useMemo, useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type RowData,
  type RowSelectionState,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Checkbox } from "@/shared/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/components/ui/table";
import type { ServerTable } from "@/shared/hooks/useServerTable";
import { cn } from "@/shared/lib/utils";
import { Button } from "./Button";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { SkeletonLoader } from "./SkeletonLoader";

declare module "@tanstack/react-table" {
  // Column variable: meta: { align: "right" } (aligns the amount to the right).
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    align?: "left" | "right" | "center";
  }
}

const PAGE_SIZES = [10, 20, 50, 100];

type DataTableProps<TRow> = {
  columns: ColumnDef<TRow, unknown>[];
  // Server mode (lists, reports): Pagination, sorting, and filters are handled by the server.
  serverTable?: ServerTable<TRow>;
  // Client mode: Used for small datasets that are already available on the frontend
  // (for example, results displayed after clicking Get Details).
  data?: TRow[];
  loading?: boolean;
  emptyMessage?: string;
  getRowId?: (row: TRow, index: number) => string;
  // "Select" column (Refund advice to HO, Payment of credit notes...)
  enableRowSelection?: boolean;
  onSelectionChange?: (rows: TRow[]) => void;
  caption?: string;
};


// Table: Uses TanStack Table with shadcn Table.
// Handles all table states in one place:
// Loading, error, empty, "Choose filters and press Show",
// and showing old data with a small spinner while loading the next page.

export function DataTable<TRow>({
  columns,
  serverTable,
  data,
  loading,
  emptyMessage,
  getRowId,
  enableRowSelection,
  onSelectionChange,
  caption,
}: DataTableProps<TRow>) {
  const isServer = !!serverTable;
  const rows = useMemo(() => (isServer ? serverTable.rows : (data ?? [])), [isServer, serverTable?.rows, data]);
  const isLoading = isServer ? serverTable.loading : !!loading;
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});

  // Clear the selection when new data is loaded.
  useEffect(() => setRowSelection({}), [rows]);

  const allColumns = useMemo<ColumnDef<TRow, unknown>[]>(() => {
    if (!enableRowSelection) return columns;
    const select: ColumnDef<TRow, unknown> = {
      id: "__select",
      enableSorting: false,
      header: ({ table }) => (
        <Checkbox
          aria-label="Select all rows on this page"
          checked={table.getIsAllPageRowsSelected()}
          indeterminate={table.getIsSomePageRowsSelected()}
          onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked === true)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          aria-label={`Select row ${row.index + 1}`}
          checked={row.getIsSelected()}
          onCheckedChange={(checked) => row.toggleSelected(checked === true)}
        />
      ),
    };
    return [select, ...columns];
  }, [columns, enableRowSelection]);

  const table = useReactTable({
    data: rows,
    columns: allColumns,
    getRowId,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    manualSorting: true,
    enableRowSelection,
    state: { rowSelection },
    onRowSelectionChange: (updater) => {
      setRowSelection((current) => {
        const next = typeof updater === "function" ? updater(current) : updater;
        if (onSelectionChange) {
          const selected = Object.keys(next).filter((id) => next[id]);
          queueMicrotask(() =>
            onSelectionChange(table.getRowModel().rows.filter((row) => selected.includes(row.id)).map((row) => row.original)),
          );
        }
        return next;
      });
    },
  });

  // ---- States ----
  let body: React.ReactNode = null;
  const hasRows = rows.length > 0;
  if (isServer && !serverTable.hasShown) {
    body = <EmptyState kind="before-search" />;
  } else if (!hasRows && isLoading) {
    body = <SkeletonLoader variant="table" columns={Math.min(allColumns.length, 6)} className="p-3" />;
  } else if (!hasRows && isServer && serverTable.error && !serverTable.error.cancelled) {
    body = (
      <ErrorState
        message={serverTable.error.message}
        requestId={serverTable.error.requestId}
        onRetry={serverTable.refetch}
      />
    );
  } else if (!hasRows) {
    body = <EmptyState message={emptyMessage} />;
  }

  const sort = serverTable?.sort;
  const totalPages = isServer ? Math.max(1, Math.ceil(serverTable.total / serverTable.pageSize)) : 1;
  const from = isServer && serverTable.total > 0 ? (serverTable.page - 1) * serverTable.pageSize + 1 : 0;
  const to = isServer ? Math.min(serverTable.page * serverTable.pageSize, serverTable.total) : rows.length;

  return (
    <div className="flex flex-col gap-2">
      <div className="relative overflow-x-auto rounded-lg border bg-card">
        {isLoading && hasRows && (
          <div className="absolute top-2 right-2 z-10" role="status" aria-label="Loading">
            <Loader2 className="size-4 animate-spin text-primary" aria-hidden="true" />
          </div>
        )}
        <Table className="min-w-[540px]">
          {caption && <caption className="sr-only">{caption}</caption>}
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="bg-muted/60 hover:bg-muted/60">
                {group.headers.map((header) => {
                  const align = header.column.columnDef.meta?.align;
                  const sortable = isServer && header.column.getCanSort() && header.column.id !== "__select";
                  const active = sort?.by === header.column.id ? sort.dir : null;
                  const content = header.isPlaceholder
                    ? null
                    : flexRender(header.column.columnDef.header, header.getContext());
                  return (
                    <TableHead
                      key={header.id}
                      className={cn(align === "right" && "text-right", align === "center" && "text-center", header.column.id === "__select" && "w-10")}
                      aria-sort={active === "asc" ? "ascending" : active === "desc" ? "descending" : undefined}
                    >
                      {sortable ? (
                        <button
                          type="button"
                          className={cn("inline-flex items-center gap-1 font-medium hover:text-foreground", align === "right" && "flex-row-reverse")}
                          onClick={() => serverTable.toggleSort(header.column.id)}
                        >
                          {content}
                          {active === "asc" ? (
                            <ArrowUp className="size-3.5 print:hidden" aria-hidden="true" />
                          ) : active === "desc" ? (
                            <ArrowDown className="size-3.5 print:hidden" aria-hidden="true" />
                          ) : (
                            <ArrowUpDown className="size-3.5 print:hidden opacity-40" aria-hidden="true" />
                          )}
                        </button>
                      ) : (
                        content
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          {!body && (
            <TableBody className={cn(isLoading && "opacity-60")}>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() ? "selected" : undefined}>
                  {row.getVisibleCells().map((cell) => {
                    const align = cell.column.columnDef.meta?.align;
                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(align === "right" && "text-right tabular-nums", align === "center" && "text-center")}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          )}
        </Table>
        {body}
      </div>

      {isServer && serverTable.hasShown && serverTable.total > 0 && (
        <div data-print="hide" className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>Rows per page</span>
            <Select
              items={PAGE_SIZES.map((size) => ({ value: String(size), label: String(size) }))}
              value={String(serverTable.pageSize)}
              onValueChange={(value) => value && serverTable.setPageSize(Number(value))}
            >
              <SelectTrigger size="sm" className="w-18 bg-card" aria-label="Rows per page">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {PAGE_SIZES.map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span>
              {from}–{to} of {serverTable.total}
            </span>
            <Button
              variant="icon"
              size="small"
              icon={ChevronLeft}
              tooltip="Previous page"
              disabled={serverTable.page <= 1 || isLoading}
              onClick={() => serverTable.setPage(serverTable.page - 1)}
            />
            <span>
              Page {serverTable.page} of {totalPages}
            </span>
            <Button
              variant="icon"
              size="small"
              icon={ChevronRight}
              tooltip="Next page"
              disabled={serverTable.page >= totalPages || isLoading}
              onClick={() => serverTable.setPage(serverTable.page + 1)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
