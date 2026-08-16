import { describe, expect, it, beforeEach, vi } from "vitest";
import { useToast } from "../hooks/useToast";

describe("useToast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useToast.setState({ toasts: [] });
  });
  it("adds and dismisses a toast automatically", () => {
    useToast
      .getState()
      .show({ title: "Saved", message: "Done", type: "success" });
    expect(useToast.getState().toasts).toHaveLength(1);
    vi.advanceTimersByTime(4500);
    expect(useToast.getState().toasts).toHaveLength(0);
    vi.useRealTimers();
  });
});
