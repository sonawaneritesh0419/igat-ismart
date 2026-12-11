import { sumAmounts } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateMantoAirlineReceipt(values: { fare?: string; serviceCharge?: string; tax?: string }) {
  return {
    // fare + tax + serviceCharge
    total: sumAmounts([values.fare, values.tax, values.serviceCharge]),
  };
}
