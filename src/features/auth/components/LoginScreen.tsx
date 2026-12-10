import { appConfig } from "@/shared/constants";
import { useAuth } from "../hooks/useAuth";
import { LoginForm } from "./LoginForm";

const MODULE_POINTS = [
  "Airlines – Passenger",
  "Cargo Management",
  "Cab Services",
  "Financial Operations",
];

// Login page : Dark brand panel on the left and login form on the right.

export function LoginScreen() {
  const { logoutReason } = useAuth();

  return (
    <main className="flex min-h-svh items-center justify-center bg-background p-4 laptop:p-6">
      <div className="grid w-full max-w-[1000px] overflow-hidden rounded-2xl border bg-card shadow-xl laptop:grid-cols-2">
        <section className="flex flex-col justify-center gap-6 bg-sidebar p-6 text-sidebar-foreground laptop:p-12">
          <div>
            <p className="text-xs font-medium tracking-[0.15em] uppercase">
              {appConfig.companyName}
            </p>
            <h1 className="mt-4 text-4xl font-bold text-sidebar-accent-foreground laptop:text-5xl">
              {appConfig.productName}
            </h1>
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
          <p className="text-sm text-muted-foreground">Welcome to {appConfig.productName}</p>
          <h2 className="mt-1 text-3xl font-bold">Sign in</h2>
          <p className="mt-1 mb-6 text-sm text-muted-foreground">
            Enter your credentials to continue
          </p>
          <LoginForm logoutReason={logoutReason} />
          <p className="mt-6 text-center text-xs text-muted-foreground">Authorized access only</p>
        </section>
      </div>
    </main>
  );
}
