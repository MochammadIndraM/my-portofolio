/** Easing curves named in the PRD ("Prinsip dan easing"). */

export type Ease = (t: number) => number;

/** eOut = cubic out */
export const eOut: Ease = (t) => 1 - Math.pow(1 - t, 3);

/** eInOut = cubic in-out */
export const eInOut: Ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Cubic-bezier timing function (same maths as CSS). */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): Ease {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  const solveX = (x: number) => {
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = sampleX(t) - x;
      if (Math.abs(err) < 1e-6) return t;
      const d = sampleDX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    while (lo < hi) {
      const v = sampleX(t);
      if (Math.abs(v - x) < 1e-6) return t;
      if (x > v) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
      if (hi - lo < 1e-7) break;
    }
    return t;
  };
  return (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : sampleY(solveX(x)));
}

/** eGlide = cubic-bezier(.25,.75,.2,1) */
export const eGlide: Ease = cubicBezier(0.25, 0.75, 0.2, 1);

/** backOut(s): spring-like ease with overshoot parameter s (PRD uses 1.15). */
export const backOut =
  (s = 1.15): Ease =>
  (t) => {
    const u = t - 1;
    return 1 + (s + 1) * u * u * u + s * u * u;
  };

export const backOut115 = backOut(1.15);

/** Samples an ease into a CSS linear() function so CSS transitions can use it. */
export function toCssLinear(ease: Ease, steps = 24) {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) pts.push(ease(i / steps).toFixed(4));
  return `linear(${pts.join(', ')})`;
}
