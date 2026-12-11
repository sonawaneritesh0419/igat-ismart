import { TrendingDown, TrendingUp, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { useDashboardWidget, type DashboardScope } from "@/shared/hooks";
import { cn } from "@/shared/lib/utils";
import type { KpiWidgetData } from "@/shared/types";
import { formatAmount } from "@/shared/utils";
import { DataState } from "./DataState";

type KpiCardProps = {
  widgetKey: string;
  title: string;
  icon?: LucideIcon;
  scope: DashboardScope;
};

// A single Home metric: Has its own skeleton, Retry, and "no data" state.
export function KpiCard({ widgetKey, title, icon: Icon, scope }: KpiCardProps) {
  const query = useDashboardWidget<KpiWidgetData>(widgetKey, scope);
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {Icon && <Icon className="size-5 text-primary" aria-hidden="true" />}
      </CardHeader>
      <CardContent>
        <DataState
          data={query.data}
          loading={query.isLoading}
          error={query.error}
          onRetry={() => void query.refetch()}
          empty={<p className="text-sm text-muted-foreground">No data for this period.</p>}
        >
          {(kpi) => (
            <div className="flex flex-col gap-1">
              <p className="text-2xl font-semibold tabular-nums">
                {kpi.format === "amount" ? formatAmount(kpi.value, { currency: true }) : Number(kpi.value).toLocaleString("en-IN")}
              </p>
              {kpi.change !== undefined && (
                <p
                  className={cn(
                    "flex items-center gap-1 text-xs",
                    kpi.change >= 0 ? "text-(--status-approved-text)" : "text-destructive",
                  )}
                >
                  {kpi.change >= 0 ? <TrendingUp className="size-3.5" aria-hidden="true" /> : <TrendingDown className="size-3.5" aria-hidden="true" />}
                  {kpi.change >= 0 ? "+" : ""}
                  {kpi.change}% {kpi.caption ?? "vs last week"}
                </p>
              )}
            </div>
          )}
        </DataState>
      </CardContent>
    </Card>
  );
}
