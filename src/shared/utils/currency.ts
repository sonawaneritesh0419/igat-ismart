import { fromMinorUnits, isDecimalText, toMinorUnits } from "./number";

// Rakkam dakhavnyasathi Indian paddhat: 12,34,567.50 (doc section 10).
// Fakt dakhavnyasathi; API la nehmi sadha decimal text jato.
export function formatAmount(value: string | number | null | undefined, options?: { currency?: boolean }): string {
  if (value === null || value === undefined || value === "") return "";
  const text = typeof value === "number" ? value.toFixed(2) : value;
  if (!isDecimalText(text)) return "";
  const normalized = fromMinorUnits(toMinorUnits(text)); // nehmi 2 decimals
  const negative = normalized.startsWith("-");
  const [whole, fraction] = normalized.replace("-", "").split(".");
  // Indian grouping: shevatche 3 ankad, mag 2-2
  const lastThree = whole.slice(-3);
  const rest = whole.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${lastThree}` : lastThree;
  const result = `${negative ? "-" : ""}${options?.currency ? "₹" : ""}${grouped}.${fraction}`;
  return result;
}
