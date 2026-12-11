import { CircleAlert, RotateCw } from "lucide-react";
import { Button as UiButton } from "@/shared/components/ui/button";
import { MESSAGES } from "@/shared/constants";
import { cn } from "@/shared/lib/utils";

type ErrorStateProps = {
  message?: string;
  requestId?: string | null;
  onRetry?: () => void;
  className?: string;
};

// Handles loading errors by displaying an error message and a Retry button.
// Also handles 404 errors, such as "Record not found".
export function ErrorState({ message = MESSAGES.loadFailed, requestId, onRetry, className }: ErrorStateProps) {
  return (
    <div role="alert" className={cn("flex flex-col items-center justify-center gap-3 px-4 py-10 text-center", className)}>
      <CircleAlert className="size-8 text-destructive" aria-hidden="true" />
      <p className="text-sm font-medium">{message}</p>
      {requestId && (
        <p className="text-xs text-muted-foreground">
          {MESSAGES.requestIdLabel}: {requestId}
        </p>
      )}
      {onRetry && (
        <UiButton
          variant="outline"
          className="border-primary bg-card text-primary hover:bg-primary/5 hover:text-primary"
          onClick={onRetry}
        >
          <RotateCw aria-hidden="true" />
          Retry
        </UiButton>
      )}
    </div>
  );
}
