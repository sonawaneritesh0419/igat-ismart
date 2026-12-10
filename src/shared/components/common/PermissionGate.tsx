import type { ReactNode } from "react";
import { usePermission } from "@/shared/hooks";

type PermissionGateProps = {
  // Checks whether the user has a required permission or any permission from the given list.
  permission: string | readonly string[];
  // "all": User must have all the listed permissions (default).
  // "any": User only needs one of the listed permissions.
  mode?: "all" | "any";
  // Displays this content when the user does not have permission (default: displays nothing).
  fallback?: ReactNode;
  children: ReactNode;
};


// Hides buttons and sections that the user is not allowed to access (doc section 13).
// By default, restricted elements are hidden, not disabled.
// Actual security is handled by the backend.
export function PermissionGate({ permission, mode = "all", fallback = null, children }: PermissionGateProps) {
  const { canAll, canAny } = usePermission();
  const needed = typeof permission === "string" ? [permission] : permission;
  const allowed = mode === "any" ? canAny(needed) : canAll(needed);
  return <>{allowed ? children : fallback}</>;
}
