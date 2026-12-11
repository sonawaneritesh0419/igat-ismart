import { subtractAmounts, sumAmounts } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateMcoCreditNote(values: { commission?: string; handling?: string; mcoFare?: string; mcoTax?: string }) {
  return {
    // mcoFare + mcoTax - handling - commission
    netCredit: subtractAmounts(sumAmounts([values.mcoFare, values.mcoTax]), sumAmounts([values.handling, values.commission])),
  };
}
