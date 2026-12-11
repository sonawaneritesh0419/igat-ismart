import type { ReactNode } from "react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";

type FormSectionProps = {
  // Short title for each card
  title: string;
// Top-right corner of the card (for example, "Get details")
  actions?: ReactNode;
  // false: Do not use the fields grid (for example, line-items table)
  grid?: boolean;
  children: ReactNode;
  className?: string;
};

// A form section: white card with a title and fields arranged in 3 / 2 / 1 columns 
export function FormSection({ title, actions, grid = true, children, className }: FormSectionProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        {actions && <CardAction>{actions}</CardAction>}
      </CardHeader>
      <CardContent>{grid ? <div className="form-grid">{children}</div> : children}</CardContent>
    </Card>
  );
}
