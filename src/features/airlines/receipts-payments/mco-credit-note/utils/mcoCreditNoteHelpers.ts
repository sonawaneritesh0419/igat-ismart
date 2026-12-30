import { subtractAmounts, sumAmounts } from "@/shared/utils";

// On-screen calculation in paise (BigInt), so there is no 0.1 + 0.2 error.
// The backend calculates it again.
export function calculateMcoCreditNote(values: { iataCommission?: string; handling?: string; mcoFare?: string; mcoTax?: string }) {
  return {
    // Net credit = MCO fare + MCO tax - handling - IATA commission
    netCredit: subtractAmounts(sumAmounts([values.mcoFare, values.mcoTax]), sumAmounts([values.handling, values.iataCommission])),
  };
}
