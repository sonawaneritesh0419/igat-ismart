import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { MESSAGES, ROUTE_PATHS } from "@/shared/constants";
import { useFinancialYears } from "../hooks/useFinancialYears";
import { useLogin } from "../hooks/useLogin";
import type { LoginFormValues, LogoutReason } from "../types";
import { loginSchema } from "../utils/loginSchema";

const LOGOUT_MESSAGES: Record<LogoutReason, string> = {
  manual: MESSAGES.signedOutManual,
  expired: MESSAGES.sessionExpired,
  idle: MESSAGES.signedOutIdle,
  "password-changed": MESSAGES.signedOutPasswordChanged,
  "other-tab": MESSAGES.signedOutOtherTab,
};

type LoginFormProps = {
  logoutReason: LogoutReason | null;
};

// Login form : User name, Password (show/hide), Financial year.
export function LoginForm({ logoutReason }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const { submit, loading, error } = useLogin();
  const financialYears = useFinancialYears();
  const options = financialYears.data ?? [];
  const firstYear = financialYears.data?.[0]?.code;

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { userName: "", password: "", financialYear: "" },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  // Automatically selects the first (current) financial year when the list loads.
  useEffect(() => {
    if (firstYear && !form.getValues("financialYear")) {
      form.setValue("financialYear", firstYear);
    }
  }, [firstYear, form]);

  const onSubmit = form.handleSubmit(async (values) => {
    await submit(values);
  });

  const { errors } = form.formState;

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}
      {!error && logoutReason && (
        <Alert>
          <AlertDescription>{LOGOUT_MESSAGES[logoutReason]}</AlertDescription>
        </Alert>
      )}

      <Field data-invalid={!!errors.userName}>
        <FieldLabel htmlFor="login-userName">User name / Email / Mobile</FieldLabel>
        <Input
          id="login-userName"
          autoComplete="username"
          placeholder="Enter user name, email or mobile number"
          className="h-11"
          aria-invalid={!!errors.userName}
          disabled={loading}
          {...form.register("userName")}
        />
        <FieldError errors={[errors.userName]} />
      </Field>

      <Field data-invalid={!!errors.password}>
        <div className="flex items-center justify-between gap-2">
          <FieldLabel htmlFor="login-password">Password</FieldLabel>
          <Link
            to={ROUTE_PATHS.forgotPassword}
            className="text-xs font-medium text-primary underline-offset-4 hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <Input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter password"
            className="h-11 pr-11"
            aria-invalid={!!errors.password}
            disabled={loading}
            {...form.register("password")}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="absolute top-1/2 right-1.5 -translate-y-1/2"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </Button>
        </div>
        <FieldError errors={[errors.password]} />
      </Field>

      <Field data-invalid={!!errors.financialYear}>
        <FieldLabel htmlFor="login-financialYear">Financial year</FieldLabel>
        <Controller
          name="financialYear"
          control={form.control}
          render={({ field }) => (
            <Select
              items={options.map((option) => ({ value: option.code, label: option.label }))}
              value={field.value || null}
              onValueChange={(value) => field.onChange(value ?? "")}
              disabled={loading || financialYears.isLoading}
            >
              <SelectTrigger
                id="login-financialYear"
                className="h-11 w-full"
                aria-invalid={!!errors.financialYear}
                onBlur={field.onBlur}
              >
                <SelectValue
                  placeholder={financialYears.isLoading ? MESSAGES.loading : "Select financial year"}
                />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.code} value={option.code}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {financialYears.isError && (
          <FieldError>Could not load financial years. Please refresh the page.</FieldError>
        )}
        <FieldError errors={[errors.financialYear]} />
      </Field>

      <Button type="submit" className="h-11 w-full" disabled={loading}>
        <LogIn />
        {loading ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
