import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";

const toastFns = vi.hoisted(() => ({ error: vi.fn(), info: vi.fn(), success: vi.fn() }));
vi.mock("sonner", () => ({ toast: toastFns }));

import { apiClient, configureApiAuth, ENDPOINTS } from "@/shared/api";
import { useEntryForm } from "./useEntryForm";

type Values = { amount: string; particulars: string };
const defaultValues: Values = { amount: "", particulars: "" };

// Saving requires login (the mock server checks the token).
beforeEach(async () => {
  toastFns.success.mockReset();
  const login = await apiClient.post(ENDPOINTS.authLogin, { userName: "admin", password: "demo123" });
  const token = login.data.accessToken as string;
  configureApiAuth({ getAccessToken: () => token, refreshAccessToken: async () => token, onSessionExpired: () => {} });
});

// useEntryForm: Confirm before saving on financial screens, reset after saving, and keep lastSaved for printing.
describe("useEntryForm", () => {
  it("money screen: Submit asks first, then saves, resets and keeps the last saved document", async () => {
    // Mock save for Cash receipt (201 + documentNumber).
    const saveRequest = vi.fn((values: Values) => ({ url: ENDPOINTS.airlinesCashReceipt, method: "POST" as const, body: values }));
    const { result } = renderHook(() =>
      useEntryForm<Values, { documentNumber: string }>({ defaultValues, saveRequest, confirmBeforeSave: true, documentLabel: "Cash receipt" }),
    );
    act(() => result.current.form.setValue("amount", "500", { shouldDirty: true }));
    act(() => result.current.requestSave(result.current.form.getValues()));
    expect(result.current.pending).toEqual({ amount: "500", particulars: "" });
    expect(saveRequest).not.toHaveBeenCalled();

    await act(async () => {
      await result.current.confirmSave();
    });
    expect(saveRequest).toHaveBeenCalledTimes(1);
    expect(result.current.pending).toBeNull();
    expect(result.current.lastSaved?.response.documentNumber).toMatch(/^CR\/2026-27\//);
    expect(toastFns.success).toHaveBeenCalledWith(expect.stringMatching(/^Cash receipt CR\/2026-27\/\d+ saved\.$/));
    expect(result.current.form.getValues("amount")).toBe("");
  });

  it("Cancel on a changed form asks before discarding", () => {
    const { result } = renderHook(() =>
      useEntryForm<Values>({ defaultValues, saveRequest: (body) => ({ url: ENDPOINTS.airlinesCashReceipt, method: "POST", body }) }),
    );
    act(() => result.current.form.setValue("particulars", "Advance", { shouldDirty: true }));
    act(() => result.current.cancel());
    expect(result.current.confirmDiscard).toBe(true);
    act(() => result.current.discard());
    expect(result.current.form.getValues("particulars")).toBe("");
  });

  it("server field errors (422) appear on the field", async () => {
    const { result } = renderHook(() =>
      useEntryForm<{ debtorCode: string }>({
        defaultValues: { debtorCode: "" },
        saveRequest: (body) => ({ url: ENDPOINTS.saleInvoices, method: "POST", body }),
      }),
    );
    act(() => result.current.requestSave({ debtorCode: "NOPE" }));
    await waitFor(() => expect(result.current.form.formState.errors.debtorCode?.message).toBe("Debtor not found"));
  });
});
