import { multiplyAmount } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateCassAwbEntry(values: { chargeableWeight?: string; rate?: string }) {
  return {
    // chargeableWeight x rate
    freightCharge: multiplyAmount(values.rate, values.chargeableWeight),
  };
}
