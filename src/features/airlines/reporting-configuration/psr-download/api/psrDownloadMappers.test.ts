import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/psrDownloadConstants";
import { preparePsrDownloadPayload } from "./psrDownloadMappers";

describe("psr download payload", () => {
  it("starts as on the old screen: 1st fortnight, Jan, sale", () => {
    expect(preparePsrDownloadPayload(defaultValues)).toEqual({ operation: "CREATE", data: { fortnight: "1", month: "01", saleOrRefund: "SALE" } });
  });

  it("sends the airline and refund", () => {
    expect(preparePsrDownloadPayload({ ...defaultValues, airline: "6E", saleOrRefund: "REFUND" }).data).toMatchObject({ airline: "6E", saleOrRefund: "REFUND" });
  });
});
