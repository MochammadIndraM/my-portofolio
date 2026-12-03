/** Small, dependency-free math helpers shared by the motion engine. */

export const clamp = (v: number, min: number, max: number) => (v < min ? min : v > max ? max : v);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Inverse lerp, clamped to [0, 1]. */
export const progress = (from: number, to: number, v: number) =>
  from === to ? (v >= to ? 1 : 0) : clamp((v - from) / (to - from), 0, 1);

/**
 * Frame-rate independent smoothing factor from the PRD:
 * k = 1 − (1 − w)^(dt / 16.67)
 */
export const damp = (w: number, dt: number) => 1 - Math.pow(1 - w, dt / 16.67);

export const DEG = Math.PI / 180;

/** Deterministic PRNG (mulberry32) so "random" layouts match between server and client. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface TimedPoint {
  t: number;
  x: number;
  y: number;
}

/**
 * Uniform Catmull-Rom spline through timed points. Returns the position and the
 * tangent (dx, dy) at time t. Endpoints are clamped.
 */
export function catmullRom(points: TimedPoint[], t: number) {
  const n = points.length;
  if (t <= points[0].t) return { x: points[0].x, y: points[0].y, dx: 0, dy: 0 };
  if (t >= points[n - 1].t) return { x: points[n - 1].x, y: points[n - 1].y, dx: 0, dy: 0 };
  let i = 0;
  while (i < n - 2 && t > points[i + 1].t) i++;
  const p0 = points[Math.max(0, i - 1)];
  const p1 = points[i];
  const p2 = points[i + 1];
  const p3 = points[Math.min(n - 1, i + 2)];
  const u = (t - p1.t) / (p2.t - p1.t);
  const u2 = u * u;
  const u3 = u2 * u;
  const pos = (a: number, b: number, c: number, d: number) =>
    0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
  const der = (a: number, b: number, c: number, d: number) =>
    0.5 * (-a + c + 2 * (2 * a - 5 * b + 4 * c - d) * u + 3 * (-a + 3 * b - 3 * c + d) * u2);
  return {
    x: pos(p0.x, p1.x, p2.x, p3.x),
    y: pos(p0.y, p1.y, p2.y, p3.y),
    dx: der(p0.x, p1.x, p2.x, p3.x),
    dy: der(p0.y, p1.y, p2.y, p3.y),
  };
}

/** Shortest signed angle difference in degrees. */
export const angleDelta = (from: number, to: number) => {
  let d = (to - from) % 360;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d;
};

/** Positive modulo. */
export const mod = (a: number, n: number) => ((a % n) + n) % n;
