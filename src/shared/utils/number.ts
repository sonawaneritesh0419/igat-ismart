// Rakkam (money) form madhe aani API la DECIMAL TEXT mhanun (doc section 10, rule 4).
// JavaScript chya number madhe 0.1 + 0.2 = 0.30000000000000004 hote, mhanun
// beri-vajabaki paise (BigInt) madhe karto: kadhich chuk yet nahi.

const DECIMAL = /^-?\d+(\.\d+)?$/;
const SCALE = 2; // 2 decimals (backend confirm karel: doc section 10, question 4)

// Rikama kiva chukicha text = "no value" (0 nahi, NaN nahi)
export function isDecimalText(value: string | null | undefined): value is string {
  return !!value && DECIMAL.test(value.trim());
}

// "1234.5" -> 123450n paise
export function toMinorUnits(value: string): bigint {
  const text = value.trim();
  const negative = text.startsWith("-");
  const [whole, fraction = ""] = text.replace("-", "").split(".");
  const paddedFraction = (fraction + "0".repeat(SCALE)).slice(0, SCALE);
  const units = BigInt(whole) * 10n ** BigInt(SCALE) + BigInt(paddedFraction || "0");
  return negative ? -units : units;
}

// 123450n -> "1234.50"
export function fromMinorUnits(units: bigint): string {
  const negative = units < 0n;
  const abs = negative ? -units : units;
  const base = 10n ** BigInt(SCALE);
  const whole = abs / base;
  const fraction = (abs % base).toString().padStart(SCALE, "0");
  return `${negative ? "-" : ""}${whole}.${fraction}`;
}

// Anek rakkam beri: rikame text sodun deto. Udaharan sumAmounts(["10.10", "", "0.20"]) = "10.30"
export function sumAmounts(values: ReadonlyArray<string | null | undefined>): string {
  let total = 0n;
  for (const value of values) if (isDecimalText(value)) total += toMinorUnits(value);
  return fromMinorUnits(total);
}

// a - b
export function subtractAmounts(a: string | null | undefined, b: string | null | undefined): string {
  const left = isDecimalText(a) ? toMinorUnits(a) : 0n;
  const right = isDecimalText(b) ? toMinorUnits(b) : 0n;
  return fromMinorUnits(left - right);
}

// Number input: rikama -> undefined (form madhe "no value"), nahitar number
export function parseOptionalNumber(value: string | null | undefined): number | undefined {
  if (value === null || value === undefined || value.trim() === "") return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

// Rakkam x sankhya (udaharan Chargeable weight x Rate, Notes x Count). Paise madhe mojto.
// quantity 3 decimals paryant (udaharan 12.5 kg); utar half-up.
export function multiplyAmount(amount: string | null | undefined, quantity: string | null | undefined): string {
  if (!isDecimalText(amount) || !isDecimalText(quantity)) return "0.00";
  const [whole, fraction = ""] = quantity.trim().replace("-", "").split(".");
  const qtyScaled = BigInt(whole) * 1000n + BigInt((fraction + "000").slice(0, 3) || "0");
  const negative = quantity.trim().startsWith("-");
  const product = toMinorUnits(amount) * qtyScaled;
  const rounded = (product + (product >= 0n ? 500n : -500n)) / 1000n;
  return fromMinorUnits(negative ? -rounded : rounded);
}
