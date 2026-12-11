import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { ChevronRight, RotateCw, Search } from "lucide-react";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/shared/components/ui/sidebar";
import { appConfig, getMenuIcon } from "@/shared/constants";
import { useMenu } from "@/shared/hooks";
import type { MenuItem } from "@/shared/types";

// =====================================================================
// Dynamic sidebar: Module > Category > Page.
// Fetches the menu from the server using useMenu and filters it based on user permissions.
// - Only one module can be expanded at a time.
// - Automatically expands the module and category of the current page.
// - "Find a screen" searches for page names across all modules.
// - Closes the drawer automatically after selecting a page on mobile.
// =====================================================================

type Trail = { moduleId: string | null; categoryId: string | null };

function isActivePath(path: string | undefined, pathname: string) {
  return !!path && (pathname === path || pathname.startsWith(`${path}/`));
}

// Identifies which module and category the current page belongs to.
function findTrail(items: MenuItem[], pathname: string): Trail {
  for (const item of items) {
    if (!item.children) continue;
    for (const child of item.children) {
      if (!child.children) {
        if (isActivePath(child.path, pathname))
          return { moduleId: item.id, categoryId: null };
        continue;
      }
      if (child.children.some((page) => isActivePath(page.path, pathname))) {
        return { moduleId: item.id, categoryId: child.id };
      }
    }
  }
  return { moduleId: null, categoryId: null };
}


// Search results show only matching pages, along with their module and category names.
function searchMenu(items: MenuItem[], query: string): MenuItem[] {
  const result: MenuItem[] = [];
  for (const item of items) {
    if (item.children) {
      const children = searchMenu(item.children, query);
      if (children.length > 0) result.push({ ...item, children });
    } else if (item.label.toLowerCase().includes(query)) {
      result.push(item);
    }
  }
  return result;
}

// "!": Replaces shadcn's default active accent color with Option A's primary blue.
const activeClass = "data-active:bg-sidebar-primary! data-active:text-sidebar-primary-foreground!";
const wrapClass = "h-auto min-h-7 py-1.5";

export function AppSidebar() {
  const { pathname } = useLocation();
  const { items, isLoading, isError, refetch } = useMenu();
  const { isMobile, setOpenMobile } = useSidebar();

  const [search, setSearch] = useState("");
  const [openModule, setOpenModule] = useState<string | null>(null);
  const [openCategories, setOpenCategories] = useState<string[]>([]);

  // Automatically expands the current page's module and category when the page changes.
  const trail = useMemo(() => findTrail(items, pathname), [items, pathname]);
  const trailKey = `${trail.moduleId}|${trail.categoryId}`;
  const [lastTrailKey, setLastTrailKey] = useState<string | null>(null);
  if (trailKey !== lastTrailKey) {
    setLastTrailKey(trailKey);
    if (trail.moduleId) setOpenModule(trail.moduleId);
    if (trail.categoryId && !openCategories.includes(trail.categoryId)) {
      setOpenCategories([...openCategories, trail.categoryId]);
    }
  }

  const query = search.trim().toLowerCase();
  const searching = query.length > 0;
  const visibleItems = searching ? searchMenu(items, query) : items;

  const closeOnMobile = () => {
    if (isMobile) setOpenMobile(false);
  };

  const toggleCategory = (id: string, open: boolean) => {
    setOpenCategories((current) =>
      open
        ? [...current.filter((item) => item !== id), id]
        : current.filter((item) => item !== id),
    );
  };

  const renderPageLink = (page: MenuItem) => (
    <SidebarMenuSubItem key={page.id}>
      <SidebarMenuSubButton
        isActive={isActivePath(page.path, pathname)}
        className={`${activeClass} ${wrapClass}`}
        render={<Link to={page.path ?? "/"} onClick={closeOnMobile} />}
      >
        <span className="leading-snug whitespace-normal!">{page.label}</span>
        {page.legacy && (
          <Badge
            variant="outline"
            className="ml-auto h-4 shrink-0 border-sidebar-border px-1 text-[10px] text-sidebar-foreground"
          >
            Legacy
          </Badge>
        )}
      </SidebarMenuSubButton>
    </SidebarMenuSubItem>
  );

  const renderCategory = (category: MenuItem) => {
    if (!category.children) return renderPageLink(category);
    const open = searching || openCategories.includes(category.id);
    return (
      <SidebarMenuSubItem key={category.id}>
        <Collapsible
          open={open}
          onOpenChange={(next) => toggleCategory(category.id, next)}
        >
          <SidebarMenuSubButton
            className={`${wrapClass} w-full font-medium`}
            render={<CollapsibleTrigger />}
          >
            <span className="leading-snug whitespace-normal!">
              {category.label}
            </span>
            <ChevronRight
              className={`ml-auto transition-transform ${open ? "rotate-90" : ""}`}
              aria-hidden="true"
            />
          </SidebarMenuSubButton>
          <CollapsibleContent>
            <SidebarMenuSub className="mr-0 pr-0">
              {category.children.map(renderPageLink)}
            </SidebarMenuSub>
          </CollapsibleContent>
        </Collapsible>
      </SidebarMenuSubItem>
    );
  };

  const renderTopItem = (item: MenuItem) => {
    const Icon = getMenuIcon(item.icon);

    // Home: thet link
    if (!item.children) {
      return (
        <SidebarMenuItem key={item.id}>
          <SidebarMenuButton
            isActive={isActivePath(item.path, pathname)}
            className={activeClass}
            render={<Link to={item.path ?? "/"} onClick={closeOnMobile} />}
          >
            <Icon />
            <span>{item.label}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      );
    }

    // Only one module can be expanded at a time.
    const open = searching || openModule === item.id;
    return (
      <SidebarMenuItem key={item.id}>
        <Collapsible
          open={open}
          onOpenChange={(next) => setOpenModule(next ? item.id : null)}
        >
          <SidebarMenuButton
            render={<CollapsibleTrigger />}
            className="w-full font-medium"
          >
            <Icon />
            <span>{item.label}</span>
            <ChevronRight
              className={`ml-auto transition-transform ${open ? "rotate-90" : ""}`}
              aria-hidden="true"
            />
          </SidebarMenuButton>
          <CollapsibleContent>
            <SidebarMenuSub className="mr-0 pr-0">
              {item.children.map(renderCategory)}
            </SidebarMenuSub>
          </CollapsibleContent>
        </Collapsible>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar>
{/* Navigation landmark (accessibility): Screen readers identify this as "Main navigation". */}      <nav
        aria-label="Main navigation"
        className="flex min-h-0 flex-1 flex-col"
      >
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
            <SidebarMenu>
              {isLoading &&
                Array.from({ length: 6 }, (_, index) => (
                  <SidebarMenuItem key={index}>
                    <SidebarMenuSkeleton showIcon />
                  </SidebarMenuItem>
                ))}

              {isError && (
                <li className="flex flex-col items-start gap-2 px-2 py-3 text-xs">
                  <span>The menu could not be loaded.</span>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-sidebar-border bg-transparent text-sidebar-foreground"
                    onClick={() => void refetch()}
                  >
                    <RotateCw />
                    Retry
                  </Button>
                </li>
              )}

              {!isLoading && !isError && items.length === 0 && (
                <li className="px-2 py-3 text-xs">
                  No module available, contact your administrator.
                </li>
              )}

              {!isLoading && !isError && visibleItems.map(renderTopItem)}

              {searching && items.length > 0 && visibleItems.length === 0 && (
                <li className="px-2 py-1.5 text-xs text-sidebar-foreground/70">
                  No screen found
                </li>
              )}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </nav>
    </Sidebar>
  );
}
