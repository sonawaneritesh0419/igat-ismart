import { Suspense, lazy, type ReactNode } from "react";
import { createBrowserRouter, Navigate, useLocation } from "react-router";
import { useAuth } from "@/features/auth";
import { LoadingSpinner, PermissionGuard, ProtectedRoute } from "@/shared/components/common";
import { ROUTE_PATHS, getRoute } from "@/shared/constants";
import { AppShell } from "./AppShell";
import { airlinesRoutes, cabServiceRoutes, cargoRoutes, mastersRoutes } from "./routes";

// Fixed pages (doc section 6). Sarva pages lazy: user ughadto tevhach code yeto.
const LoginPage = lazy(() => import("@/pages/login/LoginPage"));
const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const ProfilePage = lazy(() => import("@/pages/profile/ProfilePage"));
const UnauthorizedPage = lazy(() => import("@/pages/unauthorized/UnauthorizedPage"));
const NotFoundPage = lazy(() => import("@/pages/not-found/NotFoundPage"));

function FullPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<LoadingSpinner fullScreen />}>{children}</Suspense>;
}

// All pages are lazy-loaded, so their code loads only when the user opens them.
function LoginRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (isAuthenticated) {
    const from = (location.state as { from?: string } | null)?.from;
    const target = from && from !== ROUTE_PATHS.login ? from : ROUTE_PATHS.dashboard;
    return <Navigate to={target} replace />;
  }
  return (
    <FullPage>
      <LoginPage />
    </FullPage>
  );
}

export const router = createBrowserRouter([
  { path: ROUTE_PATHS.login, element: <LoginRoute /> },
  {
    // Guard 1: If the user is not logged in, redirect to /login.
    element: <ProtectedRoute />,
    children: [
      {
        path: ROUTE_PATHS.unauthorized,
        element: (
          <FullPage>
            <UnauthorizedPage />
          </FullPage>
        ),
      },
      {
        // All pages that include the header, sidebar, and footer.
        element: <AppShell />,
        children: [
          { index: true, element: <Navigate to={ROUTE_PATHS.dashboard} replace /> },
          {
            path: ROUTE_PATHS.dashboard,
            element: (
              <PermissionGuard permissions={getRoute("dashboard").permissions}>
                <DashboardPage />
              </PermissionGuard>
            ),
          },
          { path: ROUTE_PATHS.profile, element: <ProfilePage /> },
          // Guard 2 (PermissionGuard) is applied to every module route to check user permissions.
          ...airlinesRoutes,
          ...cargoRoutes,
          ...cabServiceRoutes,
          ...mastersRoutes,
        ],
      },
    ],
  },
  {
    path: "*",
    element: (
      <FullPage>
        <NotFoundPage />
      </FullPage>
    ),
  },
]);
