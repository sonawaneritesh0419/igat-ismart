import { Suspense, lazy, type ReactNode } from "react";
import { createBrowserRouter, Navigate, useLocation } from "react-router";
import { useAuth } from "@/features/auth";
import { LoadingSpinner, PermissionGuard, ProtectedRoute } from "@/shared/components/common";
import { ROUTE_PATHS, getRoute } from "@/shared/constants";
import { AppShell } from "./AppShell";
import { airlinesRoutes, cabServiceRoutes, cargoRoutes, mastersRoutes } from "./routes";

// Fixed pages. All pages are lazy-loaded: code loads only when the user opens a page.
const LoginPage = lazy(() => import("@/pages/login/LoginPage"));
// Account pages accessible without login.
const ForgotPasswordPage = lazy(() => import("@/pages/forgot-password/ForgotPasswordPage"));
const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const ProfilePage = lazy(() => import("@/pages/profile/ProfilePage"));
const UnauthorizedPage = lazy(() => import("@/pages/unauthorized/UnauthorizedPage"));
const NotFoundPage = lazy(() => import("@/pages/not-found/NotFoundPage"));

function FullPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<LoadingSpinner fullScreen />}>{children}</Suspense>;
}

// When a logged-in user opens /login: redirect to the intended page, or to /dashboard if no target exists.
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

// Forgot Password: Redirect logged-in users to Home (these pages are only for users who are not logged in).
function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to={ROUTE_PATHS.dashboard} replace />;
  return <FullPage>{children}</FullPage>;
}

export const router = createBrowserRouter([
  { path: ROUTE_PATHS.login, element: <LoginRoute /> },
  {
    path: ROUTE_PATHS.forgotPassword,
    element: (
      <PublicOnlyRoute>
        <ForgotPasswordPage />
      </PublicOnlyRoute>
    ),
  },
  {
    // Guard 1: Redirect to /login if the user is not logged in.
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
        // All pages with a header, sidebar, and footer.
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
          // Guard 2 (PermissionGuard) is included in every module route.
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
