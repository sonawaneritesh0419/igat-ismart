import type { ReactNode } from "react";
import { toApiError } from "@/shared/api";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { SkeletonLoader } from "./SkeletonLoader";

type DataStateProps<T> = {
  data: T | null | undefined;
  loading: boolean;
  error?: unknown;
  onRetry?: () => void;
  // Checks whether the data is empty. Default: an empty list or null.
  isEmpty?: (data: T) => boolean;
  skeleton?: "form" | "table" | "card" | ReactNode;
  empty?: ReactNode;
  children: (data: T) => ReactNode;
};

function defaultIsEmpty(data: unknown) {
  return Array.isArray(data) ? data.length === 0 : data === null || data === undefined;
}

// =====================================================================
// Selects one of the following states: loading, error, empty, or data.
// Works with both useApi state and TanStack Query:
//
// <DataState data={state.data} loading={state.loading} error={state.error} onRetry={reload}>
//   {(rows) => <Table rows={rows} />}
// </DataState>
//
// If old data is available, it keeps showing while refetching.
// This prevents the screen from becoming completely blank.
// =====================================================================

export function DataState<T>({ data, loading, error, onRetry, isEmpty, skeleton = "card", empty, children }: DataStateProps<T>) {
  const hasData = data !== null && data !== undefined;

  if (!hasData && error) {
    const apiError = toApiError(error);
    if (!apiError.cancelled) {
      return <ErrorState message={apiError.message} requestId={apiError.requestId} onRetry={onRetry} />;
    }
  }

  if (!hasData && loading) {
    if (skeleton === "form" || skeleton === "table" || skeleton === "card") {
      return <SkeletonLoader variant={skeleton as "form" | "table" | "card"} />;
    }
    return <>{skeleton}</>;
  }

  if (!hasData || (isEmpty ? isEmpty(data) : defaultIsEmpty(data))) {
    return <>{empty ?? <EmptyState />}</>;
  }

  return <>{children(data)}</>;
}
