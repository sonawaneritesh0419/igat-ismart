import { describe, expect, it } from "vitest";
import { toSaleInvoiceRequest } from "../api/saleInvoiceMappers";
import { calculateSaleInvoiceTotals } from "../utils/saleInvoiceCalculations";
import { defaultValues } from "../constants/saleInvoiceDefaults";
import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";

const base: SaleInvoiceFormValues = {
  ...defaultValues,
  invoiceDate: "2026-12-01",
  invoiceType: "DOMESTIC",
  costCentre: "CC-HO",
  debtorClassification: "AGENT",
  debtorCode: "AG0001",
  bookedBy: "",
  remarks: "",
  fareCommissionable: "1000.00",
  nonCommissionableFare: "",
  handling: "",
  taxes: "",
  airlineGst: "",
};

describe("calculateSaleInvoiceTotals", () => {
  it("adds fare, taxes and GST into Total, and Handling into Net value", () => {
    expect(
      calculateSaleInvoiceTotals({
        fareCommissionable: "10000",
        nonCommissionableFare: "500.50",
        taxes: "1200.25",
        airlineGst: "540",
        handling: "250",
      }),
    ).toEqual({ total: "12240.75", netValue: "12490.75" });
  });

  it("ignores empty fields", () => {
    expect(calculateSaleInvoiceTotals({ fareCommissionable: "100", taxes: "" })).toEqual({
      total: "100.00",
      netValue: "100.00",
    });
  });

  it("has no floating point error (0.10 + 0.20)", () => {
    expect(calculateSaleInvoiceTotals({ fareCommissionable: "0.10", taxes: "0.20" }).total).toBe("0.30");
  });
});

describe("toSaleInvoiceRequest", () => {
  it("drops empty optional fields and never sends totals", () => {
    const body = toSaleInvoiceRequest({ ...base, taxes: " 120 ", remarks: "  " });
    expect(body).toEqual({
      invoiceDate: "2026-12-01",
      invoiceType: "DOMESTIC",
      costCentre: "CC-HO",
      debtorClassification: "AGENT",
      debtorCode: "AG0001",
      fareCommissionable: "1000.00",
      taxes: "120",
    });
    expect(body).not.toHaveProperty("total");
  });
});
