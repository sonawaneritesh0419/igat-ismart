import { ShieldAlert } from "lucide-react";
import { Link } from "react-router";
import { useAuth } from "@/features/auth";
import { Button } from "@/shared/components/ui/button";
import { ROUTE_PATHS } from "@/shared/constants";

// User is logged in but does not have permission to access this page.
// No sidebar is displayed.

export default function UnauthorizedPage() {
  const { signOut } = useAuth();

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-6 text-center">
      <ShieldAlert className="size-12 text-destructive" aria-hidden="true" />
      <h1 className="text-xl font-semibold">Access not allowed</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        You do not have permission to open this page. Contact your administrator if you need access.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button nativeButton={false} render={<Link to={ROUTE_PATHS.dashboard} />}>Go to Home</Button>
        <Button variant="outline" onClick={() => void signOut("manual")}>
          Sign out
        </Button>
      </div>
    </main>
  );
}
