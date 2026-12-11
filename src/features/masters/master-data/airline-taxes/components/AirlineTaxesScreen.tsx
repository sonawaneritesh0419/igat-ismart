import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/airlineTaxesConstants";
import { useAirlineTaxes } from "../hooks/useAirlineTaxes";
import { AirlineTaxesForm } from "./AirlineTaxesForm";

// Airline taxes. Buttons (wireframe): Submit, Close.
export function AirlineTaxesScreen() {
  const { entry, lookups } = useAirlineTaxes();

  return (
    <PageContainer pageMeta={pageMeta}>
      <AirlineTaxesForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
