import { LogOut, Menu } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { useSidebar } from "@/shared/components/ui/sidebar";
import { appConfig } from "@/shared/constants";

// Login session details displayed in the header.
// shared/ does not use features/auth, so these details are passed through props.
export type NavbarSession = {
  userName: string;
  financialYear: string | null;
  location: string | null;
};

type NavbarProps = {
  session: NavbarSession;
  onSignOut: () => void;
};

// Sticky header: App name, mobile Menu button,
// financial year, location, user name, and Sign out.
export function Navbar({ session, onSignOut }: NavbarProps) {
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
      >
        <Menu />
        Menu
      </Button>

      <span className="truncate text-base font-bold laptop:text-lg">{appConfig.appName}</span>

      <div className="ml-auto flex items-center gap-4 text-xs text-muted-foreground">
        {session.financialYear && (
          <span className="hidden tablet:inline">
            FY <strong className="text-foreground">{session.financialYear}</strong>
          </span>
        )}
        {session.location && (
          <span className="hidden laptop:inline">
            Location <strong className="text-foreground">{session.location}</strong>
          </span>
        )}
        <span className="hidden font-medium text-foreground desktop:inline">{session.userName}</span>
        <Button variant="ghost" size="sm" onClick={onSignOut}>
          <LogOut />
          Sign out
        </Button>
      </div>
    </header>
  );
}
