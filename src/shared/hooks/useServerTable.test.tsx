import { describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";

vi.mock("sonner", () => ({ toast: { error: vi.fn(), info: vi.fn(), success: vi.fn() } }));

import { ENDPOINTS } from "@/shared/api";
import type { QueryParams } from "@/shared/types";
import { useServerTable } from "./useServerTable";

describe("useServerTable", () => {
  it("no call before Show; filters and sort go back to page 1", async () => {
    const request = vi.fn((params: QueryParams) => ({ url: ENDPOINTS.airlinesDailyCollectionReport, params }));
    const { result } = renderHook(() => useServerTable<{ cash: string }>({ request }));
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
    expect(request).not.toHaveBeenCalled();
    expect(result.current.hasShown).toBe(false);

    act(() => result.current.applyFilters({ agent: "" }));
    await waitFor(() => expect(result.current.total).toBe(57), { timeout: 3000 });
    act(() => result.current.setPage(3));
    await waitFor(() => expect(request.mock.calls.at(-1)![0].page).toBe(3));
    act(() => result.current.toggleSort("cash"));
    await waitFor(() => expect(request.mock.calls.at(-1)![0]).toMatchObject({ page: 1, sortBy: "cash", sortDir: "asc" }));
    act(() => result.current.applyFilters({ location: "BOM" }));
    await waitFor(() => expect(request.mock.calls.at(-1)![0]).toMatchObject({ page: 1, location: "BOM" }));
  });
});
