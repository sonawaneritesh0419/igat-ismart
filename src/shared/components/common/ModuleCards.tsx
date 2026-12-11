import { ArrowRight, Car, Database, Package, Plane, type LucideIcon } from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { MODULE_LABELS, getModuleRoutes, type ModuleId } from "@/shared/constants";
import { usePermission } from "@/shared/hooks";

const MODULES: { id: Exclude<ModuleId, "common">; icon: LucideIcon }[] = [
  { id: "airlines", icon: Plane },
  { id: "cargo", icon: Package },
  { id: "cab-service", icon: Car },
  { id: "masters", icon: Database },
];


// "Choose business workspace" (wireframe): A card for each module. Clicking a card
// opens the first page the user has access to in that module. 
// Cards are hidden if the user does not have access.
export function ModuleCards() {
  const { canAll } = usePermission();
  const cards = MODULES.map((module) => ({
    ...module,
    firstPage: getModuleRoutes(module.id).find((route) => canAll(route.permissions)),
    pageCount: getModuleRoutes(module.id).filter((route) => canAll(route.permissions)).length,
  })).filter((card) => card.firstPage);

  if (cards.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center text-sm text-muted-foreground">
          No module available, contact your administrator.
        </CardContent>
      </Card>
    );
  }

  return (
    <section aria-labelledby="workspace-heading" className="flex flex-col gap-3">
      <h2 id="workspace-heading" className="text-sm font-semibold">
        Choose business workspace
      </h2>
      <div className="grid gap-4 tablet:grid-cols-2 desktop:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.id}
            to={card.firstPage!.path}
            className="group rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Card className="h-full transition-shadow group-hover:shadow-md">
              <CardHeader>
                <card.icon className="size-6 text-primary" aria-hidden="true" />
                <CardTitle className="mt-2 flex items-center gap-1 text-base font-semibold">
                  Open {MODULE_LABELS[card.id]}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </CardTitle>
                <CardDescription>
                  {card.pageCount} screens · starts at {card.firstPage!.label}
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
