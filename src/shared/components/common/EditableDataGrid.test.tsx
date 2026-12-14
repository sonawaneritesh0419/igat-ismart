import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { useForm } from "react-hook-form";
import { Provider } from "react-redux";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { EditableDataGrid } from "./EditableDataGrid";

function Grid() {
  const form = useForm({ defaultValues: { lines: [{ fare: "" }, { fare: "" }, { fare: "" }] } });
  return <EditableDataGrid control={form.control} name="lines" columns={[{ name: "fare", header: "Fare", type: "amount" }]} emptyRow={{ fare: "" }} />;
}

describe("EditableDataGrid", () => {
  it("starts with 3 rows; rows can be added and removed", async () => {
    render(
      <Provider store={configureStore({ reducer: { auth: () => ({ status: "authenticated", permissions: [] }) } })}>
        <TooltipProvider>
          <Grid />
        </TooltipProvider>
      </Provider>,
    );
    expect(screen.getAllByLabelText(/Fare, row/)).toHaveLength(3);
    fireEvent.click(screen.getByRole("button", { name: "Add row" }));
    await waitFor(() => expect(screen.getAllByLabelText(/Fare, row/)).toHaveLength(4));
    fireEvent.click(screen.getByRole("button", { name: "Remove row 1" }));
    await waitFor(() => expect(screen.getAllByLabelText(/Fare, row/)).toHaveLength(3));
  });
});
