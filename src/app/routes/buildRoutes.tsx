import type { ComponentType, LazyExoticComponent } from "react";
import type { RouteObject } from "react-router";
import { PermissionGuard } from "@/shared/components/common";
import { getModuleRoutes, type ModuleId } from "@/shared/constants";

export type PageMap = Record<string, LazyExoticComponent<ComponentType>>;

// Creates routes for each module using the route registry:
// path + PermissionGuard + lazy-loaded page.
// If a route exists in the registry but its page is missing (or vice versa),
// it throws an error immediately so the issue is not hidden.

export function buildRoutes(module: ModuleId, pages: PageMap): RouteObject[] {
  const entries = getModuleRoutes(module);

  for (const entry of entries) {
    if (!pages[entry.id]) throw new Error(`Route "${entry.id}" has no page in ${module} routes`);
  }
  for (const id of Object.keys(pages)) {
    if (!entries.some((entry) => entry.id === id)) {
      throw new Error(`Page "${id}" is not in the route registry`);
    }
  }

  return entries.map((entry) => {
    const Page = pages[entry.id];
    return {
      path: entry.path,
      element: (
        <PermissionGuard permissions={entry.permissions}>
          <Page />
        </PermissionGuard>
      ),
    };
  });
}
