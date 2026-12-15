import { appConfig } from "@/shared/constants";
import { useAuth } from "../hooks/useAuth";
import { AuthPageLayout } from "./AuthPageLayout";
import { LoginForm } from "./LoginForm";

// Login page : Dark brand panel on the left, login form on the right.
// Layout is moved to AuthPageLayout; Forgot Password link is inside LoginForm.
export function LoginScreen() {
  const { logoutReason } = useAuth();

  return (
    <AuthPageLayout
      eyebrow={`Welcome to ${appConfig.productName}`}
      title="Sign in"
      description="Enter your credentials to continue"
      footer={<p className="text-xs">Authorized access only</p>}
    >
      <LoginForm logoutReason={logoutReason} />
    </AuthPageLayout>
  );
}
