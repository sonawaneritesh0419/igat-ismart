import { lazy, Suspense } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { useDashboardWidget, type DashboardScope } from "@/shared/hooks";
import type { ChartWidgetData } from "@/shared/types";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { formatAmount } from "@/shared/utils";
import { DataState } from "./DataState";

// Recharts is a large library: Load it only when displaying a chart (doc section 6: code splitting).
const BarChartView = lazy(() => import("./BarChartView"));

type ChartCardProps = {
  widgetKey: string;
  title: string;
  description?: string;
  scope: DashboardScope;
  height?: number;
};

// Home cha bar chart (Recharts, doc section 1). Swatacha skeleton, Retry aani "no data".
// Screen reader sathi khali lapavleli table suddha (chart chitra vachta yet nahi).
export function ChartCard({ widgetKey, title, description, scope, height = 280 }: ChartCardProps) {
  const query = useDashboardWidget<ChartWidgetData>(widgetKey, scope);
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <DataState
          data={query.data}
          loading={query.isLoading}
          error={query.error}
          onRetry={() => void query.refetch()}
          isEmpty={(chart) => chart.points.length === 0}
          empty={<p className="py-10 text-center text-sm text-muted-foreground">No data for this period.</p>}
        >
          {(chart) => (
            <>
              <Suspense fallback={<Skeleton className="w-full" style={{ height }} />}>
                <BarChartView chart={chart} title={title} height={height} />
              </Suspense>
              <table className="sr-only">
                <caption>{title}</caption>
                <thead>
                  <tr>
                    <th scope="col">Label</th>
                    {chart.series.map((series) => (
                      <th key={series.key} scope="col">
                        {series.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {chart.points.map((point) => (
                    <tr key={point.label}>
                      <th scope="row">{point.label}</th>
                      {chart.series.map((series) => (
                        <td key={series.key}>{formatAmount(String(point[series.key] ?? 0), { currency: true })}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </DataState>
      </CardContent>
    </Card>
  );
}
