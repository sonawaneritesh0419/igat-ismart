import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Car, Database, House, Package, Plane, Search } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/shared/components/ui/sidebar";
import { ROUTE_PATHS, appConfig } from "@/shared/constants";


const SHELL_MENU = [
  { id: "home", label: "Home", icon: House },
  { id: "airlines", label: "Airlines", icon: Plane },
  { id: "cargo", label: "Cargo", icon: Package },
  { id: "cab-service", label: "Cab Service", icon: Car },
  { id: "masters", label: "Masters & Common", icon: Database },
];

export function AppSidebar() {
  const { pathname } = useLocation();
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const items = SHELL_MENU.filter((item) => item.label.toLowerCase().includes(query));

  return (
    <Sidebar>
      <SidebarHeader className="gap-3 border-b border-sidebar-border p-4">
        <div>
          <p className="text-lg font-bold text-sidebar-accent-foreground">
            {appConfig.productName}
          </p>
          <p className="text-xs">{appConfig.companyName}</p>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <SidebarInput
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Find a screen…"
            aria-label="Find a screen"
            className="bg-card pl-8 text-card-foreground"
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70">Modules</SidebarGroupLabel>
          <SidebarMenu>
            {items.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  isActive={item.id === "home" && pathname === ROUTE_PATHS.dashboard}
                  render={item.id === "home" ? <Link to={ROUTE_PATHS.dashboard} /> : undefined}
                  className="data-active:bg-sidebar-primary data-active:text-sidebar-primary-foreground"
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
            {items.length === 0 && (
              <li className="px-2 py-1.5 text-xs text-sidebar-foreground/70">No screen found</li>
            )}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
