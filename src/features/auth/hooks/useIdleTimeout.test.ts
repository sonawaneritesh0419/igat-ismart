import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useIdleTimeout } from "./useIdleTimeout";

// Idle timeout : Warning, 60-second countdown, then logout.
describe("useIdleTimeout", () => {
  it("warns after the idle time, logs out after 60 s, activity resets", () => {
    vi.useFakeTimers();
    const onTimeout = vi.fn();
    const { result } = renderHook(() => useIdleTimeout({ enabled: true, idleMinutes: 1, onTimeout }));
    act(() => vi.advanceTimersByTime(50_000));
    act(() => {
      window.dispatchEvent(new Event("mousemove"));
    });
    act(() => vi.advanceTimersByTime(50_000));
    expect(result.current.warningOpen).toBe(false);
    act(() => vi.advanceTimersByTime(11_000));
    expect(result.current.warningOpen).toBe(true);
    act(() => result.current.staySignedIn());
    expect(result.current.warningOpen).toBe(false);
    act(() => vi.advanceTimersByTime(60_000));
    expect(result.current.warningOpen).toBe(true);
    act(() => vi.advanceTimersByTime(61_000));
    expect(onTimeout).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});
