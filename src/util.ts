import { noise2D } from "@remotion/noise";

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** 0→1 ramp between t0 and t1 with smoothstep easing */
export const ramp = (t: number, t0: number, t1: number) => {
  const x = clamp((t - t0) / (t1 - t0));
  return x * x * (3 - 2 * x);
};

/** Fade in at [start, start+d], fade out at [end-d, end] */
export const window01 = (t: number, start: number, end: number, d = 0.6) =>
  Math.min(ramp(t, start - d / 2, start + d / 2), 1 - ramp(t, end - d / 2, end + d / 2));

/** Smooth organic flicker in roughly [1-amp, 1+amp] */
export const flicker = (seed: string, t: number, speed = 6, amp = 0.15) =>
  1 + amp * (0.65 * noise2D(seed, t * speed, 0) + 0.35 * noise2D(seed + "b", t * speed * 2.7, 3));

export const wobble = (seed: string, t: number, speed = 1) => noise2D(seed, t * speed, 7);

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
