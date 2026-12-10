import { Construction } from "lucide-react";
import { PageContainer } from "@/shared/components/layout/PageContainer";
import { Badge } from "@/shared/components/ui/badge";
import { Card, CardContent } from "@/shared/components/ui/card";
import { CATEGORY_LABELS, MODULE_LABELS, ROUTE_PATHS, getRoute } from "@/shared/constants";
import type { PageMeta } from "@/shared/types";

// Creates page metadata for PageHeader using the route registry:
// Home > Module > Category > Page.
export function pageMetaFromRoute(routeId: string, description?: string): PageMeta {
  const route = getRoute(routeId);
  if (route.id === "dashboard") return { title: route.label, description, breadcrumb: [{ label: "Home" }] };
  const breadcrumb: PageMeta["breadcrumb"] = [{ label: "Home", to: ROUTE_PATHS.dashboard }];
  if (route.module !== "common") breadcrumb.push({ label: MODULE_LABELS[route.module] });
  if (route.category && route.module !== "cab-service") {
    breadcrumb.push({ label: CATEGORY_LABELS[route.category] ?? route.category });
  }
  breadcrumb.push({ label: route.label });
  return { title: route.label, description, breadcrumb };
}

// Displays this placeholder until the actual screen is ready.
export function ScreenPlaceholder({ routeId }: { routeId: string }) {
  const route = getRoute(routeId);
  const description = route.legacy
    ? "Legacy workflow: confirm retention before development."
    : undefined;

  return (
    <PageContainer
      pageMeta={pageMetaFromRoute(routeId, description)}
      actions={route.legacy ? <Badge variant="secondary">Legacy</Badge> : undefined}
    >
      <Card>
        <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
          <Construction className="size-8 text-muted-foreground" aria-hidden="true" />
          <p className="font-medium">This screen will be built in a later phase.</p>
          <p className="text-xs text-muted-foreground">Route: {route.path}</p>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
