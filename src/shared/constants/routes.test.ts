import { describe, expect, it } from "vitest";
import { mockMenu } from "@/shared/api/mockData";
import type { MenuItem } from "@/shared/types";
import { airlinesRoutes, cabServiceRoutes, cargoRoutes, mastersRoutes } from "@/app/routes";
import { ALL_PERMISSIONS } from "./permissions";
import { routeRegistry } from "./routes";
import { getMenuIcon, iconMap } from "./sidebarConfig";

function menuPages(items: MenuItem[], out: MenuItem[] = []) {
  for (const item of items) {
    if (item.children) menuPages(item.children, out);
    else out.push(item);
  }
  return out;
}

// Route registry test : Every menu item must have a route, and every route must have a permission.
describe("route registry", () => {
  it("has 94 entries with unique ids and paths", () => {
    expect(routeRegistry).toHaveLength(94);
    expect(new Set(routeRegistry.map((route) => route.id)).size).toBe(94);
    expect(new Set(routeRegistry.map((route) => route.path)).size).toBe(94);
  });

  it("every menu item has a route with the same path", () => {
    const pages = menuPages(mockMenu);
    expect(pages).toHaveLength(93); // Home + 92
    for (const page of pages) {
      const route = routeRegistry.find((entry) => entry.id === (page.id === "home" ? "dashboard" : page.id));
      expect(route, page.id).toBeTruthy();
      expect(route!.path).toBe(page.path);
    }
  });

  it("every permission used is a known permission", () => {
    const known = new Set<string>(ALL_PERMISSIONS);
    for (const route of routeRegistry) for (const permission of route.permissions) expect(known.has(permission), `${route.id} ${permission}`).toBe(true);
    for (const page of menuPages(mockMenu)) if (page.permission) expect(known.has(page.permission)).toBe(true);
  });

  it("module route files cover all 92 pages (37 + 34 + 4 + 17)", () => {
    expect(airlinesRoutes).toHaveLength(37);
    expect(cargoRoutes).toHaveLength(34);
    expect(cabServiceRoutes).toHaveLength(4);
    expect(mastersRoutes).toHaveLength(17);
  });

  it("only the 2 legacy pages are marked legacy", () => {
    expect(routeRegistry.filter((route) => route.legacy).map((route) => route.id).sort()).toEqual([
      "airlines.psr-finalization",
      "airlines.ticket-inventory-receipt",
    ]);
  });

  it("every menu icon exists in the icon map", () => {
    const walk = (items: MenuItem[]) =>
      items.forEach((item) => {
        if (item.icon) expect(iconMap[item.icon], item.icon).toBeTruthy();
        if (item.children) walk(item.children);
      });
    walk(mockMenu);
    expect(getMenuIcon("Unknown")).toBe(iconMap.FileText);
  });
});
