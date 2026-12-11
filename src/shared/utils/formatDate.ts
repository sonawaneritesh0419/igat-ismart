// Taarikha (doc section 10, rule 5): API la nehmi "year-month-day" text (udaharan 2026-12-07).
// Screen var "07 Dec 2026" asa dakhavto. Time zone mule divas badlu naye mhanun
// Date object local vel madhe banavto (UTC nahi).

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const API_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

const pad = (value: number) => String(value).padStart(2, "0");

// Date -> "2026-12-07"
export function toApiDate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// "2026-12-07" -> Date (chukicha text asel tar undefined)
export function parseApiDate(value: string | null | undefined): Date | undefined {
  const match = value ? API_DATE.exec(value) : null;
  if (!match) return undefined;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const date = new Date(year, month - 1, day);
  // 2026-02-31 sarkhe chukiche divas nakar
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return undefined;
  }
  return date;
}

export function isValidApiDate(value: string | null | undefined): boolean {
  return parseApiDate(value) !== undefined;
}

// "2026-12-07" -> "07 Dec 2026" (rikama kiva chukicha asel tar "")
export function formatDisplayDate(value: string | null | undefined): string {
  const date = parseApiDate(value);
  if (!date) return "";
  return `${pad(date.getDate())} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function todayApiDate(): string {
  return toApiDate(new Date());
}
