import { Loader2 } from "lucide-react";
import { MESSAGES } from "@/shared/constants";
import { cn } from "@/shared/lib/utils";

type LoadingSpinnerProps = {
  label?: string;
  // true: Covers the entire screen (e.g. while restoring the session after reload).
  fullScreen?: boolean;
  className?: string;
};

export function LoadingSpinner({ label = MESSAGES.loading, fullScreen, className }: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center justify-center gap-3 text-sm text-muted-foreground",
        fullScreen && "min-h-svh bg-background",
        className,
      )}
    >
      <Loader2 className="size-5 animate-spin text-primary" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
