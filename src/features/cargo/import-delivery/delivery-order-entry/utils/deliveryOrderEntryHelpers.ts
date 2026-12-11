import { sumAmounts } from "@/shared/utils";

// Screen var dakhavlele hisheb: paise (BigInt) madhe, mhanun 0.1 + 0.2 chi chuk nahi.
// Backend parat mojto (doc section 10, rule 9).
export function calculateDeliveryOrderEntry(values: { charges?: string; freight?: string; gst?: string }) {
  return {
    // freight + charges + gst
    grandTotal: sumAmounts([values.freight, values.charges, values.gst]),
  };
}
