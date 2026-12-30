import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/chequeReturnConstants";
import { fromChequeReturnDetails, prepareChequeReturnPayload } from "./chequeReturnMappers";

describe("cheque return payload", () => {
  it("sends the cheque MICR and number", () => {
    const { data } = prepareChequeReturnPayload({ ...defaultValues, chequeMicr: "400240015", chequeNumber: " 004512 " });
    expect(data).toMatchObject({ chequeMicr: "400240015", chequeNumber: "004512" });
  });

  it("Get details fills only the detail fields", () => {
    const values = fromChequeReturnDetails({ values: { voucherDate: "2026-01-01", bankReceiptNumber: "BR/1", amount: "12500.00" } });
    expect(values).toEqual({ bankReceiptNumber: "BR/1", amount: "12500.00" });
    expect(prepareChequeReturnPayload({ ...defaultValues, ...values }).operation).toBe("CREATE");
  });
});
