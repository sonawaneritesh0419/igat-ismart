import { Component, type ErrorInfo, type ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { MESSAGES } from "@/shared/constants";

type ErrorBoundaryProps = {
  children: ReactNode;
  // false: Displays only in the page content area (inside AppLayout).
// true: Displays over the entire app.
  fullScreen?: boolean;
};

type ErrorBoundaryState = { hasError: boolean };

// If a rendering error occurs, the app will not show a blank screen.
// Instead, it displays an error message and a Reload button.
// This helps developers debug errors and helps users understand that something went wrong.

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // A logging service can be added here in the future.
    console.error("Unexpected render error", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div
        role="alert"
        className={
          this.props.fullScreen
            ? "flex min-h-svh flex-col items-center justify-center gap-4 bg-background p-6 text-center"
            : "flex flex-col items-center justify-center gap-4 p-10 text-center"
        }
      >
        <TriangleAlert className="size-8 text-destructive" aria-hidden="true" />
        <p className="text-base font-semibold">{MESSAGES.screenFailed}</p>
        <Button onClick={() => window.location.reload()}>Reload</Button>
      </div>
    );
  }
}
