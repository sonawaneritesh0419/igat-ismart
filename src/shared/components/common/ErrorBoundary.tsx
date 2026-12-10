import { Component, type ErrorInfo, type ReactNode } from "react";
import { TriangleAlert } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { MESSAGES } from "@/shared/constants";

type ErrorBoundaryProps = {
  children: ReactNode;
  // false: Shows only in the page content area (inside AppLayout).
  // true: Shows over the entire app.
  fullScreen?: boolean;
};

type ErrorBoundaryState = { hasError: boolean };


// If a render error occurs, the app won't show a blank screen.
// It displays an error message and a Reload button.
// This is useful for debugging and for users who might not understand the error message.
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
   // A logging service can be added here later.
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
