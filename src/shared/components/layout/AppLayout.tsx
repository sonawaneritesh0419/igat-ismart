import { Suspense, useEffect, useRef, type CSSProperties } from "react";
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

// Every screen after login uses this common layout:
// Header, Sidebar, Main content (ScrollArea), Footer.
// The page is rendered inside <Outlet />. Even if a page crashes, the header and sidebar continue working (doc section 15).

export function AppLayout({ session, onSignOut }: AppLayoutProps) {
  const location = useLocation();
  const contentRef = useRef<HTMLDivElement>(null);

// Start from the top when a new page opens (ScrollArea keeps the previous scroll position).
  useEffect(() => {
    contentRef.current?.closest('[data-slot="scroll-area-viewport"]')?.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <SidebarProvider
      style={{ "--sidebar-width": "var(--app-sidebar-width)" } as CSSProperties}
    >
      {/* For keyboard users: Press Tab to access "Skip to content" first (accessibility)  */}
      <a
        href="#main-content"
        data-print="hide"
        className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <AppSidebar />
      <SidebarInset className="h-svh min-w-0 overflow-hidden bg-background">
        <Navbar session={session} onSignOut={onSignOut} />
        <ScrollArea className="min-h-0 flex-1">
          <div
            id="main-content"
            ref={contentRef}
            tabIndex={-1}
            className="mx-auto w-full max-w-(--app-content-max-width) p-(--app-content-padding) outline-none"
          >
            {/*key: Clears the previous error when navigating to another page */}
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
