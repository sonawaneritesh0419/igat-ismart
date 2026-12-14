import { describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { DataState } from "./DataState";

const show = (props: Partial<Parameters<typeof DataState<string[]>>[0]>) =>
  render(
    <DataState<string[]> data={null} loading={false} {...props}>
      {(rows) => <p>rows:{rows.length}</p>}
    </DataState>,
  );

describe("DataState", () => {
  it("loading, error with Retry, empty, and data (old data stays while refreshing)", () => {
    show({ loading: true });
    expect(screen.getByRole("status")).toBeTruthy();
    cleanup();

    const retry = vi.fn();
    show({ error: new Error("boom"), onRetry: retry });
    expect(screen.getByText("boom")).toBeTruthy();
    fireEvent.click(screen.getByText("Retry"));
    expect(retry).toHaveBeenCalled();
    cleanup();

    show({ data: [] });
    expect(screen.getByText("No records found.")).toBeTruthy();
    cleanup();

    show({ data: ["a", "b"], loading: true });
    expect(screen.getByText("rows:2")).toBeTruthy();
  });
});
