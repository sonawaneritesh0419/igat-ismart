import type { ReactNode } from "react";
import type { FieldValues } from "react-hook-form";
import { FormShell, type FormShellProps } from "./FormShell";

type TransactionFormProps<TInput extends FieldValues, TOutput = TInput> = FormShellProps<TInput, TOutput> & {
  // Line-items (EditableDataGrid) section
  lineItems?: ReactNode;
  // Totals (FinancialSummary): Displayed on the right side on desktop.
  summary?: ReactNode;
};

// Layout for financial screens (receipts, payments, notes, invoices):
// Form sections -> line items -> totals
export function TransactionForm<TInput extends FieldValues, TOutput = TInput>({
  lineItems,
  summary,
  children,
  ...shell
}: TransactionFormProps<TInput, TOutput>) {
  return (
    <FormShell {...shell}>
      {children}
      {lineItems}
      {summary && <div className="flex justify-end">{summary}</div>}
    </FormShell>
  );
}
