import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router";
import { ROUTE_PATHS } from "@/shared/constants";
import { LoadingSpinner } from "./LoadingSpinner";

// Uses only the required Redux store data without importing features/auth.
type StateWithAuth = { auth: { status: string; logoutReason: string | null } };


// Route guard 1: Redirects to /login if the user is not logged in.
// Saves the requested URL and redirects the user back to that page after login.
export function ProtectedRoute() {
  const status = useSelector((state: StateWithAuth) => state.auth.status);
  const logoutReason = useSelector((state: StateWithAuth) => state.auth.logoutReason);
  const location = useLocation();

  // While restoring the session after a page reload, show a loading screen instead of redirecting to login.
  if (status === "restoring") return <LoadingSpinner fullScreen />;

  if (status !== "authenticated") {
    // If the user manually signs out, do not save the previous page URL for the next login.
    const remember = logoutReason !== "manual" && logoutReason !== "other-tab";
    return (
      <Navigate
        to={ROUTE_PATHS.login}
        replace
        state={remember ? { from: `${location.pathname}${location.search}` } : undefined}
      />
    );
  }

  return <Outlet />;
}
