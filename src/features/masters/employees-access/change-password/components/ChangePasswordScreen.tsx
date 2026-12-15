import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { defaultValues, FORM_ID, pageMeta } from "../constants/changePasswordConstants";
import { useChangePasswordScreen } from "../hooks/useChangePasswordScreen";
import { ChangePasswordForm } from "./ChangePasswordForm";

// Change Password (Masters > Employees & Access). Visible to all users.
export function ChangePasswordScreen() {
  const { form, saving, error, submit } = useChangePasswordScreen();
  return (
    <PageContainer pageMeta={pageMeta}>
      {error && Object.keys(form.formState.errors).length === 0 && (
        <Alert variant="destructive">
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}
      <ChangePasswordForm form={form} disabled={saving} onValidSubmit={submit} />
      <div className="action-bar">
        <Button variant="cancel" label="Cancel" disabled={saving} onClick={() => form.reset(defaultValues)} />
        <Button variant="submit" label="Update Password" type="submit" form={FORM_ID} loading={saving} />
      </div>
    </PageContainer>
  );
}
