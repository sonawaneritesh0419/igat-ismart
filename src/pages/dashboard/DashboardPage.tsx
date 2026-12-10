import { Car, Database, Package, Plane, type LucideIcon } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "@/features/auth";
import { pageMetaFromRoute } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { MODULE_LABELS, getModuleRoutes, type ModuleId } from "@/shared/constants";
import { usePermission } from "@/shared/hooks";

const MODULES: { id: Exclude<ModuleId, "common">; icon: LucideIcon }[] = [
  { id: "airlines", icon: Plane },
  { id: "cargo", icon: Package },
  { id: "cab-service", icon: Car },
  { id: "masters", icon: Database },
];

// Home (doc section 7): pratyek module sathi ek card. Card user la disnara
// tya module cha pahila page ughadto. Charts Phase 10 madhe yetil.
export default function DashboardPage() {
  const { user } = useAuth();
  const { canAll } = usePermission();

  const cards = MODULES.map((module) => {
    const firstPage = getModuleRoutes(module.id).find((route) => canAll(route.permissions));
    return { ...module, firstPage };
  }).filter((card) => card.firstPage);

  return (
    <PageContainer pageMeta={pageMetaFromRoute("dashboard", `Welcome, ${user?.displayName ?? ""}`)}>
      {cards.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            No module available, contact your administrator.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
          {cards.map((card) => (
            <Link
              key={card.id}
              to={card.firstPage!.path}
              className="rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader>
                  <card.icon className="size-6 text-primary" aria-hidden="true" />
                  <CardTitle className="mt-2 text-base font-semibold">{MODULE_LABELS[card.id]}</CardTitle>
                  <CardDescription>Open {card.firstPage!.label}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </PageContainer>
  );
}
