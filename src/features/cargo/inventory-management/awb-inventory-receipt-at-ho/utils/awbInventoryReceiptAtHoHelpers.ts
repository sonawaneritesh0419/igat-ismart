// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateAwbInventoryReceiptAtHo(values: { seriesFrom?: string; seriesTo?: string }) {
  return {
    // seriesTo - seriesFrom + 1
    total: seriesCount(values.seriesFrom, values.seriesTo),
  };
}

// Series madhle numbers (udaharan 1000 te 1999 = 1000). Chukicha text asel tar rikama.
function seriesCount(from?: string, to?: string): string {
  if (!from || !to || !/^\d+$/.test(from.trim()) || !/^\d+$/.test(to.trim())) return "";
  const count = Number(to) - Number(from) + 1;
  return count > 0 ? String(count) : "";
}
