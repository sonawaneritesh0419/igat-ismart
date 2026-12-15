import { Button, ErrorState, FormField, FormSection, MasterForm, ReadOnlyField, SkeletonLoader } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { ROUTE_PATHS } from "@/shared/constants";
import { todayApiDate } from "@/shared/utils";
import { useProfile } from "../hooks/useProfile";

const FORM_ID = "my-profile-form";

const GENDERS = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const pageMeta = {
  title: "My Profile",
  description: "Manage your personal, contact and professional details.",
  breadcrumb: [{ label: "Home", to: ROUTE_PATHS.dashboard }, { label: "My Profile" }],
};

// My Profile (for the logged-in user). Employee ID is read-only.
export function ProfileScreen() {
  const profile = useProfile();
  const { control } = profile.form;
  const hasFieldErrors = Object.keys(profile.form.formState.errors).length > 0;

  if (!profile.profile) {
    return (
      <PageContainer pageMeta={pageMeta}>
        {profile.loadError ? (
          <ErrorState message={profile.loadError.message} requestId={profile.loadError.requestId} onRetry={() => void profile.reload()} />
        ) : (
          <SkeletonLoader variant="form" rows={3} />
        )}
      </PageContainer>
    );
  }

  return (
    <PageContainer pageMeta={pageMeta}>
      {profile.saveError && !hasFieldErrors && (
        <Alert variant="destructive">
          <AlertDescription>{profile.saveError.message}</AlertDescription>
        </Alert>
      )}
      <MasterForm form={profile.form} formId={FORM_ID} onValidSubmit={() => void profile.save()} disabled={profile.saving}>
        <FormSection title="Personal Information">
          <FormField control={control} name="fullName" label="Full Name" autoComplete="name" maxLength={100} required />
          <FormField control={control} name="gender" label="Gender" type="radio" options={GENDERS} />
          <FormField control={control} name="dateOfBirth" label="Date of Birth" type="date" placeholder="Select date" maxDate={todayApiDate()} />
        </FormSection>
        <FormSection title="Contact Information">
          <FormField control={control} name="email" label="Email Address" autoComplete="email" maxLength={150} required />
          <FormField control={control} name="mobile" label="Mobile Number" autoComplete="tel-national" maxLength={10} required />
        </FormSection>
        <FormSection title="Professional Information">
          <ReadOnlyField
            label="Employee ID"
            value={profile.profile.employeeId || "Not assigned yet"}
            description="Assigned by your administrator."
          />
          <FormField
            control={control}
            name="department"
            label="Department"
            type="select"
            placeholder="Select department"
            options={profile.departments}
            loading={profile.departmentsLoading}
          />
          <FormField control={control} name="designation" label="Designation" maxLength={100} />
        </FormSection>
      </MasterForm>
      <div className="action-bar">
        <Button variant="save" label="Save Profile" type="submit" form={FORM_ID} loading={profile.saving} />
        <Button variant="cancel" label="Cancel" disabled={profile.saving || !profile.form.formState.isDirty} onClick={profile.cancel} />
      </div>
    </PageContainer>
  );
}
