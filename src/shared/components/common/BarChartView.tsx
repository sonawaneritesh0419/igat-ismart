import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { ChartWidgetData } from "@/shared/types";
import { formatAmount, formatCompactAmount } from "@/shared/utils";

// Chart colors are taken from variables.css (hex values are defined only there).
const SERIES_COLORS = ["var(--chart-1)", "var(--chart-3)", "var(--chart-2)", "var(--chart-4)", "var(--chart-5)"];

// Recharts bar chart. ChartCard loads this file lazily, so Recharts is loaded only on the Home page.
export default function BarChartView({ chart, title, height }: { chart: ChartWidgetData; title: string; height: number }) {
  return (
    <div role="img" aria-label={`${title} chart`} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chart.points} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis tickFormatter={(value: number) => formatCompactAmount(value)} tickLine={false} axisLine={false} fontSize={12} width={64} />
          <Tooltip
            formatter={(value) => formatAmount(String(value), { currency: true })}
            cursor={{ fill: "var(--muted)" }}
            contentStyle={{ borderRadius: 8, borderColor: "var(--border)", fontSize: 12 }}
          />
          {chart.series.length > 1 && <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />}
          {chart.series.map((series, index) => (
            <Bar
              key={series.key}
              dataKey={series.key}
              name={series.label}
              fill={SERIES_COLORS[index % SERIES_COLORS.length]}
              radius={[4, 4, 0, 0]}
              maxBarSize={36}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
