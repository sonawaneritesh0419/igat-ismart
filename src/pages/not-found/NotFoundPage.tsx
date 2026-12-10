import { Link } from "react-router";
import { Button } from "@/shared/components/ui/button";
import { ROUTE_PATHS } from "@/shared/constants";

// Handles unknown URLs. No sidebar is displayed.

export default function NotFoundPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-6 text-center">
      <p className="text-6xl font-bold text-primary">404</p>
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button nativeButton={false} render={<Link to={ROUTE_PATHS.dashboard} />}>Go to Home</Button>
    </main>
  );
}
