import { afterEach, describe, expect, it, vi } from "vitest";
import { setMuted, sfx2, startSizzle, stopSizzle } from "./audio";

const started = vi.fn();
const stopped = vi.fn();
const node = () => ({ connect: vi.fn().mockReturnThis(), start: started, stop: stopped });
const value = () => ({ value: 0, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() });
const buffer = new Float32Array(16000);
class FakeAudioContext {
  state = "running";
  currentTime = 0;
  sampleRate = 8000;
  destination = {};
  createOscillator() { return { ...node(), frequency: value(), type: "sine" }; }
  createGain() { return { ...node(), gain: value() }; }
  createBuffer() { buffer.fill(0); return { getChannelData: () => buffer }; }
  createBufferSource() { return { ...node(), buffer: null, loop: false }; }
  createBiquadFilter() { return { ...node(), type: "", frequency: value() }; }
}

describe("Kitchen sound controls", () => {
  afterEach(() => { stopSizzle(); setMuted(false); vi.clearAllMocks(); vi.unstubAllGlobals(); });
  it("plays oven chimes and tasting crunches only while sound is enabled", () => {
    vi.stubGlobal("AudioContext", FakeAudioContext);
    setMuted(true);
    sfx2.ding(); sfx2.crunch();
    expect(started).toHaveBeenCalledTimes(0);
    setMuted(false);
    sfx2.ding();
    expect(started).toHaveBeenCalledTimes(2);
    sfx2.crunch();
    expect(started).toHaveBeenCalledTimes(4);
  });
  it("creates boiling audio and stops it when muted", () => {
    vi.stubGlobal("AudioContext", FakeAudioContext);
    startSizzle("boil");
    expect(started).toHaveBeenCalledTimes(1);
    expect(buffer.some((sample) => Math.abs(sample) > 0.4)).toBe(true);
    setMuted(true);
    expect(stopped).toHaveBeenCalledTimes(1);
    startSizzle("boil");
    expect(started).toHaveBeenCalledTimes(1);
  });
});