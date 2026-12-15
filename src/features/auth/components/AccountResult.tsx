import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, CircleCheck } from "lucide-react";
import { buttonVariants } from "@/shared/components/ui/button";
import { ROUTE_PATHS } from "@/shared/constants";
import { cn } from "@/shared/lib/utils";

type AccountResultProps = {
  title: string;
  message: string;
  detailTitle?: string;
  detail?: string;
  children?: ReactNode;
};

// Success (Account created, Password changed): Green checkmark, message, and "Go To Login".
export function AccountResult({ title, message, detailTitle, detail, children }: AccountResultProps) {
  return (
    <div className="flex flex-col gap-5" role="status">
      <div className="flex items-start gap-3">
        <CircleCheck className="mt-0.5 size-8 shrink-0 text-(--status-approved-text)" aria-hidden="true" />
        <div>
          <p className="text-lg font-semibold">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{message}</p>
        </div>
      </div>
      {detailTitle && (
        <div className="rounded-lg border bg-muted/40 p-4 text-sm">
          <p className="font-semibold">{detailTitle}</p>
          {detail && <p className="mt-1 text-muted-foreground">{detail}</p>}
        </div>
      )}
      {children}
      <Link to={ROUTE_PATHS.login} replace className={cn(buttonVariants(), "h-11 w-full")}>
        Go To Login
        <ArrowRight />
      </Link>
    </div>
  );
}
