import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";

vi.mock("sonner", () => ({ toast: { error: vi.fn(), info: vi.fn(), success: vi.fn() } }));

import { ENDPOINTS } from "@/shared/api";
import type { ApiResult } from "@/shared/types";
import { useApi } from "./useApi";

// useApi : per-key states, cancel, second write ignored, 204 empty, error shape
describe("useApi", () => {
  it("keeps loading and data per key", async () => {
    const { result } = renderHook(() => useApi());
    let call!: Promise<unknown>;
    act(() => {
      call = result.current.get("airlines", { url: ENDPOINTS.airlines });
    });
    expect(result.current.state.airlines.loading).toBe(true);
    expect(result.current.state.save.loading).toBe(false);
    await act(async () => {
      await call;
    });
    expect(result.current.state.airlines.loading).toBe(false);
    expect((result.current.state.airlines.data as unknown[]).length).toBe(5);
  });

  it("GET with the same key: the last call wins, the first is cancelled (not an error)", async () => {
    const { result } = renderHook(() => useApi());
    let first!: Promise<ApiResult<unknown>>;
    let second!: Promise<ApiResult<unknown>>;
    act(() => {
      first = result.current.get("x", { url: ENDPOINTS.airlines });
      second = result.current.get("x", { url: ENDPOINTS.locations });
    });
    const [a, b] = await act(async () => Promise.all([first, second]));
    expect(a.ok === false && a.error?.cancelled).toBe(true);
    expect(b.ok).toBe(true);
    expect(result.current.state.x.error).toBeNull();
  });

  it("a second write with the same key while running is ignored; 204 is empty", async () => {
    const { result } = renderHook(() => useApi());
    let first!: Promise<ApiResult<unknown>>;
    let second!: Promise<ApiResult<unknown>>;
    act(() => {
      first = result.current.post("save", { url: ENDPOINTS.authLogout });
      second = result.current.post("save", { url: ENDPOINTS.authLogout });
    });
    const [a, b] = await act(async () => Promise.all([first, second]));
    expect(a.ok && a.isEmpty).toBe(true);
    expect(b.ok === false && b.ignored).toBe(true);
  });

  it("cancelAll stops calls; 422 gives an error state", async () => {
    const { result } = renderHook(() => useApi());
    let call!: Promise<ApiResult<unknown>>;
    act(() => {
      call = result.current.get("a", { url: ENDPOINTS.airlines });
    });
    act(() => result.current.cancelAll());
    const cancelled = await act(async () => call);
    expect(cancelled.ok === false && cancelled.error?.cancelled).toBe(true);
    expect(result.current.state.a.loading).toBe(false);
    await act(async () => {
      await result.current.get("e", { url: "/__mock__/error/422" });
    });
    expect(result.current.state.e.error?.status).toBe(422);
  });

  it("unmount cancels running calls", async () => {
    const { result, unmount } = renderHook(() => useApi());
    let call!: Promise<ApiResult<unknown>>;
    act(() => {
      call = result.current.get("a", { url: ENDPOINTS.airlines });
    });
    unmount();
    const outcome = await call;
    expect(outcome.ok === false && outcome.error?.cancelled).toBe(true);
  });
});
