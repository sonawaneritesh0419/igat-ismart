import { Search } from "lucide-react";
import { Button, EntryDialogs, PermissionGate } from "@/shared/components/common";
import { PageContainer } from "@/shared/components/layout";
import { PERMISSIONS } from "@/shared/constants";
import { FORM_ID, pageMeta } from "../constants/subsequentKnockOffConstants";
import { useSubsequentKnockOff } from "../hooks/useSubsequentKnockOff";
import { SubsequentKnockOffForm } from "./SubsequentKnockOffForm";
import { SubsequentKnockOffTable } from "./SubsequentKnockOffTable";

// Subsequent knock off. Buttons (wireframe): Get details, Submit.
export function SubsequentKnockOffScreen() {
  const { entry, lookups, rows, selected, setSelected } = useSubsequentKnockOff();

  return (
    <PageContainer pageMeta={pageMeta}>
      <SubsequentKnockOffForm form={entry.form} lookups={lookups} disabled={entry.saving} onValidSubmit={entry.requestSave} />
      <SubsequentKnockOffTable rows={rows} loading={entry.loadingDetails} onSelectionChange={setSelected} />
      <div className="action-bar">
        <Button variant="secondary" icon={Search} label="Get details" loading={entry.loadingDetails} onClick={() => void entry.loadDetails()} />
        <PermissionGate permission={PERMISSIONS.TRANSACTION_CREATE}>
          <Button variant="submit" label="Submit" type="submit" form={FORM_ID} loading={entry.saving} disabled={selected.length === 0} />
        </PermissionGate>
      </div>
      <EntryDialogs
        entry={entry}
      />
    </PageContainer>
  );
}
