import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { cn } from "@/shared/lib/utils";
import { formatAmount } from "@/shared/utils";

export type SummaryRow = {
  label: string;
  // Decimal value as text (for example, "1234.50") or as a number.
  value: string | number | null | undefined;
  // true: Displays the Total / Net value in a larger font with a top border.
  emphasis?: boolean;
};

type FinancialSummaryProps = {
  title?: string;
  rows: SummaryRow[];
  // true: Displays the ₹ currency symbol.
  currency?: boolean;
  className?: string;
};

// Summary block: Displays Fare, Tax, Commission, Net, etc. on the screen.
// The backend calculates these values again.
export function FinancialSummary({ title = "Summary", rows, currency = true, className }: FinancialSummaryProps) {
  return (
    <Card className={cn("w-full tablet:max-w-sm", className)}>
      <CardHeader>
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="flex flex-col gap-2 text-sm">
          {rows.map((row) => (
            <div
              key={row.label}
              className={cn("flex items-center justify-between gap-4", row.emphasis && "border-t pt-2 text-base font-semibold")}
            >
              <dt className={cn(!row.emphasis && "text-muted-foreground")}>{row.label}</dt>
              <dd className="tabular-nums">{formatAmount(row.value, { currency }) || "—"}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
