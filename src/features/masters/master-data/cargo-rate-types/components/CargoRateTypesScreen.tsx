import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/cargoRateTypesConstants";
import { useCargoRateTypes } from "../hooks/useCargoRateTypes";
import { CargoRateTypesForm } from "./CargoRateTypesForm";

// Cargo rate types. Buttons (wireframe): Submit, Close.
export function CargoRateTypesScreen() {
  const { entry } = useCargoRateTypes();

  return (
    <PageContainer pageMeta={pageMeta}>
      <CargoRateTypesForm form={entry.form} disabled={entry.saving} onValidSubmit={entry.requestSave} />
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
