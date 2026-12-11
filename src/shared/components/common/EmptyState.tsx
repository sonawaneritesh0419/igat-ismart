import type { ReactNode } from "react";
import { Inbox, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { MESSAGES } from "@/shared/constants";
import { cn } from "@/shared/lib/utils";

type EmptyStateProps = {
  // "no-records": No data available.
  // "before-search": Shown before clicking the Show button.
  kind?: "no-records" | "before-search";
  message?: string;
  icon?: LucideIcon;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ kind = "no-records", message, icon, action, className }: EmptyStateProps) {
  const Icon = icon ?? (kind === "before-search" ? SlidersHorizontal : Inbox);
  const text = message ?? (kind === "before-search" ? MESSAGES.chooseFilters : MESSAGES.noRecords);
  return (
    <div className={cn("flex flex-col items-center justify-center gap-2 px-4 py-10 text-center", className)}>
      <Icon className="size-8 text-muted-foreground" aria-hidden="true" />
      <p className="text-sm text-muted-foreground">{text}</p>
      {action}
    </div>
  );
}
