import { FinancialSummary, type SummaryRow } from "./FinancialSummary";

type SavedDocumentProps = {
  title: string;
  number?: string;
  // [label, value] – rikame values "—" dakhavto
  rows: [string, string | null | undefined][];
  amounts?: SummaryRow[];
};

// Print sathi sadha document mandani (receipt, voucher, note). Hisheb backend cha; he fakt dakhavto.
export function SavedDocument({ title, number, rows, amounts }: SavedDocumentProps) {
  return (
    <div className="space-y-4 text-sm">
      <h2 className="text-lg font-semibold">
        {title}
        {number && <span className="ml-2 font-normal text-muted-foreground">{number}</span>}
      </h2>
      <dl className="grid grid-cols-[minmax(8rem,12rem)_1fr] gap-x-4 gap-y-1">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="break-words">{value === null || value === undefined || value === "" ? "—" : value}</dd>
          </div>
        ))}
      </dl>
      {amounts && amounts.length > 0 && <FinancialSummary title="Amounts" rows={amounts} />}
    </div>
  );
}
