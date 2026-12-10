import type { ReactNode } from "react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";

type FormSectionProps = {
  // Pratyek card la chhota title (doc section 3.7)
  title: string;
  // Card chya ujvya varchya kopryat (udaharan "Get details")
  actions?: ReactNode;
  // false: fields grid nako (udaharan line-items table)
  grid?: boolean;
  children: ReactNode;
  className?: string;
};

// Ek form section: pandhra card, title, aani fields 3 / 2 / 1 columns madhe (doc section 3.7)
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
