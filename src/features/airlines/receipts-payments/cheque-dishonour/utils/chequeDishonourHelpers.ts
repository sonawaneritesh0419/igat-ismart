import { sumAmounts } from "@/shared/utils";

// Bank charges total = bank charges + IGST + CGST + SGST (in paise, no rounding error).
// Shown on screen only; the backend calculates it again.
export function calculateBankChargesTotal(values: { bankCharges?: string; igst?: string; cgst?: string; sgst?: string }): string {
  return sumAmounts([values.bankCharges, values.igst, values.cgst, values.sgst]);
}
