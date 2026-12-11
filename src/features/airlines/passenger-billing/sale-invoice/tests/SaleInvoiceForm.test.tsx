import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import { SaleInvoiceForm } from "../components/SaleInvoiceForm";
import { defaultValues, FORM_ID } from "../constants/saleInvoiceDefaults";
import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";

afterEach(cleanup);

// VALIDATION: Phase 8 pasun band, mhanun ithe fakt hisheb aani submit tapasto.
function Harness({ onValidSubmit }: { onValidSubmit: (values: SaleInvoiceFormValues) => void }) {
  const form = useForm<SaleInvoiceFormValues>({ defaultValues });
  return (
    <>
      <SaleInvoiceForm
        form={form}
        debtors={{ options: [], loading: false, onSearch: () => {}, disabled: true }}
        costCentres={{ options: [{ code: "CC-HO", name: "Head Office" }], loading: false }}
        onValidSubmit={onValidSubmit}
      />
      <button type="submit" form={FORM_ID}>
        Submit
      </button>
    </>
  );
}

describe("SaleInvoiceForm", () => {
  it("updates Total and Net value as amounts are typed", async () => {
    render(<Harness onValidSubmit={vi.fn()} />);
    fireEvent.change(screen.getByLabelText(/Fare commissionable/), { target: { value: "10000" } });
    fireEvent.change(screen.getByLabelText(/^Taxes/), { target: { value: "1200.50" } });
    fireEvent.change(screen.getByLabelText(/Handling/), { target: { value: "250" } });
    await waitFor(() => expect(screen.getByText("11,200.50", { exact: false })).toBeTruthy());
    expect(screen.getByText("11,450.50", { exact: false })).toBeTruthy();
  });

  it("sends the typed values on Submit", async () => {
    const onValidSubmit = vi.fn();
    render(<Harness onValidSubmit={onValidSubmit} />);
    fireEvent.change(screen.getByLabelText(/Fare commissionable/), { target: { value: "500" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    await waitFor(() => expect(onValidSubmit).toHaveBeenCalledTimes(1));
    expect(onValidSubmit.mock.calls[0][0]).toMatchObject({ fareCommissionable: "500" });
  });
});
