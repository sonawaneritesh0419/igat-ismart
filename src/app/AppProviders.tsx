import type { ReactNode } from "react";
import { Provider as ReduxProvider } from "react-redux";
import { QueryClientProvider } from "@tanstack/react-query";
import { AuthBootstrap } from "@/features/auth";
import { ErrorBoundary } from "@/shared/components/common";
import { Toaster } from "@/shared/components/ui/sonner";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { queryClient } from "@/shared/lib";
import { store } from "./store";

// All global providers are set up in one place.
// Provider order (outer to inner): Error Boundary -> Redux -> TanStack Query -> Router.
// Toaster is placed alongside these providers.
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary fullScreen>
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <AuthBootstrap>{children}</AuthBootstrap>
          </TooltipProvider>
          <Toaster theme="light" richColors position="top-right" />
        </QueryClientProvider>
      </ReduxProvider>
    </ErrorBoundary>
  );
}
