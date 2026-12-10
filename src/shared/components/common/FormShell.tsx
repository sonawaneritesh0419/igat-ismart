import type { ReactNode } from "react";
import type { FieldErrors, FieldValues, SubmitHandler, UseFormReturn } from "react-hook-form";
import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { cn } from "@/shared/lib/utils";

// Errors kiti aahet (line-item grid madhil suddha) mojto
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

// TInput: form madhil values; TOutput: Zod ne tapasun/badlun dilelya values
export type FormShellProps<TInput extends FieldValues, TOutput = TInput> = {
  form: UseFormReturn<TInput, unknown, TOutput>;
  formId: string;
  // Fakt Zod niyam pass jhalyavar chalto (mag ConfirmDialog, mag API: doc section 8)
  onValidSubmit: SubmitHandler<TOutput>;
  // Save chalu astana sampurna form band (doc section 15)
  disabled?: boolean;
  children: ReactNode;
  className?: string;
};

// MasterForm aani TransactionForm cha samaik bhag: <form>, error count, disabled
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
