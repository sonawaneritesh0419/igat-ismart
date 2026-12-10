import type { FormEvent, ReactNode } from "react";
import { Search } from "lucide-react";
import { Button } from "./Button";
import { FormSection } from "./FormSection";

type ReportFilterProps = {
  title?: string;
  // Show: filters lagu kara (form.handleSubmit(table.applyFilters))
  onShow: (event?: FormEvent<HTMLFormElement>) => void;
  // Reset: filters aani result saaf (AWB list view)
  onReset?: () => void;
  showLabel?: string;
  loading?: boolean;
  children: ReactNode;
};

// Report / query pages che filters (doc section 8 aani 19.5): Card madhe filter fields,
// khali Show (aani hava asel tar Reset). Downloads action bar madhe ReportDownloadButtons.
export function ReportFilter({ title = "Filters", onShow, onReset, showLabel = "Show", loading, children }: ReportFilterProps) {
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onShow(event);
      }}
    >
      <FormSection title={title} grid={false}>
        <div className="flex flex-col gap-4">
          <div className="form-grid">{children}</div>
          <div className="action-bar">
            <Button variant="primary" type="submit" icon={Search} label={showLabel} loading={loading} />
            {onReset && <Button variant="secondary" label="Reset" onClick={onReset} />}
          </div>
        </div>
      </FormSection>
    </form>
  );
}
