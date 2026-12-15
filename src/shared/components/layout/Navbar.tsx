import { Link } from "react-router";
import { CircleUser, LogOut, Menu } from "lucide-react";
import { Button, buttonVariants } from "@/shared/components/ui/button";
import { useSidebar } from "@/shared/components/ui/sidebar";
import { appConfig, ROUTE_PATHS } from "@/shared/constants";

// Login session details displayed in the header.
// The shared/ folder does not use features/auth, so these details are passed through props.
export type NavbarSession = {
  userName: string;
  financialYear: string | null;
  location: string | null;
};

type NavbarProps = {
  session: NavbarSession;
  onSignOut: () => void;
};

// Sticky header: app name, mobile Menu button,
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
        {/*  Clicking the navigation bar opens My Profile. */}
        <Link
          to={ROUTE_PATHS.profile}
          className={buttonVariants({ variant: "ghost", size: "sm" })}
          aria-label={`My Profile (${session.userName})`}
        >
          <CircleUser />
          <span className="hidden font-medium text-foreground desktop:inline">{session.userName}</span>
        </Link>
        <Button variant="ghost" size="sm" onClick={onSignOut}>
          <LogOut />
          Sign out
        </Button>
      </div>
    </header>
  );
}
