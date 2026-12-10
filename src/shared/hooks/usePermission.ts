import { useCallback } from "react";
import { useSelector } from "react-redux";
import { hasAllPermissions, hasAnyPermission } from "@/shared/utils";

// Uses only the required Redux store structure. shared/ does not import features/auth.
type StateWithPermissions = { auth: { permissions: string[] } };

const EMPTY: string[] = [];
const selectPermissions = (state: StateWithPermissions) => state.auth.permissions ?? EMPTY;

// Checks whether the user has permission to perform a specific action.
// Checks permissions instead of user roles not.
export function usePermission() {
  const permissions = useSelector(selectPermissions);

  const can = useCallback((permission: string) => permissions.includes(permission), [permissions]);
  const canAll = useCallback((needed: readonly string[]) => hasAllPermissions(permissions, needed), [permissions]);
  const canAny = useCallback((needed: readonly string[]) => hasAnyPermission(permissions, needed), [permissions]);

  return { permissions, can, canAll, canAny };
}




