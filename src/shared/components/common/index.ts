// Level 2 components. Screens should import components only from here or from the layout.
export { LoadingSpinner } from "./LoadingSpinner";
export { ErrorBoundary } from "./ErrorBoundary";
export { ProtectedRoute } from "./ProtectedRoute";
export { PermissionGuard } from "./PermissionGuard";
export { PermissionGate } from "./PermissionGate";
export { PageLoader } from "./PageLoader";
export { ScreenPlaceholder, pageMetaFromRoute } from "./ScreenPlaceholder";

// shared building blocks
export { Button, type ButtonProps, type ButtonVariant } from "./Button";
export { ConfirmDialog, type ConfirmDialogProps } from "./ConfirmDialog";
export { EmptyState } from "./EmptyState";
export { ErrorState } from "./ErrorState";
export { SkeletonLoader } from "./SkeletonLoader";
export { DataState } from "./DataState";
export { StatusIndicator, toStatusKind, type StatusKind } from "./StatusIndicator";
export { FormField, type FormFieldProps, type FormFieldType } from "./FormField";
export { DatePicker } from "./DatePicker";
export { MultiSelect } from "./MultiSelect";
export { AccountLookup } from "./AccountLookup";
export { normalizeOptions, optionLabel, type FieldOption, type FieldOptionInput } from "./fieldOptions";
export { FormSection } from "./FormSection";
export { FormShell, countErrors } from "./FormShell";
export { MasterForm } from "./MasterForm";
export { TransactionForm } from "./TransactionForm";
export { EditableDataGrid, type GridColumn } from "./EditableDataGrid";
export { FinancialSummary, type SummaryRow } from "./FinancialSummary";
export { ApprovalPanel } from "./ApprovalPanel";
export { UnsavedChangesGuard } from "./UnsavedChangesGuard";
export { DataTable } from "./DataTable";
export { ReportFilter } from "./ReportFilter";
export { ReportDownloadButtons } from "./ReportDownloadButtons";
export { DocumentPreview } from "./DocumentPreview";
export { ReadOnlyField } from "./ReadOnlyField";

// Common components for entry and report screens.
export { SavedDocument } from "./SavedDocument";
export { EntryDialogs } from "./EntryDialogs";
export { DenominationDialog, DENOMINATIONS, type DenominationCounts } from "./DenominationDialog";

// Home
export { KpiCard } from "./KpiCard";
export { ChartCard } from "./ChartCard";
export { ModuleCards } from "./ModuleCards";
