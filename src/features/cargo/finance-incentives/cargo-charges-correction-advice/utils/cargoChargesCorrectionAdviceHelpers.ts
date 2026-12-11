import { sumAmounts } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateCargoChargesCorrectionAdvice(values: { amount?: string; cgst?: string; igst?: string; sgst?: string }) {
  return {
    // amount + cgst + sgst + igst
    totalAmount: sumAmounts([values.amount, values.cgst, values.sgst, values.igst]),
  };
}
