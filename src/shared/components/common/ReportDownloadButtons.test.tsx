import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import type { ReactNode } from "react";
import { Provider } from "react-redux";

const toastFns = vi.hoisted(() => ({ error: vi.fn(), info: vi.fn(), success: vi.fn() }));
vi.mock("sonner", () => ({ toast: toastFns }));

import { ENDPOINTS } from "@/shared/api";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { ReportDownloadButtons } from "./ReportDownloadButtons";

const wrap = (ui: ReactNode, permissions = ["report:print", "report:export"]) => (
  <Provider store={configureStore({ reducer: { auth: () => ({ status: "authenticated", permissions }) } })}>
    <TooltipProvider>{ui}</TooltipProvider>
  </Provider>
);

describe("ReportDownloadButtons", () => {
  it("own spinner per button, second click ignored, 'Nothing to export' when empty", async () => {
    globalThis.URL.createObjectURL = vi.fn(() => "blob:x");
    globalThis.URL.revokeObjectURL = vi.fn();
    // Data listing: Excel; Daily collection report: Print (filters work in mock mode).
    const endpoints = { print: ENDPOINTS.airlinesDailyCollectionReportPrint, excel: ENDPOINTS.airlinesDataListingExcel };
    const { rerender } = render(wrap(<ReportDownloadButtons endpoints={endpoints} filters={{}} />));
    const excel = screen.getByRole("button", { name: "Excel" });
    fireEvent.click(excel);
    fireEvent.click(excel);
    await waitFor(() => expect(screen.getByRole("button", { name: "Excel" }).getAttribute("aria-busy")).toBe("true"));
    expect(screen.getByRole("button", { name: "Print" }).hasAttribute("disabled")).toBe(false);
    await waitFor(() => expect(screen.getByRole("button", { name: "Excel" }).getAttribute("aria-busy")).toBeNull(), { timeout: 3000 });
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);

    rerender(wrap(<ReportDownloadButtons endpoints={endpoints} filters={{ agent: "Nowhere" }} />));
    fireEvent.click(screen.getByRole("button", { name: "Excel" }));
    await waitFor(() => expect(toastFns.info).toHaveBeenCalledWith("Nothing to export."), { timeout: 3000 });
  });

  it("buttons without permission are hidden", () => {
    render(wrap(<ReportDownloadButtons endpoints={{ print: "/p", pdf: "/d", excel: "/e" }} filters={{}} />, ["report:print"]));
    expect(screen.queryByRole("button", { name: "Print" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Excel" })).toBeNull();
  });
});
