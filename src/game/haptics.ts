export type HapticKind = "cut" | "roll" | "flip";

const patterns: Record<HapticKind, number | number[]> = {
  cut: 12,
  roll: 8,
  flip: [12, 25, 12],
};

/** A subtle tactile accent on supported phones; unsupported devices simply skip it. */
export function haptic(kind: HapticKind): boolean {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return false;
  return navigator.vibrate(patterns[kind]);
}
