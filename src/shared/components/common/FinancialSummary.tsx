import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { cn } from "@/shared/lib/utils";
import { formatAmount } from "@/shared/utils";

export type SummaryRow = {
  label: string;
  // Decimal text (udaharan "1234.50") kiva number
  value: string | number | null | undefined;
  // true: Total / Net sathi motha aani varti resha
  emphasis?: boolean;
};

type FinancialSummaryProps = {
  title?: string;
  rows: SummaryRow[];
  // true: ₹ chinha dakhva
  currency?: boolean;
  className?: string;
};

// Totals block (doc section 8): Fare, Tax, Commission, Net... Screen var dakhavla jato,
// pan backend parat hisheb karto (doc section 10, rule 9).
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
