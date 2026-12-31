import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/tdsCalculationConstants";
import { useTdsCalculation } from "../hooks/useTdsCalculation";
import { TdsCalculationForm } from "./TdsCalculationForm";

// TDS calculation screen. Buttons: Submit, Cancel.
export function TdsCalculationScreen() {
  const { entry, lookups } = useTdsCalculation();

  return (
    <PageContainer pageMeta={pageMeta}>
      <TdsCalculationForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <div className="action-bar">
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button
            variant="submit"
            label="Submit"
            type="submit"
            form={FORM_ID}
            loading={entry.saving}
          />
        </PermissionGate>
        <Button variant="cancel" label="Cancel" disabled={entry.saving} onClick={entry.cancel} />
      </div>
      <EntryDialogs entry={entry} />
    </PageContainer>
  );
}
