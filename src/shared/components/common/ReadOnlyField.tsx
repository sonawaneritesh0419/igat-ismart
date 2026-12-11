import { Field, FieldDescription, FieldLabel } from "@/shared/components/ui/field";
import { cn } from "@/shared/lib/utils";
import { formatAmount } from "@/shared/utils";

type ReadOnlyFieldProps = {
  label: string;
  value: string | number | null | undefined;
  // "amount": Indian paddhat (12,34,567.50)
  format?: "text" | "amount";
  description?: string;
  className?: string;
};

// Calculated / backend ne dilela field (Total, Net value, Invoice number): fakt dakhavto, pathavat nahi
// (doc section 10, rule 9).
export function ReadOnlyField({ label, value, format = "text", description, className }: ReadOnlyFieldProps) {
  const text = format === "amount" ? formatAmount(value) : value === null || value === undefined ? "" : String(value);
  return (
    <Field className={className}>
      <FieldLabel>{label}</FieldLabel>
      <output
        aria-label={label}
        className={cn(
          "flex h-9 items-center rounded-lg border border-dashed bg-muted/40 px-2.5 text-sm",
          format === "amount" && "justify-end tabular-nums",
          !text && "text-muted-foreground",
        )}
      >
        {text || "—"}
      </output>
      {description && <FieldDescription>{description}</FieldDescription>}
    </Field>
  );
}
