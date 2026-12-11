import { Badge } from "@/shared/components/ui/badge";
import { cn } from "@/shared/lib/utils";

export type StatusKind = "approved" | "pending" | "rejected" | "draft" | "legacy";

// Status colors are taken from variables.css.
const STYLES: Record<StatusKind, string> = {
  approved: "bg-(--status-approved-bg) text-(--status-approved-text)",
  pending: "bg-(--status-pending-bg) text-(--status-pending-text)",
  rejected: "bg-(--status-rejected-bg) text-(--status-rejected-text)",
  draft: "bg-(--status-draft-bg) text-(--status-draft-text)",
  legacy: "border-border bg-transparent text-muted-foreground",
};

const LABELS: Record<StatusKind, string> = {
  approved: "Approved",
  pending: "Pending",
  rejected: "Rejected",
  draft: "Draft",
  legacy: "Legacy",
};

// Converts values received from the backend (for example, "APPROVED", "active") into a status.
export function toStatusKind(value: string | null | undefined): StatusKind {
  const text = (value ?? "").trim().toLowerCase();
  if (["approved", "active", "posted", "completed", "paid"].includes(text)) return "approved";
  if (["rejected", "cancelled", "canceled", "disabled", "void", "failed"].includes(text)) return "rejected";
  if (["pending", "submitted", "in progress", "awaiting"].includes(text)) return "pending";
  if (text === "legacy") return "legacy";
  return "draft";
}

type StatusIndicatorProps = {
  status: StatusKind | string;
  label?: string;
  className?: string;
};

export function StatusIndicator({ status, label, className }: StatusIndicatorProps) {
  const kind = status in STYLES ? (status as StatusKind) : toStatusKind(status);
  return (
    <Badge variant={kind === "legacy" ? "outline" : "secondary"} className={cn("font-medium", STYLES[kind], className)}>
      {label ?? (status in STYLES ? LABELS[kind] : String(status))}
    </Badge>
  );
}
