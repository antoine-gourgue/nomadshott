/**
 * Clamps a value between two bounds.
 */
export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Maps `value` from the interval [start, end] to [0, 1], clamped.
 */
export function range(value: number, start: number, end: number): number {
  return clamp((value - start) / (end - start));
}

/**
 * Smootherstep easing on [0, 1] (zero first and second derivatives at both ends).
 */
export function smootherstep(value: number): number {
  const x = clamp(value);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

/**
 * Cubic ease-out on [0, 1].
 */
export function easeOutCubic(value: number): number {
  return 1 - Math.pow(1 - clamp(value), 3);
}

/**
 * Frame-rate independent exponential catch-up factor: the share of the remaining
 * distance covered in `dt` seconds when `keep` of it is kept every 1/60 s.
 */
export function catchUp(dt: number, keep = 0.8): number {
  return 1 - Math.pow(keep, dt * 60);
}
