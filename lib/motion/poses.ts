/**
 * Pure pose functions for the 12 project cards (PRD "Pose kartu proyek").
 * Pose = [x, y, rotation°, scale, opacity]; x/y = card centre in stage px.
 * No DOM access here, so everything is unit-testable (see poses.test.ts).
 */
import { DEG } from './math.ts';

export type Pose = [x: number, y: number, rot: number, scale: number, opacity: number];

export interface StageDims {
  /** Stage width (layout width, px). */
  W: number;
  /** Stage height (100svh, px). */
  H: number;
  /** Card width (--cw). */
  cw: number;
  mobile: boolean;
}

/** Angular step between cards: step(R) = 2·asin(1.05·cw / (2R)) → ~5% gap. Radians. */
export const angleStep = (R: number, cw: number) =>
  2 * Math.asin(Math.min(1, (1.05 * cw) / (2 * R)));

/** Hero fan for cards 0–5; cards 6–11 wait hidden at (W·0.5, H·1.4). */
export function fanPose(i: number, d: StageDims): Pose {
  if (i > 5) return [d.W * 0.5, d.H * 1.4, 0, 1, 0];
  if (d.mobile) {
    const R = d.W * 1.35;
    const th = (i - 2.5) * angleStep(R, d.cw);
    const cx = d.W * 0.5;
    const cy = d.H * 0.86 + R;
    return [cx + R * Math.sin(th), cy - R * Math.cos(th) + d.cw * 0.2, th / DEG, 1, 1];
  }
  const R = (1250 * d.W) / 1440;
  const th = (i - 2.5) * angleStep(R, d.cw);
  const cx = d.W * 0.55;
  const cy = d.H * 0.86 + R;
  return [cx + R * Math.sin(th) - d.W * 0.02, cy - R * Math.cos(th), th / DEG, 1, 1];
}

/** Intro start pose: below the screen (y = H + cw×1.2), rotated +8°. */
export function riseStartPose(target: Pose, d: StageDims): Pose {
  return [target[0], d.H + d.cw * 1.2, target[2] + 8, target[3], 1];
}

export function lerpPose(a: Pose, b: Pose, t: number): Pose {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
    a[3] + (b[3] - a[3]) * t,
    a[4] + (b[4] - a[4]) * t,
  ];
}
