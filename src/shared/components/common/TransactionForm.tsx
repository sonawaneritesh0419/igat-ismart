import type { ReactNode } from "react";
import type { FieldValues } from "react-hook-form";
import { FormShell, type FormShellProps } from "./FormShell";

type TransactionFormProps<TInput extends FieldValues, TOutput = TInput> = FormShellProps<TInput, TOutput> & {
  // Line-items (EditableDataGrid) section
  lineItems?: ReactNode;
  // Totals (FinancialSummary): desktop var ujvikade
  summary?: ReactNode;
};

// Paise che screens (receipts, payments, notes, invoices) cha layout (doc section 8):
// form sections -> line items -> totals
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
