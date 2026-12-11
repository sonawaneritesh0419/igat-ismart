import { sumAmounts } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateTicketDetails(values: { airlineGst?: string; fare?: string; nonCommissionableFare?: string; tax?: string }) {
  return {
    // fare + nonCommissionableFare + tax + airlineGst
    netValue: sumAmounts([values.fare, values.nonCommissionableFare, values.tax, values.airlineGst]),
  };
}
