import type { FormEvent, ReactNode } from "react";
import { Search } from "lucide-react";
import { Button } from "./Button";
import { FormSection } from "./FormSection";

type ReportFilterProps = {
  title?: string;
  // Show: Apply filters (form.handleSubmit(table.applyFilters))
  onShow: (event?: FormEvent<HTMLFormElement>) => void;
  // Reset: Clear filters and results (AWB list view)
  onReset?: () => void;
  showLabel?: string;
  loading?: boolean;
  children: ReactNode;
};

// Filters for report / query pages : Filter fields inside a card,
// with Show (and optional Reset) below. Downloads are handled by ReportDownloadButtons in the action bar.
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
