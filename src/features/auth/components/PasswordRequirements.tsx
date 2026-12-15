import { Check, Circle } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { PASSWORD_RULES } from "@/shared/utils";

type PasswordRequirementsProps = {
  password: string;
  description?: string;
  className?: string;
};

// Password Requirements (Change password, Reset password).
// As the user types, each completed requirement gets a green checkmark. This is only a guide; the server enforces the actual rules.
export function PasswordRequirements({
  password,
  description = "Your new password should contain:",
  className,
}: PasswordRequirementsProps) {
  return (
    <div className={cn("rounded-lg border bg-muted/40 p-4", className)}>
      <p className="text-sm font-semibold">Password Requirements</p>
      <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
      <ul className="mt-3 grid gap-1.5 text-sm" aria-live="polite">
        {PASSWORD_RULES.map((rule) => {
          const met = rule.test(password ?? "");
          return (
            <li key={rule.id} className={cn("flex items-center gap-2", met ? "text-(--status-approved-text)" : "text-muted-foreground")}>
              {met ? <Check className="size-4" aria-hidden="true" /> : <Circle className="size-3.5" aria-hidden="true" />}
              <span>{rule.label}</span>
              <span className="sr-only">{met ? "(done)" : "(not yet)"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
