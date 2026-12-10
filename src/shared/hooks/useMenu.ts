import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchMenu } from "@/shared/api";
import { routeRegistry } from "@/shared/constants";
import type { MenuItem } from "@/shared/types";
import { usePermission } from "./usePermission";

const routesById = new Map(routeRegistry.map((route) => [route.id, route]));
const DASHBOARD_ID = "home";

// Maps the "home" ID from the menu to "dashboard" in the route registry.
function routeFor(item: MenuItem) {
  return routesById.get(item.id === DASHBOARD_ID ? "dashboard" : item.id);
}

// Shows only the menu items the user is allowed to access.
// - Page: Requires all route permissions (module access + view) and the menu permission.
// - Category / Module: Displayed only if at least one page is accessible.
// - Module access is already checked in each page route, so no separate module check is needed.
// - This allows every logged-in user to see "Change Password".
// - Always get page paths from the route registry to keep the menu and router consistent.


export function filterMenu(
  items: MenuItem[],
  can: (permission: string) => boolean,
  canAll: (permissions: readonly string[]) => boolean,
): MenuItem[] {
  const result: MenuItem[] = [];
  for (const item of items) {
    if (item.children) {
      const children = filterMenu(item.children, can, canAll);
      if (children.length > 0) result.push({ ...item, children });
      continue;
    }

    const route = routeFor(item);
    if (!route) continue; // If a route is missing from the route registry, treat it as a broken link and do not display it in the menu.
    if (!canAll(route.permissions)) continue;
    if (item.permission && route.permissions.length > 0 && !can(item.permission)) continue;
    result.push({ ...item, path: route.path, legacy: route.legacy ?? item.legacy });
  }
  return result;
}

// Fetches the sidebar menu from the server (using cache) and filters it based on user permissions.
export function useMenu() {
  const { can, canAll } = usePermission();
  const query = useQuery({ queryKey: ["menu"], queryFn: fetchMenu, staleTime: 30 * 60 * 1000 });

  const items = useMemo(
    () => (query.data ? filterMenu(query.data, can, canAll) : []),
    [query.data, can, canAll],
  );

  return {
    items,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
  };
}
