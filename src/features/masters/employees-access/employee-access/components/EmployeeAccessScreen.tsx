import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/employeeAccessConstants";
import { useEmployeeAccess } from "../hooks/useEmployeeAccess";
import { EmployeeAccessForm } from "./EmployeeAccessForm";

// Employee access. Buttons (wireframe): Get details, Submit, Cancel.
export function EmployeeAccessScreen() {
  const { entry, lookups } = useEmployeeAccess();

  return (
    <PageContainer pageMeta={pageMeta}>
      <EmployeeAccessForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.EMPLOYEE_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
