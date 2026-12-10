import { Suspense, type CSSProperties } from "react";
import { Outlet, useLocation } from "react-router";
import { ErrorBoundary, PageLoader } from "@/shared/components/common";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { SidebarInset, SidebarProvider } from "@/shared/components/ui/sidebar";
import { Footer } from "./Footer";
import { Navbar, type NavbarSession } from "./Navbar";
import { AppSidebar } from "./Sidebar";

type AppLayoutProps = {
  session: NavbarSession;
  onSignOut: () => void;
};

export function AppLayout({ session, onSignOut }: AppLayoutProps) {
  const location = useLocation();

  return (
    <SidebarProvider
      style={{ "--sidebar-width": "var(--app-sidebar-width)" } as CSSProperties}
    >
      <AppSidebar />
      <SidebarInset className="h-svh min-w-0 overflow-hidden bg-background">
        <Navbar session={session} onSignOut={onSignOut} />
        <ScrollArea className="min-h-0 flex-1">
          <div className="mx-auto w-full max-w-(--app-content-max-width) p-(--app-content-padding)">
            <ErrorBoundary key={location.pathname}>
              <Suspense fallback={<PageLoader />}>
                <Outlet />
              </Suspense>
            </ErrorBoundary>
          </div>
        </ScrollArea>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
