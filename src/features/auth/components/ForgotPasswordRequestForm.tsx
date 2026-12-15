import { Controller, useWatch, type UseFormReturn } from "react-hook-form";
import { Link } from "react-router";
import { ArrowLeft, Mail, Send, Smartphone } from "lucide-react";
import { FormField } from "@/shared/components/common";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button, buttonVariants } from "@/shared/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { ROUTE_PATHS } from "@/shared/constants";
import { cn } from "@/shared/lib/utils";
import type { ApiError } from "@/shared/types";
import type { ForgotPasswordFormValues, OtpChannel } from "../types";

const METHODS: { value: OtpChannel; label: string; description: string; icon: typeof Mail }[] = [
  { value: "email", label: "Email OTP", description: "Receive OTP on your registered email.", icon: Mail },
  { value: "mobile", label: "Mobile OTP", description: "Receive OTP on your registered mobile number.", icon: Smartphone },
];

type Props = {
  form: UseFormReturn<ForgotPasswordFormValues>;
  onSubmit: () => void;
  sending: boolean;
  error: ApiError | null;
};

// Forgot Password step 1: Email OTP or Mobile OTP (both options on the same page)
export function ForgotPasswordRequestForm({ form, onSubmit, sending, error }: Props) {
  const { control } = form;
  const channel = useWatch({ control, name: "channel" });
  const hasFieldErrors = Object.keys(form.formState.errors).length > 0;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="flex flex-col gap-5"
    >
      {error && !hasFieldErrors && (
        <Alert variant="destructive">
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}

      <fieldset disabled={sending} className="flex flex-col gap-5">
        <Controller
          control={control}
          name="channel"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <p id="forgot-method-label" className="text-sm font-medium">
                Select Verification Method
              </p>
              <RadioGroup
                value={field.value}
                onValueChange={(value) => {
                  field.onChange(value);
                  // When switching to the other method, clear the previous input and its error.
                  form.setValue("identifier", "");
                  form.clearErrors("identifier");
                }}
                aria-labelledby="forgot-method-label"
                className="grid gap-2 tablet:grid-cols-2"
              >
                {METHODS.map((method) => {
                  const Icon = method.icon;
                  const id = `forgot-method-${method.value}`;
                  return (
                    <label
                      key={method.value}
                      htmlFor={id}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm",
                        field.value === method.value && "border-primary bg-primary/5",
                      )}
                    >
                      <RadioGroupItem id={id} value={method.value} className="mt-0.5" />
                      <span className="flex flex-col gap-0.5">
                        <span className="flex items-center gap-1.5 font-medium">
                          <Icon className="size-4" aria-hidden="true" />
                          {method.label}
                        </span>
                        <span className="text-xs text-muted-foreground">{method.description}</span>
                      </span>
                    </label>
                  );
                })}
              </RadioGroup>
            </div>
          )}
        />

        {channel === "email" ? (
          <FormField
            key="email"
            control={control}
            name="identifier"
            label="Registered Email Address"
            placeholder="Enter your registered email address"
            autoComplete="email"
            maxLength={150}
            required
          />
        ) : (
          <FormField
            key="mobile"
            control={control}
            name="identifier"
            label="Registered Mobile Number"
            placeholder="Enter 10-digit mobile number"
            autoComplete="tel-national"
            maxLength={10}
            required
          />
        )}
      </fieldset>

      <div className="flex flex-col gap-3">
        <Button type="submit" className="h-11 w-full" disabled={sending}>
          <Send />
          {sending ? "Sending OTP…" : "Send OTP"}
        </Button>
        <Link to={ROUTE_PATHS.login} className={cn(buttonVariants({ variant: "outline" }), "h-10 w-full")}>
          <ArrowLeft />
          Back to Login
        </Link>
      </div>
    </form>
  );
}
