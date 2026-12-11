import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/sunCodesConstants";
import { useSunCodes } from "../hooks/useSunCodes";
import { SunCodesForm } from "./SunCodesForm";

// SUN codes. Buttons (wireframe): Submit, Close.
export function SunCodesScreen() {
  const { entry } = useSunCodes();

  return (
    <PageContainer pageMeta={pageMeta}>
      <SunCodesForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.MASTER_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Close" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
