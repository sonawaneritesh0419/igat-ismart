import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { ROUTE_PATHS } from "@/shared/constants";
import { usePermission } from "@/shared/hooks";

type PermissionGuardProps = {
  // User must have ALL the listed permissions. An empty list allows every logged-in user.
  permissions: readonly string[];
  children: ReactNode;
};


// Route guard 2: If the user is logged in but does not have the required permissions, show the Unauthorized page.
export function PermissionGuard({ permissions, children }: PermissionGuardProps) {
  const { canAll } = usePermission();
  if (!canAll(permissions)) return <Navigate to={ROUTE_PATHS.unauthorized} replace />;
  return <>{children}</>;
}
