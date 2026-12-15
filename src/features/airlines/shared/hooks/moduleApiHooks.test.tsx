import { afterEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";

vi.mock("sonner", () => ({ toast: { error: vi.fn(), info: vi.fn(), success: vi.fn() } }));

import { ENDPOINTS } from "@/shared/api";
import { useCabServiceApi } from "@/features/cab-service/shared";
import { useCargoApi } from "@/features/cargo/shared";
import { useMastersApi } from "@/features/masters/shared";
import { useAirlinesApi } from "./useAirlinesApi";

afterEach(() => localStorage.removeItem("ismart-mock-fail"));

// Phase 14: pratyek module cha swatacha API hook; kaam useApi engine ch karto.
describe("module API hooks", () => {
  it.each([
    ["airlines", useAirlinesApi],
    ["cargo", useCargoApi],
    ["cab-service", useCabServiceApi],
    ["masters", useMastersApi],
  ] as const)("%s hook carries its module and loads data", async (module, useModuleApi) => {
    const { result } = renderHook(() => useModuleApi());
    expect(result.current.module).toBe(module);
    const response = await act(async () => result.current.get("airlines", { url: ENDPOINTS.airlines }));
    expect(response.ok).toBe(true);
    expect((result.current.state.airlines.data as unknown[]).length).toBe(5);
  });

  it("an error says which module the call came from", async () => {
    localStorage.setItem("ismart-mock-fail", "lookups/airlines");
    const { result } = renderHook(() => useCargoApi());
    const response = await act(async () => result.current.get("airlines", { url: ENDPOINTS.airlines }));
    expect(response.ok).toBe(false);
    expect(result.current.state.airlines.error?.status).toBe(500);
    expect(result.current.state.airlines.error?.module).toBe("cargo");
  });
});
