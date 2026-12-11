// VALIDATION: Phase 8 pasun validation band aahe (user chi suchana).
// Nantar validation lavtana ya file madhe zod schema yeil.

// Total = Series to - Series from + 1 (fakt dakhavto; backend parat mojto)
export function calculateTotal(seriesFrom: string, seriesTo: string): number | null {
  if (!/^\d+$/.test(seriesFrom.trim()) || !/^\d+$/.test(seriesTo.trim())) return null;
  const from = Number(seriesFrom);
  const to = Number(seriesTo);
  return to >= from ? to - from + 1 : null;
}
