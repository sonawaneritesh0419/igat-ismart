import type { CSSProperties, ReactNode } from "react";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { SidebarInset, SidebarProvider } from "@/shared/components/ui/sidebar";
import { Footer } from "./Footer";
import { Navbar, type NavbarSession } from "./Navbar";
import { AppSidebar } from "./Sidebar";

type AppLayoutProps = {
  session: NavbarSession;
  onSignOut: () => void;
  children: ReactNode;
};


export function AppLayout({ session, onSignOut, children }: AppLayoutProps) {
  return (
    <SidebarProvider
      style={{ "--sidebar-width": "var(--app-sidebar-width)" } as CSSProperties}
    >
      <AppSidebar />
      <SidebarInset className="h-svh min-w-0 overflow-hidden bg-background">
        <Navbar session={session} onSignOut={onSignOut} />
        <ScrollArea className="min-h-0 flex-1">
          <div className="mx-auto w-full max-w-(--app-content-max-width) p-(--app-content-padding)">
            {children}
          </div>
        </ScrollArea>
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}
