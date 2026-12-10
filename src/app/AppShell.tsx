import { IdleTimeoutDialog, useAuth } from "@/features/auth";
import { AppLayout } from "@/shared/components/layout";

// Layout shown after login. The header displays session details and the Sign out button.
export function AppShell() {
  const { user, financialYear, location, signOut } = useAuth();

  return (
    <>
      <AppLayout
        session={{ userName: user?.displayName ?? "", financialYear, location }}
        onSignOut={() => void signOut("manual")}
      />
      <IdleTimeoutDialog />
    </>
  );
}
