import { describe, expect, it, vi } from "vitest";
import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { OtpInput } from "./OtpInput";

function Harness({ onComplete }: { onComplete?: (value: string) => void }) {
  const [value, setValue] = useState("");
  return (
    <>
      <OtpInput value={value} onChange={setValue} onComplete={onComplete} />
      <output data-testid="value">{value}</output>
    </>
  );
}

// 6 boxes, digits only, paste, and Backspace support.
describe("OtpInput", () => {
  it("takes digits only, one per box", () => {
    render(<Harness />);
    fireEvent.change(screen.getByLabelText("Digit 1"), { target: { value: "4" } });
    fireEvent.change(screen.getByLabelText("Digit 2"), { target: { value: "a" } });
    fireEvent.change(screen.getByLabelText("Digit 2"), { target: { value: "7" } });
    expect(screen.getByTestId("value").textContent).toBe("47");
  });

  it("fills all boxes on paste and reports completion", () => {
    const onComplete = vi.fn();
    render(<Harness onComplete={onComplete} />);
    fireEvent.paste(screen.getByLabelText("Digit 1"), { clipboardData: { getData: () => "12-34 56 99" } });
    expect(screen.getByTestId("value").textContent).toBe("123456");
    expect(onComplete).toHaveBeenCalledWith("123456");
  });

  it("Backspace removes the digit", () => {
    render(<Harness />);
    fireEvent.paste(screen.getByLabelText("Digit 1"), { clipboardData: { getData: () => "123" } });
    fireEvent.keyDown(screen.getByLabelText("Digit 3"), { key: "Backspace" });
    expect(screen.getByTestId("value").textContent).toBe("12");
  });
});
