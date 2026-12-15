import type { ReactNode } from "react";
import { appConfig } from "@/shared/constants";

const MODULE_POINTS = [
  "Airlines – Passenger",
  "Cargo Management",
  "Cab Services",
  "Financial Operations",
];

type AuthPageLayoutProps = {
  title: string;
  description?: string;
  // Small text displayed above the title (for example, "Welcome to iSmart")
  eyebrow?: string;
  children: ReactNode;
  footer?: ReactNode;
};

// Pages accessible without login (Login, Forgot Password): Dark brand panel on the left,
// form on the right. Extracted from LoginScreen into a separate component.
export function AuthPageLayout({ title, description, eyebrow, children, footer }: AuthPageLayoutProps) {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-4 laptop:p-6">
      <div className="grid w-full max-w-[1000px] overflow-hidden rounded-2xl border bg-card shadow-xl laptop:grid-cols-2">
        <section className="flex flex-col justify-center gap-6 bg-sidebar p-6 text-sidebar-foreground laptop:p-12">
          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase">{appConfig.companyName}</p>
            <p className="mt-4 text-4xl font-bold text-sidebar-accent-foreground laptop:text-5xl">
              {appConfig.productName}
            </p>
            <p className="mt-2 text-lg">Billing &amp; Financial Operations</p>
          </div>
          <ul className="hidden flex-col gap-3 border-t border-sidebar-border pt-6 laptop:flex">
            {MODULE_POINTS.map((point) => (
              <li key={point} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-ring" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <p className="hidden text-xs laptop:block">IGAT Modernization | Phase 1</p>
        </section>

        <section className="flex flex-col justify-center p-6 laptop:p-12">
          {eyebrow && <p className="text-sm text-muted-foreground">{eyebrow}</p>}
          <h1 className="mt-1 text-3xl font-bold">{title}</h1>
          {description && <p className="mt-1 mb-6 text-sm text-muted-foreground">{description}</p>}
          {children}
          {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
        </section>
      </div>
    </main>
  );
}
