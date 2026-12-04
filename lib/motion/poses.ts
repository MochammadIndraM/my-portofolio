/**
 * Pure pose functions for the 12 project cards (PRD "Pose kartu proyek").
 * Pose = [x, y, rotation°, scale, opacity]; x/y = card centre in stage px.
 * No DOM access here, so everything is unit-testable (see poses.test.ts).
 */
import { DEG, mod, progress } from './math.ts';
import { eGlide, eInOut } from './easing.ts';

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

/** Scatter (fractions of W, H, rotation) for cards 0–5. Cards 6–11 stay hidden. */
const SCATTER_DESKTOP: [number, number, number][] = [
  [0.08, 0.46, -20],
  [0.2, 0.86, -12],
  [0.8, 0.84, 14],
  [0.38, 1.04, -8],
  [0.92, 0.42, 16],
  [0.62, 1.04, 9],
];
const SCATTER_MOBILE: [number, number, number][] = [
  [0.06, 0.6, -20],
  [0.45, 0.66, 12],
  [0.94, 0.6, 16],
  [0.22, 0.93, -14],
  [0.72, 0.96, 9],
  [0.5, 1.3, 0],
];

export function scatterPose(i: number, d: StageDims): Pose {
  if (i > 5) return fanPose(i, d);
  const [fx, fy0, rot] = (d.mobile ? SCATTER_MOBILE : SCATTER_DESKTOP)[i];
  // PRD: on screens under 500px tall, y < 0.1 is raised by 0.08.
  const fy = d.H < 500 && fy0 < 0.1 ? fy0 + 0.08 : fy0;
  return [d.W * fx, d.H * fy, rot, 1, 1];
}

/** Stack in the centre: small offsets and alternating ±(4 + i×1.3)° tilts. */
export function stackPose(i: number, d: StageDims): Pose {
  const x = d.W * 0.5 + ((i % 3) - 1) * d.cw * 0.08;
  const y = d.H * 0.62 + (((i * 7) % 5) - 2) * d.cw * 0.04;
  const rot = (i % 2 === 0 ? 1 : -1) * (4 + i * 1.3);
  return [x, y, rot, 1, 1];
}

export function wheelGeom(d: StageDims) {
  const R = d.mobile ? d.W * 1.2 : (900 * d.W) / 1440;
  const cx = d.W * 0.5;
  const cy = (d.mobile ? d.H * 0.76 : d.H * 0.82) + R;
  return { R, cx, cy, step: angleStep(R, d.cw) };
}

/**
 * Wheel: 12 slots, slot = ((i + rot) mod 12) − 6. The card at slot 0 sits
 * exactly top-centre (the active card, scale 1.08). Visible while |angle| < 62°.
 */
export function wheelPose(i: number, rot: number, d: StageDims): Pose {
  const { R, cx, cy, step } = wheelGeom(d);
  const slot = mod(i + rot, 12) - 6;
  const angle = slot * step;
  const deg = angle / DEG;
  const scale = 1 + 0.08 * Math.max(0, 1 - Math.abs(slot));
  return [
    cx + R * Math.sin(angle),
    cy - R * Math.cos(angle),
    deg,
    scale,
    Math.abs(deg) < 62 ? 1 : 0,
  ];
}

/** Story progress windows (PRD "Koreografi scroll #story"). */
export const STORY = {
  scatter: [0.004, 0.085],
  block: [0.05, 0.075],
  words: 0.078,
  stack: [0.21, 0.31],
  wheel: [0.31, 0.41],
  spin: [0.41, 0.57],
  hold: 0.62,
  slots: 3,
} as const;

/**
 * Wheel spin over p 0.41 → 0.57: three slots right → left, each slot 70%
 * moving (eInOut) then 30% still. `stop` = rotation at the last completed stop.
 */
export function spinRotation(p: number) {
  const q = progress(STORY.spin[0], STORY.spin[1], p) * STORY.slots;
  const k = Math.min(STORY.slots - 1, Math.floor(q));
  const f = q - k;
  const move = f < 0.7 ? eInOut(f / 0.7) : 1;
  return { rot: -(k + move), stop: -(k + (f >= 0.7 ? 1 : 0)) };
}

/** Index of the card at the top of the wheel for a given (integer) rotation. */
export const activeCard = (rot: number) => mod(6 - Math.round(rot), 12);

/** Target pose of card i at story progress p (kb = keyboard rotation offset in slots). */
export function storyTarget(i: number, p: number, kb: number, d: StageDims): Pose {
  const fan = fanPose(i, d);
  if (p < STORY.stack[0]) {
    if (i > 5) return fan;
    return lerpPose(
      fan,
      scatterPose(i, d),
      eInOut(progress(STORY.scatter[0], STORY.scatter[1], p)),
    );
  }
  if (p < STORY.wheel[0]) {
    const from = i > 5 ? fan : scatterPose(i, d);
    return lerpPose(from, stackPose(i, d), eInOut(progress(STORY.stack[0], STORY.stack[1], p)));
  }
  if (p < STORY.spin[0]) {
    return lerpPose(
      stackPose(i, d),
      wheelPose(i, kb, d),
      eGlide(progress(STORY.wheel[0], STORY.wheel[1], p)),
    );
  }
  return wheelPose(i, spinRotation(p).rot + kb, d);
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
