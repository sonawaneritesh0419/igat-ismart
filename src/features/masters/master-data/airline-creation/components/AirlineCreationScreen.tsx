import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/airlineCreationConstants";
import { useAirlineCreation } from "../hooks/useAirlineCreation";
import { AirlineCreationForm } from "./AirlineCreationForm";

// Airline creation. Buttons (wireframe): Submit, Cancel.
export function AirlineCreationScreen() {
  const { entry } = useAirlineCreation();

  return (
    <PageContainer pageMeta={pageMeta}>
      <AirlineCreationForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.MASTER_CREATE}>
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
