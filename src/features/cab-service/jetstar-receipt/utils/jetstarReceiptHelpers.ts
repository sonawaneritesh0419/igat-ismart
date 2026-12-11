import { sumAmounts } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateJetstarReceipt(values: { cancellationCharges?: string; fare?: string; gst?: string; serviceCharges?: string; tax?: string }) {
  return {
    // fare + tax + cancellationCharges + serviceCharges + gst
    total: sumAmounts([values.fare, values.tax, values.cancellationCharges, values.serviceCharges, values.gst]),
  };
}
