import { afterEach, describe, expect, it, vi } from "vitest";
import { haptic } from "./haptics";

describe("Cooking haptics", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("uses short, distinct pulses for cutting, rolling and flipping", () => {
    const vibrate = vi.fn(() => true);
    vi.stubGlobal("navigator", { vibrate });

    expect(haptic("cut")).toBe(true);
    expect(haptic("roll")).toBe(true);
    expect(haptic("flip")).toBe(true);
    expect(vibrate).toHaveBeenNthCalledWith(1, 12);
    expect(vibrate).toHaveBeenNthCalledWith(2, 8);
    expect(vibrate).toHaveBeenNthCalledWith(3, [12, 25, 12]);
  });

  it("does nothing when vibration is unavailable", () => {
    vi.stubGlobal("navigator", {});
    expect(haptic("cut")).toBe(false);
  });
});
