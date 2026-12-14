import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { FormField } from "./FormField";

function Demo() {
  const form = useForm({
    resolver: zodResolver(z.object({ ticket: z.string().min(1, "Enter the ticket number") })),
    defaultValues: { ticket: "" },
    mode: "onBlur",
  });
  return (
    <form>
      <FormField control={form.control} name="ticket" label="Ticket number" required />
      <button type="button" onClick={() => form.setError("ticket", { type: "server", message: "Ticket already refunded" })}>
        server
      </button>
    </form>
  );
}

describe("FormField", () => {
  it("shows label, required mark, zod error and backend error under the field", async () => {
    render(<Demo />);
    const input = screen.getByLabelText(/Ticket number/);
    expect(screen.getByText("*")).toBeTruthy();
    fireEvent.blur(input);
    expect(await screen.findByText("Enter the ticket number")).toBeTruthy();
    expect(input.getAttribute("aria-invalid")).toBe("true");
    fireEvent.click(screen.getByText("server"));
    expect(await screen.findByText("Ticket already refunded")).toBeTruthy();
  });
});
