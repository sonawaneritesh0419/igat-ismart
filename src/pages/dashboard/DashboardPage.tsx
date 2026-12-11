import { CircleDollarSign, ClipboardCheck, Package, Plane, type LucideIcon } from "lucide-react";
import { useAuth, WorkspaceSwitcher } from "@/features/auth";
import { ChartCard, KpiCard, ModuleCards, PermissionGate, pageMetaFromRoute } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { DASHBOARD_CHARTS, DASHBOARD_KPIS } from "@/shared/constants";

const KPI_ICONS: Record<string, LucideIcon> = {
  "airlines-sales-today": Plane,
  "cargo-sales-today": Package,
  "collections-today": CircleDollarSign,
  "pending-approvals": ClipboardCheck,
};

// Home (Phase 10, wireframe + Option A): workspace, module cards, akde aani charts.
// Page fakt mandani karto; data pratyek card swataha aanto (vegla loading / error).
export default function DashboardPage() {
  const { user, financialYear, location } = useAuth();
  const scope = { financialYear, location };

  return (
    <PageContainer pageMeta={pageMetaFromRoute("dashboard", `Welcome, ${user?.displayName ?? ""}`)}>
      <WorkspaceSwitcher />
      <ModuleCards />

      <section aria-label="Key figures" className="grid items-start gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
        {DASHBOARD_KPIS.map((kpi) => (
          <PermissionGate key={kpi.key} permission={kpi.permission ?? []}>
            <KpiCard widgetKey={kpi.key} title={kpi.title} icon={KPI_ICONS[kpi.key]} scope={scope} />
          </PermissionGate>
        ))}
      </section>

      <section aria-label="Charts" className="grid gap-4 desktop:grid-cols-2">
        {DASHBOARD_CHARTS.map((chart) => (
          <PermissionGate key={chart.key} permission={chart.permission ?? []}>
            <ChartCard widgetKey={chart.key} title={chart.title} description={chart.description} scope={scope} />
          </PermissionGate>
        ))}
      </section>
    </PageContainer>
  );
}
