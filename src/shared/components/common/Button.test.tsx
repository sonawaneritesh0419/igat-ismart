import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import type { ReactNode } from "react";
import { Provider } from "react-redux";
import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { Button } from "./Button";

const wrap = (ui: ReactNode) => (
  <Provider store={configureStore({ reducer: { auth: () => ({ status: "authenticated", permissions: [] }) } })}>
    <TooltipProvider>{ui}</TooltipProvider>
  </Provider>
);

describe("Button", () => {
  it("submit variant is a submit button", () => {
    render(wrap(<Button variant="submit" label="Submit" />));
    expect(screen.getByRole("button", { name: "Submit" }).getAttribute("type")).toBe("submit");
  });

  it("loading disables the button (Submit disabled while running)", () => {
    const onClick = vi.fn();
    render(wrap(<Button label="Save" loading onClick={onClick} />));
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.hasAttribute("disabled")).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("confirm asks first and runs onClick only after yes", async () => {
    const onClick = vi.fn();
    render(wrap(<Button variant="delete" label="Delete" confirm={{ title: "Delete?", message: "Sure?" }} onClick={onClick} />));
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onClick).not.toHaveBeenCalled();
    expect(await screen.findByText("Sure?")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("button", { name: "Delete" }).at(-1)!);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("icon button uses the tooltip as its name", () => {
    render(wrap(<Button variant="icon" tooltip="Edit row" />));
    expect(screen.getByRole("button", { name: "Edit row" })).toBeTruthy();
  });
});
