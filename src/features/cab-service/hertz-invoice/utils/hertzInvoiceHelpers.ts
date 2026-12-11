import { subtractAmounts, sumAmounts } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateHertzInvoice(values: { amountInr?: string; commission?: string; gst?: string; tds?: string }) {
  return {
    // amountInr + gst - commission - tds
    netAmount: subtractAmounts(sumAmounts([values.amountInr, values.gst]), sumAmounts([values.commission, values.tds])),
  };
}
