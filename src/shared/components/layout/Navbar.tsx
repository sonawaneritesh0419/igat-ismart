import { LogOut, Menu } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { useSidebar } from "@/shared/components/ui/sidebar";
import { appConfig } from "@/shared/constants";

const DEMO_SESSION = {
  financialYear: "2026–27",
  location: "Head Office",
  userName: "Demo user",
};

export function Navbar() {
  const { toggleSidebar } = useSidebar();

  return (
    <header
      data-print="hide"
      className="flex h-14 shrink-0 items-center gap-2 border-b bg-card px-3 laptop:px-6"
    >
      <Button
        variant="outline"
        size="sm"
        className="laptop:hidden"
        onClick={toggleSidebar}
        aria-label="Toggle navigation"
      >
        <Menu />
        Menu
      </Button>

      <span className="truncate text-base font-bold laptop:text-lg">
        {appConfig.appName}
      </span>

      <div className="ml-auto flex items-center gap-4 text-xs text-muted-foreground">
        <span className="hidden tablet:inline">
          FY <strong className="text-foreground">{DEMO_SESSION.financialYear}</strong>
        </span>
        <span className="hidden laptop:inline">
          Location <strong className="text-foreground">{DEMO_SESSION.location}</strong>
        </span>
        <span className="hidden font-medium text-foreground desktop:inline">
          {DEMO_SESSION.userName}
        </span>
        <Button variant="ghost" size="sm">
          <LogOut />
          Sign out
        </Button>
      </div>
    </header>
  );
}
