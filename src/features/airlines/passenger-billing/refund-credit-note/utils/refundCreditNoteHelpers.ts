import { subtractAmounts, sumAmounts } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateRefundCreditNote(values: { commission?: string; fare?: string; refundCharges?: string; tax?: string }) {
  return {
    // fare + tax - commission - refundCharges
    netRefund: subtractAmounts(sumAmounts([values.fare, values.tax]), sumAmounts([values.commission, values.refundCharges])),
  };
}
