import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StepView } from "./Steps";

vi.mock("./audio", () => ({ sfx: { step: vi.fn() }, sfx2: {}, startSizzle: vi.fn(), stopSizzle: vi.fn() }));

describe("Pouring gestures", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} });
    Element.prototype.setPointerCapture = vi.fn();
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

  it.each(["🫒", "🫙", "💧", "🥛"])("keeps pouring from %s while the tilted container moves away from the pointer", async (source) => {
    const done = vi.fn();
    const { getByRole } = render(<StepView step={{ kind: "pour", text: "Sipaj tečnost", source, liquid: "var(--oil)", vessel: "pan" }} onDone={done} />);
    const bottle = getByRole("button", { name: "Sipaj" });
    fireEvent.pointerDown(bottle, { pointerId: 1 });
    fireEvent.pointerLeave(bottle, { pointerId: 1 });
    await act(async () => { await vi.advanceTimersByTimeAsync(2250); });
    fireEvent.pointerUp(bottle, { pointerId: 1 });
    await act(async () => { await vi.advanceTimersByTimeAsync(800); });
    expect(done).toHaveBeenCalledTimes(1);
  });
});