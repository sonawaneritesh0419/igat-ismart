import type { ReactNode } from "react";
import type { FieldErrors, FieldValues, SubmitHandler, UseFormReturn } from "react-hook-form";
import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { cn } from "@/shared/lib/utils";

// Counts the number of errors, including errors in the line-item grid.
export function countErrors(errors: FieldErrors | undefined): number {
  if (!errors) return 0;
  let count = 0;
  const walk = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    if ("message" in node && typeof (node as { message?: unknown }).message === "string") {
      count += 1;
      return;
    }
    for (const value of Object.values(node as Record<string, unknown>)) walk(value);
  };
  walk(errors);
  return count;
}

// TInput: Form values; TOutput: Values validated or transformed by Zod.
export type FormShellProps<TInput extends FieldValues, TOutput = TInput> = {
  form: UseFormReturn<TInput, unknown, TOutput>;
  formId: string;
  // Runs only after Zod validation passes (then ConfirmDialog, followed by API call).
  onValidSubmit: SubmitHandler<TOutput>;
  // Disables the entire form while saving.
  disabled?: boolean;
  children: ReactNode;
  className?: string;
};

// Common part shared by MasterForm and TransactionForm: <form>, error count, and disabled state.
export function FormShell<TInput extends FieldValues, TOutput = TInput>({
  form,
  formId,
  onValidSubmit,
  disabled,
  children,
  className,
}: FormShellProps<TInput, TOutput>) {
  const { errors, submitCount } = form.formState;
  const errorCount = submitCount > 0 ? countErrors(errors) : 0;

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValidSubmit)} className={className}>
      <fieldset disabled={disabled} className={cn("flex min-w-0 flex-col gap-4", disabled && "opacity-80")}>
        {errorCount > 0 && (
          <Alert variant="destructive">
            <CircleAlert aria-hidden="true" />
            <AlertDescription>
              Please correct the {errorCount === 1 ? "highlighted field" : `${errorCount} highlighted fields`}.
            </AlertDescription>
          </Alert>
        )}
        {children}
      </fieldset>
    </form>
  );
}
