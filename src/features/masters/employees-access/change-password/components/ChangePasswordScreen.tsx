import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { defaultValues, FORM_ID, pageMeta } from "../constants/changePasswordConstants";
import { useChangePasswordScreen } from "../hooks/useChangePasswordScreen";
import { ChangePasswordForm } from "./ChangePasswordForm";

// Change password (Masters > Employees & Access). Sagle users la disto (Phase 6 nirnay).
export function ChangePasswordScreen() {
  const { form, saving, error, submit } = useChangePasswordScreen();
  return (
    <PageContainer pageMeta={pageMeta}>
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error.message}</AlertDescription>
        </Alert>
      )}
      <ChangePasswordForm form={form} disabled={saving} onValidSubmit={submit} />
      <div className="action-bar">
        <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={saving} />
        <Button variant="cancel" label="Cancel" disabled={saving} onClick={() => form.reset(defaultValues)} />
      </div>
    </PageContainer>
  );
}
