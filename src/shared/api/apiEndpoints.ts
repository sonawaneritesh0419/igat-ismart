// All API URLs are defined in this file only.
// Screens, hooks, and components must not contain API URLs.
// Update these URLs once confirmed by the backend team.
export const ENDPOINTS = {
  // Auth 
  authLogin: "/auth/login",
  authRefresh: "/auth/refresh",
  authMe: "/auth/me",
  authLogout: "/auth/logout",
  authChangePassword: "/auth/change-password",

  // Sidebar menu 
  menu: "/menu",

  // Lookups are shared across multiple pages and cached using TanStack Query.
  financialYears: "/lookups/financial-years",
  locations: "/lookups/locations",
  airlines: "/lookups/airlines",
  stockTypes: "/lookups/stock-types",
} as const;

// Do not refresh the token for these URLs if a 401 error occurs.
export const AUTH_NO_REFRESH_URLS: readonly string[] = [
  ENDPOINTS.authLogin,
  ENDPOINTS.authRefresh,
  ENDPOINTS.authLogout,
];
