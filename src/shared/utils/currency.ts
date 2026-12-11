import { fromMinorUnits, isDecimalText, toMinorUnits } from "./number";

// Displays amounts in Indian number format: 12,34,567.50.
// For display only; the API always receives plain decimal text.
export function formatAmount(value: string | number | null | undefined, options?: { currency?: boolean }): string {
  if (value === null || value === undefined || value === "") return "";
  const text = typeof value === "number" ? value.toFixed(2) : value;
  if (!isDecimalText(text)) return "";
  const normalized = fromMinorUnits(toMinorUnits(text)); // nehmi 2 decimals
  const negative = normalized.startsWith("-");
  const [whole, fraction] = normalized.replace("-", "").split(".");
  // Indian grouping: Last 3 digits, then groups of 2 digits.
  const lastThree = whole.slice(-3);
  const rest = whole.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${lastThree}` : lastThree;
  const result = `${negative ? "-" : ""}${options?.currency ? "₹" : ""}${grouped}.${fraction}`;
  return result;
}

// Short amount format for chart axes: ₹1.2K, ₹3.4L (lakh), ₹1.1Cr (crore). For display only.
export function formatCompactAmount(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1e7) return `${sign}₹${(abs / 1e7).toFixed(1).replace(/\.0$/, "")}Cr`;
  if (abs >= 1e5) return `${sign}₹${(abs / 1e5).toFixed(1).replace(/\.0$/, "")}L`;
  if (abs >= 1e3) return `${sign}₹${(abs / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
  return `${sign}₹${abs.toFixed(0)}`;
}
