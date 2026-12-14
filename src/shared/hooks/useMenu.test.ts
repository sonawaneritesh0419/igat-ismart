import { describe, expect, it } from "vitest";
import { mockMenu, mockUsers } from "@/shared/api/mockData";
import { routeRegistry } from "@/shared/constants";
import type { MenuItem } from "@/shared/types";
import { hasAllPermissions } from "@/shared/utils";
import { filterMenu } from "./useMenu";

const leaves = (items: MenuItem[], out: MenuItem[] = []) => {
  for (const item of items) {
    if (item.children) leaves(item.children, out);
    else out.push(item);
  }
  return out;
};
const menuFor = (permissions: string[]) =>
  filterMenu(mockMenu, (permission) => permissions.includes(permission), (needed) => hasAllPermissions(permissions, needed));

// Sidebar filtering : Users see only the pages they have permission to access.
describe("sidebar menu filter", () => {
  it("admin sees Home and all 92 pages, every path from the registry", () => {
    const pages = leaves(menuFor(mockUsers[0].permissions));
    expect(pages).toHaveLength(93);
    for (const page of pages) expect(routeRegistry.some((route) => route.path === page.path)).toBe(true);
  });

  it("cargo user: Home, Cargo without config pages, Masters with only Change password", () => {
    const menu = menuFor(mockUsers[2].permissions);
    expect(menu.map((item) => item.id)).toEqual(["home", "cargo", "masters"]);
    const cargo = leaves([menu[1]]).map((item) => item.label);
    expect(cargo).toHaveLength(32);
    expect(cargo).not.toContain("Parametric setup");
    expect(leaves([menu[2]]).map((item) => item.label)).toEqual(["Change password"]);
  });

  it("user without permissions: Home and Change password only", () => {
    expect(leaves(menuFor([])).map((item) => item.label)).toEqual(["Home", "Change password"]);
  });
});
